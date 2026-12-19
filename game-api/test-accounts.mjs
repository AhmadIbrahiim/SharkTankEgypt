// Starts its own local Worker with a throwaway signing key, so it never touches Google or the public standings.
import assert from 'node:assert/strict';
import { generateKeyPairSync, randomBytes, sign } from 'node:crypto';
import { spawn } from 'node:child_process';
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

const wrangler = spawn('npx', ['-y', 'wrangler@4.176.0', 'dev', '-c', 'game-api/wrangler.jsonc', '--local', '--port', String(port),
  '--var', 'GOOGLE_CLIENT_ID:' + client, '--var', 'GOOGLE_JWKS:' + jwks], {stdio:'ignore'});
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
  const person = credential({sub, email:'player@example.com', name:'Test Player'});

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
  assert.deepEqual(await call(phone, 'signin', {credential:person}), {account:{name:'Test Player', email:'player@example.com'}});
  assert.deepEqual(await call(phone, 'career'), before);
  assert.deepEqual(await call(phone, 'signin', {credential:person}), {account:{name:'Test Player', email:'player@example.com'}});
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
  assert.equal(board.games, 1);
  const kept = await call(phone, 'start');
  assert.equal(kept.total, guest.total);
  assert.equal((await call(stranger, 'career')).xp, 0);
  console.log('Devices on one account share one career and one leaderboard row');

  assert.deepEqual(await call(laptop, 'signout'), {account:null});
  assert.deepEqual(await call(laptop, 'account'), {account:null});
  assert.equal((await call(laptop, 'career')).xp, 0);
  assert.deepEqual(await call(phone, 'career'), merged);
  console.log('Signing out detaches only that browser');
} finally {
  wrangler.kill();
}
