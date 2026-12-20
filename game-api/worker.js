import { progress } from './career.js';
import { publicAccount, resolve, signIn, signOut, verifyGoogle } from './accounts.js';
import { questions } from '../src/quiz.ts';
import { award, rules } from '../src/game-rules.mjs';
import { tiers } from '../src/career.mjs';
import { adminOverview, go, hall, mine, removeCompany, requireAdmin, review, saveCompany } from './companies.js';
import { board, invite, join, leave, linked, myTeam, rename, team, teamName } from './teams.js';
import { dismiss, expireVisitors, profile, report, slugFor, slugsFor, stats, view } from './profiles.js';

const cairo = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Africa/Cairo', year: 'numeric', month: '2-digit', day: '2-digit',
});
const dayOf = ms => cairo.format(ms);
const pick = items => items[Math.floor(Math.random() * items.length)];
const fail = (error, status = 400) => { throw Response.json({error}, {status}); };

function draw() {
  const deck = [];
  const reserves = {};
  for (const [level, rule] of Object.entries(rules)) {
    const pool = questions.filter(q => q.level === level);
    const used = [];
    for (let i = 0; i < rule.count; i++) {
      const choices = pool.filter(q => !used.includes(q));
      const fresh = choices.filter(q => used.filter(u => u.topic === q.topic).length < (level === 'easy' ? 2 : 1));
      used.push(pick(fresh.length ? fresh : choices));
    }
    deck.push(...used);
    reserves[level] = pick(pool.filter(q => !used.includes(q)));
  }
  // Freeze the day's bilingual wording and keys across deployments.
  return {deck, reserves};
}

function begin(state, q, now) {
  state.order = [0,1,2,3];
  for (let i = 3; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [state.order[i],state.order[j]] = [state.order[j],state.order[i]];
  }
  state.removed = [];
  state.started = now;
  state.deadline = now + rules[q.level].seconds * 1000;
  state.feedback = null;
}

const weekStart = day => new Date(Date.parse(day) - 6*86400000).toISOString().slice(0,10);

const sinceOf = (day, period) => period === 'all' ? '0000-01-01' : period === 'week' ? weekStart(day) : day;

// When the next daily challenge starts: Cairo switches between UTC+2 and UTC+3, so find the first hour of the next
// local date.
function resetOf(day) {
  let resetAt = Date.parse(day) + 21*3600000;
  while (dayOf(resetAt) === day) resetAt += 3600000;
  return resetAt;
}

async function standings(db, day, lang, player, period) {
  const [teams, stats] = await Promise.all([
    board(db, player, sinceOf(day, period), day, lang),
    db.prepare('SELECT MAX(score) AS best, COUNT(score) AS games FROM attempts WHERE player=?').bind(player).first(),
  ]);
  if (teams.mine?.anonymous) {
    stats.privateName = (await db.prepare('SELECT name FROM attempts WHERE player=? AND score IS NOT NULL ORDER BY day DESC LIMIT 1')
      .bind(player).first())?.name;
  }
  return {day, resetAt:resetOf(day), ...teams, ...stats};
}

