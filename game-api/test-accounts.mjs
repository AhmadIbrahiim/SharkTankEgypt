// Starts its own local Worker with a throwaway signing key, so it never touches Google or the public standings.
import assert from 'node:assert/strict';
import { generateKeyPairSync, randomBytes, sign } from 'node:crypto';
import { execFileSync, spawn } from 'node:child_process';
import { setTimeout as wait } from 'node:timers/promises';

const port = 8788;
const client = 'test-client.apps.googleusercontent.com';
const {privateKey, publicKey} = generateKeyPairSync('rsa', {modulusLength:2048});
const jwks = JSON.stringify({keys:[{...publicKey.export({format:'jwk'}), kid:'test', alg:'RS256', use:'sig'}]});
const b64 = value => Buffer.from(JSON.stringify(value)).toString('base64url');
function credential(claims, {kid = 'test', key = privateKey} = {}) {
  const head = b64({alg:'RS256', kid, typ:'JWT'}) + '.' + b64({iss:'https://accounts.google.com', aud:client,
    exp:Math.floor(Date.now()/1000) + 600, email_verified:true, ...claims});
  return head + '.' + sign('sha256', Buffer.from(head), key).toString('base64url');
}

const sql = command => execFileSync('npx', ['-y', 'wrangler@4.176.0', 'd1', 'execute', 'DB', '-c', 'game-api/wrangler.jsonc', '--local',
  '--command', command], {stdio:'ignore'});
const wrangler = spawn('npx', ['-y', 'wrangler@4.176.0', 'dev', '-c', 'game-api/wrangler.jsonc', '--local', '--port', String(port),
  '--var', 'GOOGLE_CLIENT_ID:' + client, '--var', 'GOOGLE_JWKS:' + jwks], {stdio:'ignore', detached:true});
