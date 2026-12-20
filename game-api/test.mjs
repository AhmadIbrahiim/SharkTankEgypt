// Run against a local Wrangler instance only. Never seed the public standings.
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { setTimeout as wait } from 'node:timers/promises';
import worker from './worker.js';

const token = randomBytes(32).toString('hex');
const peer = randomBytes(32).toString('hex');
const name = 'Player ' + token.slice(0,6);
async function call(action, args = {}, status = 200) {
  const res = await fetch('http://127.0.0.1:8787/', {
    method:'POST', headers:{'Content-Type':'application/json', Origin:'http://localhost:4337'},
    body:JSON.stringify({action,lang:'en',name,token,...args}),
  });
  const body = await res.json();
  assert.equal(res.status,status,JSON.stringify(body));
  return body;
}
await call('start',{name:'<script>'},400);
let state = await call('start',{publicName:true});
const step = (action,args,status) => call(action,{revision:state.revision,day:state.day,...args},status);
assert.equal(state.feedback,null);
assert.ok(!('correct' in state));
assert.equal((await call('start',{token:peer,name:'تجربة'})).prompt,state.prompt);
assert.notEqual((await call('start',{lang:'ar'})).prompt,state.prompt);
await step('answer',{day:'2000-01-01',choice:0},409);
await step('answer',{choice:9},400);
await step('next',{},400);
const old = state;
state = await step('half');
assert.equal(state.removed.length,2);
await step('half',{},400);
await step('answer',{choice:state.removed[0]},400);
await step('skip',{revision:old.revision},409);
state = await step('skip');
assert.notEqual(state.prompt,old.prompt);
await step('skip',{},400);
state = await step('extra');
assert.ok(state.remaining>20000);
await step('extra',{},400);
await wait(350);
const race = await Promise.allSettled([step('answer',{choice:0}),step('answer',{choice:1})]);
assert.equal(race.filter(r=>r.status==='fulfilled').length,1);
assert.match(race.find(r=>r.status==='rejected').reason.message,/stale/);
state = await call('start');
assert.equal(state.hits.length,1);
for (let i=1; i<10; i++) {
  state = await step('next');
  assert.equal(state.index,i);
  assert.equal(state.feedback,null);
  await wait(350);
  state = await step('answer',{choice:0,score:999999,hits:[true],remaining:90000});
}
assert.ok(state.total>=0 && state.total<=4385);
await step('answer',{choice:0},409);
assert.equal((await call('start',{lang:'ar',name:'Other'})).total,state.total);
for (const period of ['today','week','all']) {
  const board = await call('board',{period,lang:'ar'});
  assert.equal(board.mine.guest,true);
  assert.equal(board.mine.points,state.total);
  assert.equal(board.mine.name,name);
  assert.equal(board.privateName,undefined);
  assert.equal(board.rows.filter(row=>row.mine).length,1);
  const other = await call('board',{period,lang:'ar',token:peer});
  assert.equal(other.mine,null);
  assert.ok(other.rows.some(row=>row.name===board.mine.name && row.place===board.mine.place && !row.mine));
  assert.equal(other.privateName,undefined);
  assert.ok(board.rows.every(row => ['solo','team'].includes(row.kind)));
  assert.equal(board.best,state.total);
  assert.equal(board.games,1);
  assert.ok(!JSON.stringify(board).includes(token));
}
const strip = await fetch('http://127.0.0.1:8787/strip');
assert.equal(strip.status,200);
assert.ok(Array.isArray((await strip.json()).companies));
console.log('Daily round, guest standings, persistence and server checks passed');
const profile = await call('career',{xp:999999,unlocked:['perfect']});
assert.equal(profile.xp,state.total + 100);
assert.equal(profile.counts.hits,state.hits.filter(Boolean).length);
assert.deepEqual(profile,state.career);
assert.deepEqual(await call('career',{lang:'ar'}),profile);
await call('company',{},401);
assert.equal((await call('career',{token:peer})).xp,0);
console.log('Career totals, replay and incomplete round checks passed');
const link = {token:peer,day:state.day,id:state.invite,lang:'ar'};
assert.deepEqual(await call('invite',{...link,score:999999}),{name,score:state.total});
assert.equal((await call('start',{lang:'ar'})).invite,link.id);
await call('invite',{...link,day:'2000-01-01'},409);
await call('invite',{...link,id:'invalid'},404);
console.log('Daily invites resolve the saved score and expire when the day changes');

const origin = 'http://localhost:4337';
const url = 'http://127.0.0.1:8787/';
const denied = await worker.fetch(new Request(url,{headers:{Origin:'https://example.invalid'}}),{});
assert.equal(denied.status,403);
assert.equal(denied.headers.get('Access-Control-Allow-Origin'),null);
const limited = await worker.fetch(new Request(url,{headers:{Origin:origin},method:'POST'}),{
  REQUESTS:{limit:async () => ({success:false})},
});
assert.equal(limited.status,429);
assert.deepEqual(await limited.json(),{error:'limit'});
assert.equal(limited.headers.get('Cache-Control'),'no-store');

const unanswered = await call('start',{token:peer});
await wait(unanswered.remaining + 50);
const expired = await call('answer',{token:peer,revision:unanswered.revision,day:unanswered.day,choice:0});
assert.equal(expired.feedback.choice,null);
assert.equal(expired.score,0);
assert.deepEqual(expired.hits,[false]);
console.log('Unapproved origins, rate-limit decisions and answers past the server deadline are handled as expected');