async function play(request, env) {
  const ip = request.headers.get('CF-Connecting-IP') || 'local';
  if (!(await env.REQUESTS.limit({key:ip})).success) fail('limit',429);
  if (request.method !== 'POST' || request.headers.get('content-type') !== 'application/json') fail('request');
  if (Number(request.headers.get('content-length') || Infinity) > 4096) fail('size',413);
  const data = await request.json().catch(() => null);
  if (!data || typeof data.token !== 'string' || !/^[a-f0-9]{64}$/.test(data.token)) fail('token');
  const {action, lang} = data;
  if (lang !== 'ar' && lang !== 'en') fail('lang');
  const key = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(data.token))),
    b => b.toString(16).padStart(2,'0')).join('');
  const db = env.DB;
  const account = await resolve(db, key);
  // The signed-in player's own profile address comes with their account, for the "My profile" link.
  // A failure to make the profile address must not fail the sign-in itself; the link just stays hidden until next time.
  const withSlug = async who => who && {...publicAccount(who), slug:await slugFor(db, who).catch(error => (console.error('slug', error), null))};
  if (action === 'account') return {account:await withSlug(account)};
  if (action === 'signin') return {account:await withSlug(await signIn(db, key, account, await verifyGoogle(data.credential, env)))};
  if (action === 'signout') {
    if (account) await signOut(db, key);
    return {account:null};
  }
  const player = account ? account.player : key;
  const now = Date.now();
  const day = dayOf(now);
  if (action === 'invite') {
    if (data.day !== day) fail('reset',409);
    if (typeof data.id !== 'string' || !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(data.id)) fail('missing',404);
    const target = await db.prepare(`SELECT name, score FROM attempts WHERE day=? AND score IS NOT NULL
      AND json_extract(state,'$.invite')=?`).bind(day,data.id).first();
    return target || fail('missing',404);
  }
  if (action === 'career') return progress(db, player, day);
  if (action === 'profile') return (await profile(db, data.slug, day, weekStart(day))) || fail('profile', 404);
  if (action === 'view') return view(db, data, account, ip, day, request.headers.get('User-Agent'));
  if (action === 'report') {
    if (!(await env.STARTS.limit({key:'report:' + ip})).success) fail('limit', 429);
    return report(db, data, account, key);
  }
  if (action === 'team') return team(db, account, data.slug, sinceOf(day, data.period || 'week'), day);
  if (['company','saveCompany','removeCompany','stats','admin','review','dismiss','hall','myTeam','rename','teamInvite','join','leave'].includes(action)) {
    if (!account) fail('signin', 401);
    if (action === 'myTeam') return myTeam(db, account);
    if (action === 'rename') return rename(db, account, data);
    if (action === 'teamInvite') return invite(db, account);
    if (action === 'join') return join(db, account, data, day);
    if (action === 'leave') return leave(db, account, data);
    if (action === 'company') return mine(db, account);
    if (action === 'saveCompany') {
      // The website belongs to the player's own team. A player on someone else's
      // team leaves it first.
      const own = await myTeam(db, account);
      if (own.team && !own.team.owner) fail('member', 409);
      const current = await mine(db, account);
      if (current.xp < current.unlock) fail('locked', 403);
      // A name that isn't changing keeps working even if it predates the team-name rules.
      const typed = typeof data.name === 'string' ? data.name.normalize('NFKC').replace(/\s+/g, ' ').trim() : '';
      if (typed !== current.company?.name) teamName(data.name);
      // The team exists before the website is saved, so a failure there can't leave a saved website behind an error.
      if (!own.team) await invite(db, account);
      const saved = await saveCompany(db, account, data);
      // Joining another team in another tab while this ran (and maybe leaving it again) can leave the player without
      // their own team: the website can't stay.
      const after = await myTeam(db, account);
      if (!after.team?.owner) {
        // The profile link goes too, as in removeCompany, so a later save starts a fresh website instead of failing
        // as stale on the removed one.
        await db.batch([
          db.prepare(`UPDATE companies SET status = 'removed' WHERE owner = ?`).bind(account.id),
          db.prepare(`UPDATE profiles SET company_id = NULL WHERE account_id = ?`).bind(account.id),
        ]);
        fail('member', 409);
      }
      return saved;
    }
    if (action === 'removeCompany') return removeCompany(db, account, data);
    if (action === 'stats') return stats(db, account, data, day);
    await requireAdmin(db, account);
    if (action === 'dismiss') return dismiss(db, data);
    if (action === 'hall') return hall(db, data);
    return action === 'admin' ? adminOverview(db) : review(db, account, data);
  }
  if (action === 'publishName') {
    if (account || typeof data.name !== 'string') fail('name');
    const change = await db.prepare(`UPDATE attempts SET state=json_set(state,'$.publicName',1)
      WHERE player=?1 AND name=?2 AND day=(SELECT MAX(day) FROM attempts WHERE player=?1 AND score IS NOT NULL)`)
      .bind(player, data.name).run();
    if (!change.meta.changes) fail('stale',409);
    return {ok:true};
  }
  if (action === 'board') return standings(db, day, lang, player, data.period);
  if (action !== 'start' && data.day !== day) fail('reset',409);
  let row = await db.prepare('SELECT * FROM attempts WHERE day=? AND player=?').bind(day,player).first();
  if (!row && action !== 'start') fail('missing',409);
  const name = typeof data.name === 'string' ? data.name.normalize('NFKC').trim().replace(/ +/g,' ') : '';
  if (!row) {
    if (!/^[\p{L}\p{N}][\p{L}\p{N}\p{M} _-]{0,23}$/u.test(name) ||
        /(?:admin|moderator|official|الادارة|مشرف|fuck|shit|كسم|شرموط)/iu.test(name.normalize('NFD').replace(/[\p{M}ـ _-]/gu,''))) fail('name');
    if (!(await env.STARTS.limit({key:ip})).success) fail('limit',429);
  }
  let challenge = await db.prepare('SELECT deck FROM challenges WHERE day=?').bind(day).first();
  if (!challenge) {
    await db.prepare('INSERT OR IGNORE INTO challenges(day,deck) VALUES(?,?)').bind(day,JSON.stringify(draw())).run();
    challenge = await db.prepare('SELECT deck FROM challenges WHERE day=?').bind(day).first();
  }
  const {deck,reserves} = JSON.parse(challenge.deck);
  if (!row) {
    const state = {index:0, score:0, streak:0, best:0, hits:[], used:[]};
    if (data.publicName === true) state.publicName = true;
    begin(state,deck[0],Date.now());
    await db.prepare('INSERT OR IGNORE INTO attempts(day,player,name,state) VALUES(?,?,?,?)')
      .bind(day,player,name,JSON.stringify(state)).run();
    row = await db.prepare('SELECT * FROM attempts WHERE day=? AND player=?').bind(day,player).first();
  }
  const s = JSON.parse(row.state);
  let q = deck[s.index];
  if (s.skip === s.index) q = reserves[q.level];
  if (action !== 'start') {
    if (row.score !== null || data.revision !== row.revision) fail('stale',409);
    if (action === 'next' && s.feedback) {
      q = deck[++s.index];
      begin(s,q,Date.now());
    } else if (s.feedback) fail('stale',409);
    else if (action === 'answer' || now >= s.deadline) {
      const expired = now >= s.deadline;
      const choice = expired ? null : data.choice;
      if (!expired && (!Number.isInteger(choice) || choice < 0 || choice > 3 || s.removed.includes(choice))) fail('choice');
      if (now - s.started < 300) fail('fast',409);
      const hit = !expired && s.order[choice] === q.correct;
      s.streak = hit ? s.streak + 1 : 0;
      s.best = Math.max(s.best,s.streak);
      s.hits.push(hit);
      if (hit && now - s.started < 3000) s.fast = (s.fast || 0) + 1;
      if (hit && ['valuation','investor'].includes(q.topic)) s[q.topic] = (s[q.topic] || 0) + 1;
      const last = s.hits.length === deck.length;
      const gain = hit ? award(q.level,Math.ceil((s.deadline-now)/1000),s.streak,last) : {speed:0,points:0};
      s.score += gain.points;
      s.feedback = {choice, ...gain};
      if (last) {
        row.score = s.score + (s.streak === deck.length ? 500 : 0);
        s.invite = crypto.randomUUID();
      }
    } else if (['half','extra','skip'].includes(action) && !s.used.includes(action)) {
      s.used.push(action);
      if (action === 'extra') s.deadline += 10000;
      if (action === 'half') {
        const wrong = [0,1,2,3].filter(i => s.order[i] !== q.correct);
        const keep = pick(wrong);
        s.removed = wrong.filter(i => i !== keep);
      }
      if (action === 'skip') {
        s.skip = s.index;
        q = reserves[q.level];
        begin(s,q,Date.now());
      }
    } else fail('action');
    // Only one request for this revision can commit, including concurrent tabs.
    const change = await db.prepare('UPDATE attempts SET state=?, revision=revision+1, score=? WHERE day=? AND player=? AND revision=? AND score IS NULL')
      .bind(JSON.stringify(s),row.score,day,player,row.revision).run();
    if (change.meta.changes !== 1) fail('stale',409);
    row.revision++;
  }
  if (row.score !== null && !s.invite) {
    // Keep results completed before invites shipped shareable for the rest of the day.
    const saved = await db.prepare(`UPDATE attempts SET state=json_set(state,'$.invite',COALESCE(json_extract(state,'$.invite'),?))
      WHERE day=? AND player=? RETURNING json_extract(state,'$.invite') AS invite`)
      .bind(crypto.randomUUID(),day,player).first();
    s.invite = saved.invite;
  }
  return {
    invite:s.invite, career: row.score === null ? undefined : await progress(db, player, day),
    day, name:row.name, revision:row.revision, total:row.score, score:s.score, streak:s.streak,
    best:s.best, hits:s.hits, used:s.used, removed:s.removed, index:s.index,
    remaining:Math.max(0,s.deadline-Date.now()), level:q.level, prompt:q[lang].prompt,
    options:s.order.map(i => q[lang].options[i]),
    feedback:s.feedback && {...s.feedback,correct:s.order.indexOf(q.correct),detail:q[lang].detail,source:q.source},
  };
}

