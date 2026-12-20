// Starts its own local Worker with a throwaway signing key, so it never touches Google or the public standings.
import assert from 'node:assert/strict';
import { generateKeyPairSync, randomBytes, sign } from 'node:crypto';
import { execFileSync, spawn } from 'node:child_process';
import { setTimeout as wait } from 'node:timers/promises';
import { createServer } from 'node:http';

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
// Stands in for the static /player/ page the Worker fills in at /p/<slug>/.
const shell = createServer((req, res) => {
  res.writeHead(req.url === '/en/player/' ? 200 : 404, {'Content-Type':'text/html'});
  res.end(`<html><head><title>Player</title><meta name="description" content="x"><meta property="og:title" content="x">
    <link rel="canonical" href="https://shark-tank-egypt.directory/en/player/"><link rel="alternate" hreflang="ar" href="/player/"></head><body></body></html>`);
}).listen(4399);
const wrangler = spawn('npx', ['-y', 'wrangler@4.176.0', 'dev', '-c', 'game-api/wrangler.jsonc', '--local', '--port', String(port),
  '--var', 'GOOGLE_CLIENT_ID:' + client, '--var', 'GOOGLE_JWKS:' + jwks, '--var', 'SITE:http://127.0.0.1:4399'], {stdio:'ignore', detached:true});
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
  const anonymous = (await call(phone, 'board')).mine;
  assert.match(anonymous.name, /^Guest [0-9]+$/);
  const nickname = 'Phone ' + phone.slice(0, 4);
  assert.equal((await call(phone, 'board')).privateName, nickname);
  assert.ok(!JSON.stringify(await call(stranger, 'board')).includes(nickname));
  await call(stranger, 'publishName', {name:nickname}, 409);
  await call(phone, 'publishName', {name:'Wrong'}, 409);
  await call(phone, 'publishName', {name:nickname});
  assert.ok((await call(stranger, 'board')).rows.some(row => row.guest && row.name === nickname));
  const before = await call(phone, 'career');
  const signed = await call(phone, 'signin', {credential:person});
  const claimed = await call(phone, 'board');
  assert.equal(claimed.mine.total, anonymous.total);
  assert.equal(claimed.mine.points, anonymous.points);
  assert.ok(!claimed.rows.some(row => row.name === anonymous.name));
  // The profile address comes from the game nickname, never from the Google name.
  assert.match(signed.account.slug, new RegExp(`^phone-${phone.slice(0, 4)}-[a-f0-9]{4,}$`));
  assert.deepEqual(signed, {account:{name:'Test Player', email, slug:signed.account.slug}});
  assert.deepEqual(await call(phone, 'career'), before);
  assert.deepEqual(await call(phone, 'signin', {credential:person}), signed);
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
  assert.equal(board.mine.guest, undefined);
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
  const {destination} = await import('./companies.js');
  assert.equal(destination('https://shark-tank-egypt.directory/yumby/').startup.name.ar, 'يامبي');
  assert.equal(destination('https://example.com/yumby/').host, 'example.com');
  await call(phone, 'saveCompany', {...company, site:'http://example.com'}, 400);
  await call(phone, 'saveCompany', {...company, pitch:'x'.repeat(101)}, 400);
  await call(phone, 'saveCompany', {...company, name:'A'}, 400);
  const saved = await call(phone, 'saveCompany', company);
  assert.equal(saved.company.status, 'pending');
  assert.equal(saved.company.site, 'https://' + company.site);
  const hidden = await call(laptop, 'board', {period:'all'});
  assert.equal(hidden.mine.link ?? null, null);
  assert.equal(hidden.mine.name, kept.name);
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
  const live = await call(laptop, 'board', {period:'all'});
  // A reviewed website is a separate link, never the player’s name.
  assert.equal(live.mine.kind, 'solo');
  assert.equal(live.mine.link, slug);
  assert.equal(live.mine.name, kept.name);
  assert.equal(live.rows.find(row => row.mine).name, kept.name);
  assert.equal(live.mine.host, company.site.split('/')[0]);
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


  // Public profiles, the owner's stats and reports. The Worker allows 120 calls a minute per IP, and this file has
  // used most of them by now, so let the window pass first.
  await wait(61000);
  const mySlug = signed.account.slug;
  await call(stranger, 'profile', {slug:'nobody-0000'}, 404);
  await call(stranger, 'profile', {slug:'<script>'}, 404);
  await call(phone, 'saveCompany', {...company});
  const relisted = (await call(phone, 'admin')).companies.find(row => row.slug === slug);
  await call(phone, 'review', {id:relisted.id, submitted:relisted.submitted, reviewed:relisted.reviewed, status:'live'});
  const shown = await call(stranger, 'profile', {slug:mySlug});
  assert.equal(shown.slug, mySlug);
  assert.ok(shown.xp >= 1000 && Number.isInteger(shown.tier) && Array.isArray(shown.badges));
  assert.equal(shown.company.name, company.name);
  assert.equal(shown.company.host, company.site.split('/')[0]);
  assert.equal(shown.views, undefined);
  // The board row links the player's profile; their team's page lists them as its owner.
  const myRow = (await call(laptop, 'board', {period:'all'})).mine;
  assert.equal(myRow.profile, mySlug);
  const ownSlug = (await call(laptop, 'myTeam')).team.slug;
  assert.ok((await call(stranger, 'team', {slug:ownSlug, period:'all'})).players.some(row => row.slug === mySlug && row.owner));
  assert.deepEqual(await call(stranger, 'view', {slug:mySlug, source:'board'}), {counted:true});
  assert.deepEqual(await call(stranger, 'view', {slug:mySlug, source:'board'}), {counted:false});
  assert.deepEqual(await call(phone, 'view', {slug:mySlug, source:'share'}), {counted:false});
  await call(stranger, 'stats', {slug:mySlug, period:7}, 401);
  await call(phone, 'stats', {slug:'someone-else-1234', period:7}, 403);
  const mine7 = await call(phone, 'stats', {slug:mySlug, period:7});
  assert.equal(mine7.slug, mySlug);
  assert.equal(mine7.views, 1);
  assert.deepEqual(mine7.sources, [{name:'board', count:1}]);
  assert.equal(mine7.earlier.views, 0);
  assert.equal((await call(phone, 'stats', {slug:mySlug, period:'all'})).earlier, null);
  const page = await fetch(`http://127.0.0.1:${port}/en/p/${mySlug}/`);
  assert.equal(page.status, 200);
  assert.equal(page.headers.get('x-robots-tag'), 'noindex');
  const html = await page.text();
  assert.match(html, /<title>.+ on the Shark Challenge<\/title>/);
  assert.match(html, new RegExp(`<link rel="canonical" href="https://shark-tank-egypt.directory/en/p/${mySlug}/"`));
  assert.doesNotMatch(html, /hreflang/);
  const embedded = JSON.parse(/<script type="application\/json" id="profileData">(.*?)<\/script>/.exec(html)[1]);
  assert.equal(embedded.slug, mySlug);
  assert.equal((await fetch(`http://127.0.0.1:${port}/en/p/nobody-0000/`)).status, 404);
  console.log('Profiles show public numbers only, count each visitor once a day and give the owner their stats');

  await call(phone, 'report', {slug:mySlug, reason:'spam'}, 400);
  await call(stranger, 'report', {slug:mySlug, reason:'because'}, 400);
  await call(stranger, 'report', {slug:mySlug, reason:'spam'});
  await call(stranger, 'report', {slug:mySlug, reason:'spam'});
  assert.equal((await call(stranger, 'profile', {slug:mySlug})).company.name, company.name);
  const critic = randomBytes(32).toString('hex');
  await call(critic, 'signin', {credential:credential({sub:sub + '-critic', email:'critic-' + email, name:'Critic'})});
  await call(critic, 'report', {slug:mySlug, reason:'scam'});
  await call(critic, 'stats', {slug:mySlug, period:7}, 403);
  // One signed-in report isn't enough to take a company off the board; a second player's is.
  assert.equal((await call(stranger, 'profile', {slug:mySlug})).company.name, company.name);
  const second = randomBytes(32).toString('hex');
  await call(second, 'signin', {credential:credential({sub:sub + '-second', email:'second-' + email, name:'Second'})});
  await call(second, 'report', {slug:mySlug, reason:'spam'});
  assert.equal((await call(stranger, 'profile', {slug:mySlug})).company, null);
  const flagged = await call(phone, 'admin');
  assert.equal(flagged.companies.find(row => row.slug === slug).note, 'reported');
  const open = flagged.reports.find(row => row.slug === mySlug);
  assert.equal(open.count, 3);
  await call(critic, 'dismiss', {account:open.account_id, before:open.last}, 403);
  await call(phone, 'dismiss', {account:open.account_id}, 400);
  assert.equal((await call(phone, 'dismiss', {account:open.account_id, before:open.last})).reports.some(row => row.slug === mySlug), false);
  console.log('Reports reach the admin page, and two signed-in reports hide the company link until review');

  // Teams: one board for everyone. A player on their own shows as themselves; others join through the invite link, their points
  // count from the day after joining, and a team's score is its best 5 players.
  const back = (await call(phone, 'admin')).companies.find(row => row.slug === slug);
  await call(phone, 'review', {id:back.id, submitted:back.submitted, reviewed:back.reviewed, status:'live'});
  const today = board.day;
  const yesterday = new Date(Date.parse(today) - 86400000).toISOString().slice(0, 10);
  sql(`INSERT OR IGNORE INTO attempts(day, player, name, state, score) SELECT '${today}', player, 'Critic', '{"hits":[]}', 500
    FROM accounts WHERE google_sub = '${sub}-critic'`);
  sql(`INSERT OR IGNORE INTO attempts(day, player, name, state, score) SELECT '${yesterday}', player, 'Critic', '{"hits":[]}', 700
    FROM accounts WHERE google_sub = '${sub}-critic'`);
  const criticSlug = (await call(critic, 'account')).account.slug;
  const alone = await call(critic, 'board', {period:'week'});
  assert.equal(alone.mine.kind, 'solo');
  assert.equal(alone.mine.profile, criticSlug);
  assert.equal(alone.mine.players, 1);
  assert.equal((await call(critic, 'myTeam')).team, null);
  const owned = (await call(phone, 'myTeam')).team;
  assert.deepEqual({...owned, slug:undefined}, {slug:undefined, name:kept.name, owner:true, players:1});
  const teamSlug = owned.slug;
  await call(phone, 'rename', {name:'Cairo Crew'});
  assert.equal((await call(phone, 'board', {period:'week'})).mine.name, kept.name);
  const solo = await call(stranger, 'team', {period:'week', slug:teamSlug});
  assert.equal(solo.players.length, 1);
  assert.equal(solo.member, false);
  assert.equal(solo.link, slug);
  await call(stranger, 'team', {period:'week', slug:'no-such-team'}, 404);
  await call(stranger, 'join', {team:teamSlug}, 401);
  await call(critic, 'join', {team:'no-such-team'}, 404);
  // Until someone joins, the owner's profile names no team.
  assert.equal((await call(stranger, 'profile', {slug:mySlug})).team, null);
  const joined = await call(critic, 'join', {team:teamSlug});
  assert.deepEqual(joined.team, {slug:teamSlug, name:'Cairo Crew', owner:false, players:2});
  // Rounds already played (500 today, 700 yesterday) don't move with the player.
  const fresh2 = await call(critic, 'team', {period:'week', slug:teamSlug});
  assert.equal(fresh2.member, true);
  assert.equal(fresh2.owner, false);
  assert.equal(fresh2.points, solo.points);
  assert.equal(fresh2.players.some(row => 'account_id' in row || 'player' in row), false);
  // A member can't start a team, rename this one or give it a website.
  await call(critic, 'teamInvite', {}, 409);
  await call(critic, 'rename', {name:'Critics'}, 409);
  await call(critic, 'saveCompany', {...company}, 409);
  // Once the join day has passed, both rounds count.
  sql(`UPDATE team_members SET since = '${yesterday}' WHERE account_id = (SELECT id FROM accounts WHERE google_sub = '${sub}-critic')`);
  const counted2 = await call(critic, 'team', {period:'week', slug:teamSlug});
  assert.equal(counted2.points, solo.points + 1200);
  const row2 = await call(critic, 'board', {period:'week'});
  assert.equal(row2.mine.slug, teamSlug);
  assert.equal(row2.mine.name, 'Cairo Crew');
  assert.equal(row2.mine.points, counted2.points);
  assert.equal(row2.mine.players, 2);
  // Joining again keeps the first join day.
  await call(critic, 'join', {team:teamSlug});
  assert.equal((await call(critic, 'team', {period:'week', slug:teamSlug})).points, counted2.points);
  // A member's profile names the team but doesn't carry the owner's website.
  const memberPage = await call(stranger, 'profile', {slug:criticSlug});
  assert.equal(memberPage.company, null);
  assert.deepEqual(memberPage.team, {slug:teamSlug, name:'Cairo Crew'});
  const form = await call(critic, 'company');
  assert.equal(form.company, null);
  assert.equal((await call(critic, 'stats', {slug:criticSlug, period:7})).clicks, 0);
  // A team rename leaves the reviewed company alone.
  await call(phone, 'rename', {name:'x'}, 400);
  await call(phone, 'rename', {name:'Official team'}, 400);
  await call(phone, 'rename', {name:'Acme Crew'});
  assert.equal((await call(phone, 'company')).company.name, company.name);
  assert.equal((await call(phone, 'company')).company.status, 'live');
  assert.equal((await call(stranger, 'team', {period:'week', slug:teamSlug})).name, 'Acme Crew');
  // An owner whose team has players can't join another; a player alone gives up their empty team to join one.
  const fan = randomBytes(32).toString('hex');
  await call(fan, 'signin', {credential:credential({sub:sub + '-fan', email:sub + '-fan@example.com', name:'Fan'})});
  // A page that showed another team can't remove the player from this one.
  assert.equal((await call(critic, 'leave', {team:'some-other-team'})).team.slug, teamSlug);
  const left = await call(critic, 'leave', {team:teamSlug});
  assert.equal(left.team, null);
  assert.equal((await call(phone, 'board', {period:'today'})).mine.name, kept.name);
  assert.equal((await call(stranger, 'team', {period:'week', slug:teamSlug})).players.length, 1);
  const started = await call(critic, 'teamInvite');
  assert.equal(started.team.owner, true);
  assert.equal(started.team.players, 1);
  await call(fan, 'join', {team:teamSlug});
  await call(phone, 'join', {team:started.team.slug}, 409);
  assert.equal((await call(phone, 'leave')).team.owner, true);
  await call(critic, 'join', {team:teamSlug});
  await call(stranger, 'team', {period:'week', slug:started.team.slug}, 404);
  assert.equal((await call(critic, 'myTeam')).team.players, 3);
  console.log('One board: players on their own show as themselves, teams need two players, members count from the day after joining');

  // The Hall of Fame shortlist is for admins only and ranks the month's signed-in players.
  // A month no earlier run of this file has used, so the local database holds only this run's rounds in it.
  const month = `${2100 + Math.floor(Math.random() * 7000)}-03`;
  for (const [who, score] of [[sub, 900], [sub + '-critic', 400]]) sql(`INSERT OR IGNORE INTO attempts(day, player, name, state, score)
    SELECT '${month}-15', player, 'Hall', '{"hits":[]}', ${score} FROM accounts WHERE google_sub = '${who}'`);
  await call(critic, 'hall', {month}, 403);
  await call(phone, 'hall', {month:'2026-13'}, 400);
  const shortlist = await call(phone, 'hall', {month});
  assert.equal(shortlist.players, 2);
  assert.deepEqual(shortlist.top.map(row => [row.place, row.points]), [[1, 900], [2, 400]]);
  assert.ok(shortlist.top.some(row => row.email === email && row.profile === mySlug && row.company === company.name));
  console.log('The Hall of Fame shortlist ranks a month for admins only');

  assert.deepEqual(await call(laptop, 'signout'), {account:null});
  assert.deepEqual(await call(laptop, 'account'), {account:null});
  assert.equal((await call(laptop, 'career')).xp, 0);
  const after = await call(phone, 'career');
  assert.equal(after.xp, merged.xp + (start.xp < 1000 ? 1100 : 0) + 1000);
  console.log('Signing out detaches only that browser');
} finally {
  // Wrangler runs workerd as a child, so stop the whole process group.
  try { process.kill(-wrangler.pid); } catch { wrangler.kill(); }
  shell.close();
}