try {
  for (let tries = 0; ; tries++) {
    if (wrangler.exitCode !== null || tries > 120) throw new Error('Wrangler did not start');
    if (await fetch(`http://127.0.0.1:${port}/`, {method:'OPTIONS'}).then(() => true, () => false)) break;
    await wait(500);
  }
  async function call(token, action, args = {}, status = 200) {
    const res = await fetch(`http://127.0.0.1:${port}/`, {
      method:'POST', headers:{'Content-Type':'application/json', Origin:'http://localhost:4337'},
      body:JSON.stringify({action, lang:'en', token, ...args}),
    });
    const body = await res.json();
    assert.equal(res.status, status, action + ' ' + JSON.stringify(body));
    return body;
  }
  async function finish(token, name) {
    let state = await call(token, 'start', {name});
    for (let i = 0; i < 10; i++) {
      if (i) state = await call(token, 'next', {revision:state.revision, day:state.day});
      await wait(320);
      state = await call(token, 'answer', {revision:state.revision, day:state.day, choice:0});
    }
    return state;
  }
  const phone = randomBytes(32).toString('hex');
  const laptop = randomBytes(32).toString('hex');
  const stranger = randomBytes(32).toString('hex');
  const sub = 'sub-' + phone.slice(0, 12);
  const email = sub + '@example.com';
  const person = credential({sub, email, name:'Test Player'});

  assert.deepEqual(await call(phone, 'account'), {account:null});
  await call(phone, 'signin', {credential:'not-a-token'}, 400);
  await call(phone, 'signin', {credential:credential({sub, aud:'someone-else'})}, 400);
  await call(phone, 'signin', {credential:credential({sub, exp:1})}, 400);
  await call(phone, 'signin', {credential:credential({sub}, {kid:'unknown'})}, 400);
  await call(phone, 'signin', {credential:'bnVsbA.e30.'}, 400);
  await call(phone, 'signin', {credential:credential({sub}).replace(/\.[^.]+$/, '.%%%')}, 400);
  await call(phone, 'signin', {credential:credential({sub}, {key:generateKeyPairSync('rsa', {modulusLength:2048}).privateKey})}, 400);
  console.log('Forged, expired and foreign sign-in tokens are refused');

  const guest = await finish(phone, 'Phone ' + phone.slice(0, 4));
  const before = await call(phone, 'career');
  assert.deepEqual(await call(phone, 'signin', {credential:person}), {account:{name:'Test Player', email}});
  assert.deepEqual(await call(phone, 'career'), before);
  assert.deepEqual(await call(phone, 'signin', {credential:person}), {account:{name:'Test Player', email}});
  await call(phone, 'signin', {credential:credential({sub:'someone-else'})}, 409);
  console.log('Signing in keeps the guest career and a signed-in browser cannot switch accounts silently');

  // A second device played the same day as a guest with its own key, then signs in to the same account.
  await finish(laptop, 'Laptop ' + laptop.slice(0, 4));
  await call(laptop, 'signin', {credential:person});
  const merged = await call(laptop, 'career');
  assert.deepEqual(await call(phone, 'career'), merged);
  assert.equal(merged.xp, before.xp);
  const board = await call(laptop, 'board', {period:'today'});
  assert.equal(board.rows.filter(row => row.mine).length, 1);
  assert.equal(board.guest, undefined);
  assert.equal(board.games, 1);
  const kept = await call(phone, 'start');
  assert.equal(kept.total, guest.total);
  assert.equal((await call(stranger, 'career')).xp, 0);
  console.log('Devices on one account share one career and one leaderboard row');

  // Company links: locked below 1,000 XP, reviewed before they show, and counted through /go/.
  const company = {name:'Acme Tools ' + sub.slice(-4), role:'Founder', site:'acme-' + sub.slice(-6) + '.example.com/shop', pitch:'Hand tools for Cairo workshops.'};
  const start = await call(phone, 'company');
  assert.equal(start.company, null);
  assert.equal(start.unlock, 1000);
  if (start.xp < 1000) {
    await call(phone, 'saveCompany', company, 403);
    sql(`INSERT OR IGNORE INTO attempts(day, player, name, state, score) SELECT '2000-01-01', player, 'Seed', '{"hits":[]}', 1000 FROM accounts WHERE google_sub = '${sub}'`);
  }
  await call(phone, 'saveCompany', {...company, site:'javascript:alert(1)'}, 400);
  await call(phone, 'saveCompany', {...company, site:'https://user:pw@example.com'}, 400);
  const {website} = await import('./companies.js');
  assert.equal(website('شركة.مصر'), 'https://xn--ogbpi5d.xn--wgbh1c/');
  assert.equal(website('localhost'), null);
  await call(phone, 'saveCompany', {...company, pitch:'x'.repeat(91)}, 400);
  await call(phone, 'saveCompany', {...company, name:'A'}, 400);
  const saved = await call(phone, 'saveCompany', company);
  assert.equal(saved.company.status, 'pending');
  assert.equal(saved.company.site, 'https://' + company.site);
  const hidden = await call(laptop, 'board', {period:'all'});
  assert.equal(hidden.rows.find(row => row.mine).company, undefined);
  const slug = saved.company.slug;
  const api = `http://127.0.0.1:${port}`;
  assert.equal((await fetch(`${api}/go/${slug}?from=board`, {redirect:'manual'})).status, 404);
  console.log('Company links unlock at 1,000 XP, validate their fields and stay hidden while pending');

  await call(phone, 'admin', {}, 403);
  await call(stranger, 'admin', {}, 401);
  sql(`INSERT OR IGNORE INTO admins(email) VALUES('${email.toUpperCase()}')`);
  const queue = await call(phone, 'admin');
  const entry = queue.companies.find(row => row.slug === slug);
  assert.equal(entry.status, 'pending');
  assert.ok(queue.players.some(row => row.email === email));
  const seen = {id:entry.id, submitted:entry.submitted, reviewed:entry.reviewed};
  await call(phone, 'review', {...seen, status:'deleted'}, 400);
  await call(phone, 'review', {...seen, submitted:entry.submitted - 1, status:'live'}, 409);
  await call(phone, 'review', {...seen, status:'refused', note:'Checking'});
  // A second admin deciding on the same snapshot is stale.
  await call(phone, 'review', {...seen, status:'live'}, 409);
  // Even when the clock gives the same (or an older) time as the last decision, each decision moves `reviewed` on.
  const ahead = Date.now() + 86400000;
  sql(`UPDATE companies SET reviewed = ${ahead} WHERE slug = '${slug}'`);
  const pinned = {id:entry.id, submitted:entry.submitted, reviewed:ahead};
  await call(phone, 'review', {...pinned, status:'pending'});
  await call(phone, 'review', {...pinned, status:'refused', note:'Second admin'}, 409);
  const fresh = (await call(phone, 'admin')).companies.find(row => row.slug === slug);
  assert.equal(fresh.reviewed, ahead + 1);
  await call(phone, 'review', {id:fresh.id, submitted:fresh.submitted, reviewed:fresh.reviewed, status:'live'});
  assert.equal((await call(laptop, 'board', {period:'all'})).ownsCompany, true);
  const live = await call(laptop, 'board', {period:'all'});
  assert.deepEqual(live.rows.find(row => row.mine).company, {slug, name:company.name});
  const jump = await fetch(`${api}/go/${slug}?from=board`, {redirect:'manual'});
  assert.equal(jump.status, 302);
  assert.equal(jump.headers.get('location'), 'https://' + company.site);
  assert.equal(jump.headers.get('x-robots-tag'), 'noindex');
  await fetch(`${api}/go/${slug}?from=nowhere`, {redirect:'manual'});
  const strip = await (await fetch(`${api}/strip`)).json();
  assert.ok(Array.isArray(strip.companies));
  const counted = await call(phone, 'admin');
  assert.equal(counted.companies.find(row => row.slug === slug).clicks, 2);
  assert.ok(counted.clicks.some(row => row.placement === 'other'));
  console.log('Admins approve links, approved links show on the board and every click is counted');

  // An edit in the same millisecond as the last save still moves the version, so an admin's older snapshot is stale.
  const later = Date.now() + 86400000;
  sql(`UPDATE companies SET submitted = ${later}, reviewed = NULL WHERE slug = '${slug}'`);
  const snapshot = (await call(phone, 'admin')).companies.find(row => row.slug === slug);
  assert.equal(snapshot.submitted, later);
  await call(phone, 'saveCompany', {...company, version:later});
  assert.equal((await call(phone, 'company')).company.version, later + 1);
  await call(phone, 'review', {id:snapshot.id, submitted:snapshot.submitted, reviewed:snapshot.reviewed, status:'live'}, 409);
  const current = (await call(phone, 'company')).company;
  await call(phone, 'saveCompany', {...company, role:'Stale role', version:current.version - 1}, 409);
  assert.equal((await call(phone, 'company')).company.role, 'Founder');
  await call(phone, 'saveCompany', {...company, role:'CEO', pitch:'Hand tools and repairs for Cairo workshops.', version:current.version});
  assert.equal((await call(phone, 'company')).company.role, 'CEO');
  assert.equal((await call(phone, 'company')).company.status, 'pending');
  assert.equal((await fetch(`${api}/go/${slug}`, {redirect:'manual'})).status, 404);
  const edited = (await call(phone, 'company')).company;
  await call(phone, 'removeCompany', {version:current.version}, 409);
  const removed = await call(phone, 'removeCompany', {version:edited.version});
  // A form left open on the old version can't bring a removed company back.
  await call(phone, 'saveCompany', {...company, version:edited.version}, 409);
  assert.equal(removed.company, null);
  // Two saves opened on the same version compute the same next version. The loser's company update matches no row,
  // and its role must not land either. Replayed on plain SQLite, since the timing can't be forced through the Worker.
  const {EDIT_COMPANY, EDIT_PROFILE} = await import('./companies.js');
  const {DatabaseSync} = await import('node:sqlite');
  const replay = new DatabaseSync(':memory:');
  replay.exec(`CREATE TABLE companies (id TEXT PRIMARY KEY, name TEXT, site TEXT, pitch TEXT, status TEXT, note TEXT, submitted INTEGER, reviewed INTEGER);
    CREATE TABLE profiles (account_id TEXT PRIMARY KEY, company_id TEXT, role TEXT, updated INTEGER);
    INSERT INTO companies VALUES ('c', 'Old', 'https://a.example/', 'Old pitch', 'pending', NULL, 100, NULL);
    INSERT INTO profiles VALUES ('a', 'c', 'Old role', 100);`);
  const save = (name, role) => {
    replay.exec('BEGIN');
    const rows = [replay.prepare(EDIT_COMPANY).run(name, 'https://a.example/', 'Pitch', null, 101, 'c', 100).changes,
      replay.prepare(EDIT_PROFILE).run('a', 'c', role, 101).changes];
    replay.exec('COMMIT');
    return rows;
  };
  assert.deepEqual(save('Winner', 'Winner role'), [1, 1]);
  assert.deepEqual(save('Loser', 'Loser role'), [0, 0]);
  assert.equal(replay.prepare('SELECT role FROM profiles').get().role, 'Winner role');
  console.log('Edits go back to review and owners can remove their company');

  assert.deepEqual(await call(laptop, 'signout'), {account:null});
  assert.deepEqual(await call(laptop, 'account'), {account:null});
  assert.equal((await call(laptop, 'career')).xp, 0);
  const after = await call(phone, 'career');
  assert.equal(after.xp, merged.xp + (start.xp < 1000 ? 1100 : 0));
  console.log('Signing out detaches only that browser');
} finally {
  // Wrangler runs workerd as a child, so stop the whole process group.
  try { process.kill(-wrangler.pid); } catch { wrangler.kill(); }
}