const SITE = 'https://shark-tank-egypt.directory';
const tiersFor = {en: tiers.map(t => t[1]), ar: tiers.map(t => t[2])};

// /p/<slug> on the site's own domain: the static /player/ page with the profile filled in, so a shared link loads
// in one request and shows the player's name in link previews. Profiles are noindex: they are thin pages.
async function profilePage(env, lang, slug, day, url) {
  const site = env.SITE || SITE;
  const [shell, data] = await Promise.all([
    fetch(`${site}${lang === 'en' ? '/en' : ''}/player/`, {cf:{cacheTtl:300, cacheEverything:true}}),
    profile(env.DB, slug, day, weekStart(day)),
  ]);
  if (!shell.ok) return new Response('Not found', {status:502, headers:{'Cache-Control':'no-store'}});
  const ar = lang === 'ar';
  const fmt = new Intl.NumberFormat('en-US');
  const name = data?.name || (ar ? 'لاعب' : 'Player');
  const title = data ? (ar ? `${name} في تحدي شارك تانك` : `${name} on the Shark Challenge`) : (ar ? 'البروفايل غير موجود' : 'Profile not found');
  const description = data ? [
    `${tiersFor[lang][data.tier]} · ${fmt.format(data.xp)} ${ar ? 'نقطة خبرة' : 'XP'}`,
    data.week ? (ar ? `رقم ${fmt.format(data.week)} هذا الأسبوع` : `#${fmt.format(data.week)} this week`) : '',
    data.team ? (ar ? `يلعب مع فريق ${data.team.name}` : `Plays for ${data.team.name}`) : '',
  ].filter(Boolean).join(' · ') : '';
  const own = `${SITE}${ar ? '' : '/en'}/p/${encodeURIComponent(slug)}/`;
  const json = JSON.stringify(data ? {...data, lang} : null).replace(/</g, '\\u003c');
  const set = (attr, value) => ({element: el => el.setAttribute(attr, value)});
  const rewritten = new HTMLRewriter()
    .on('title', {element: el => el.setInnerContent(title)})
    .on('meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]', set('content', description))
    .on('meta[property="og:title"], meta[name="twitter:title"]', set('content', title))
    .on('meta[property="og:url"], link[rel="canonical"]', {element: el => el.setAttribute(el.tagName === 'link' ? 'href' : 'content', own)})
    .on('link[rel="alternate"][hreflang]', {element: el => el.remove()})
    // The language switch goes to the same profile in the other language.
    .on('a[hreflang]', {element: el => el.setAttribute('href', `${ar ? '/en' : ''}/p/${encodeURIComponent(slug)}/`)})
    .on('head', {element: el => el.append(`<script type="application/json" id="profileData">${json}</script>`, {html:true})})
    .transform(shell);
  const headers = new Headers(rewritten.headers);
  for (const name of ['ETag', 'Last-Modified', 'Expires', 'Age']) headers.delete(name);
  headers.set('X-Robots-Tag', 'noindex');
  headers.set('Cache-Control', 'no-store');
  headers.set('Content-Type', 'text/html; charset=utf-8');
  return new Response(rewritten.body, {status: data ? 200 : 404, headers});
}

