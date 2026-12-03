// Checks whether each startup's website still loads and records the result in src/data/website-status.json.
// A site only counts as down after two failed checks in a row, so one bad night doesn't mark a company closed.
// Usage: node scripts/check-websites.mjs
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const FILE = 'src/data/website-status.json';
const startups = JSON.parse(readFileSync('src/data/startups.json', 'utf8'));
const prev = existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')) : {};
const today = new Date().toISOString().slice(0, 10);
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36';
// A page that answers but says the domain lapsed is as good as down.
const PARKED = /domain (is )?for sale|buy this domain|this domain (has expired|is parked)|account (has been )?suspended|parked free|hugedomains|sedo\.com/i;

async function probe(url) {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const r = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(20000), headers: { 'user-agent': UA, accept: 'text/html,*/*' } });
      const body = (await r.text()).slice(0, 200000);
      if (PARKED.test(body)) return { ok: false, code: r.status, why: 'parked' };
      // 401/403/429 mean a server is there and refused a bot, not that the company is gone.
      if (r.ok || [401, 403, 429].includes(r.status)) return { ok: true, code: r.status };
      if (attempt) return { ok: false, code: r.status };
    } catch (e) {
      if (attempt) return { ok: false, code: 0, why: e.cause?.code || e.name };
    }
    await new Promise((res) => setTimeout(res, 3000));
  }
}

const out = {};
const sites = startups.filter((x) => x.website);
for (const [i, x] of sites.entries()) {
  const r = await probe(x.website);
  const was = prev[x.id] ?? {};
  const fails = r.ok ? 0 : (was.fails ?? 0) + 1;
  out[x.id] = {
    url: x.website,
    // live until two failed checks in a row; lastLive is the last date the site answered
    live: r.ok || fails < 2 ? (r.ok ? true : was.live ?? true) : false,
    lastLive: r.ok ? today : was.lastLive ?? null,
    checked: today,
    fails,
    ...(r.ok ? {} : { code: r.code, ...(r.why && { why: r.why }) }),
  };
  console.log(`${i + 1}/${sites.length} ${r.ok ? 'ok  ' : 'FAIL'} ${r.code} ${x.id} ${x.website}`);
}
writeFileSync(FILE, JSON.stringify(out, null, 1) + '\n');
console.log(`${Object.values(out).filter((s) => s.live).length} live, ${Object.values(out).filter((s) => !s.live).length} down`);