// Public GET routes: the click-counting redirect behind every team website, and this week's top teams with one.
async function publicRoute(request, env, url) {
  const ip = request.headers.get('CF-Connecting-IP') || 'local';
  const day = dayOf(Date.now());
  let path = '';
  try { path = decodeURIComponent(url.pathname); } catch {}
  const link = /^\/go\/([a-z0-9\u0600-\u06ff-]{1,60})$/.exec(path);
  if (link) {
    // Over the limit, the visitor still reaches the site; the click just isn't counted.
    // A separate, tighter limit: clicks can't eat into the game's budget, and one visitor can't pump the count.
    const counted = request.method === 'GET' && !/bot|preview|crawler|spider|facebookexternalhit|whatsapp|telegram|slack|discord/i
      .test(request.headers.get('User-Agent') || '') && (await (env.CLICKS || env.REQUESTS).limit({key:'go:' + ip})).success;
    const site = counted ? await go(env.DB, link[1], url.searchParams.get('from'), day)
      : (await env.DB.prepare(`SELECT site FROM companies WHERE slug=? AND status='live'`).bind(link[1]).first())?.site;
    if (!site) return new Response('Not found', {status:404, headers:{'X-Robots-Tag':'noindex', 'Cache-Control':'no-store'}});
    return new Response(null, {status:302, headers:{Location:site, 'X-Robots-Tag':'noindex', 'Cache-Control':'no-store',
      'Referrer-Policy':'origin'}});
  }
  const page = /^\/(en\/)?p\/([a-z0-9\u0600-\u06ff-]{3,48})\/?$/.exec(path);
  if (page) {
    // Each profile page runs rank queries, so it shares the game's per-visitor request budget.
    if (!(await env.REQUESTS.limit({key:ip})).success) return new Response('Too many requests', {status:429,
      headers:{'Retry-After':'60', 'X-Robots-Tag':'noindex', 'Cache-Control':'no-store'}});
    return profilePage(env, page[1] ? 'en' : 'ar', page[2], day, url);
  }
  if (url.pathname === '/strip') {
    const cache = globalThis.caches?.default;
    const key = new Request(url.origin + '/strip?day=' + day);
    const hit = await cache?.match(key);
    if (hit) return hit;
    const response = Response.json({companies:await linked(env.DB, weekStart(day), day)}, {headers:{
      'Access-Control-Allow-Origin':'*', 'Cache-Control':'public, max-age=300'}});
    await cache?.put(key, response.clone());
    return response;
  }
  return null;
}

export default {
  // Daily cleanup, so visitor hashes and their salts go after two days even when nobody opens a profile.
  async scheduled(event, env) {
    await expireVisitors(env.DB, dayOf(Date.now()));
  },
  async fetch(request, env) {
    const url = new URL(request.url);
    // On the site's own domain the Worker only answers /p/ and /en/p/ profile pages. Anything else under those
    // paths goes to the static site as usual, and the game API never runs there.
    if (url.hostname === new URL(SITE).hostname) {
      const page = request.method === 'GET' ? await publicRoute(request, env, url).catch(error => { console.error(error); return null; }) : null;
      return page || fetch(request);
    }
    if (request.method === 'GET') {
      try {
        const routed = await publicRoute(request, env, url);
        if (routed) return routed;
      } catch (error) {
        console.error(error);
        return new Response('Server error', {status:500, headers:{'Cache-Control':'no-store'}});
      }
    }
    const origin = request.headers.get('Origin');
    const local = ['127.0.0.1','localhost'].includes(url.hostname);
    if (origin !== 'https://shark-tank-egypt.directory' && !(local && /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin))) return new Response(null,{status:403});
    let response;
    try {
      response = request.method === 'OPTIONS' ? new Response(null,{status:204}) : Response.json(await play(request,env));
    } catch (error) {
      if (!(error instanceof Response)) console.error(error);
      response = error instanceof Response ? error : Response.json({error:'server'},{status:500});
    }
    response.headers.set('Access-Control-Allow-Origin',origin);
    response.headers.set('Access-Control-Allow-Methods','POST, OPTIONS');
    response.headers.set('Access-Control-Allow-Headers','Content-Type');
    response.headers.set('Access-Control-Max-Age','3600');
    response.headers.set('Cache-Control','no-store');
    response.headers.set('Vary','Origin');
    return response;
  }
};
