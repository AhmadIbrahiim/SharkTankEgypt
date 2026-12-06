// Fetch a logo or icon for each startup from its own website or app-store listing.
// Order: App Store icon (iTunes lookup API), Google Play icon, website apple-touch-icon,
// website header/logo <img>, website og:image. Saves <out>/<id>.<ext> plus <out>/sources.json.
// Usage: node fetch-logos.mjs [--out og-logos] [--only id1,id2] [--data src/data/startups.json]
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const arg = (k, d) => (process.argv.includes(k) ? process.argv[process.argv.indexOf(k) + 1] : d);
const OUT = arg('--out', 'og-logos'), ONLY = arg('--only', '')?.split(',').filter(Boolean);
const startups = JSON.parse(readFileSync(arg('--data', 'src/data/startups.json'), 'utf8')).filter((s) => !ONLY.length || ONLY.includes(s.id));
mkdirSync(OUT, { recursive: true });
const UA = { 'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126 Safari/537.36' };
const get = async (url) => { const r = await fetch(url, { headers: UA, redirect: 'follow', signal: AbortSignal.timeout(20000) }); if (!r.ok) throw new Error(`${r.status} ${url}`); return r; };
const attr = (tag, name) => tag.match(new RegExp(`${name}\\s*=\\s*["']([^"']+)["']`, 'i'))?.[1];
const EXT = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/svg+xml': 'svg', 'image/x-icon': 'ico', 'image/vnd.microsoft.icon': 'ico', 'image/gif': 'gif', 'image/avif': 'avif' };

async function candidates(s) {
  const out = [], L = s.links ?? {};
  const appId = L.appStore?.match(/id(\d+)/)?.[1];
  if (appId) try { const j = await (await get(`https://itunes.apple.com/lookup?id=${appId}`)).json(); const a = j.results?.[0]?.artworkUrl512; if (a) out.push(['appStore', a]); } catch {}
  if (L.googlePlay) try { const h = await (await get(L.googlePlay)).text(); const m = h.match(/<meta[^>]+property=["']og:image["'][^>]*>/i); const u = m && attr(m[0], 'content'); if (u) out.push(['googlePlay', u.replace(/=w\d+.*$/, '=s512')]); } catch {}
  if (s.website) try {
    const r = await get(s.website), base = r.url, h = await r.text(), abs = (u) => new URL(u.replace(/&amp;/g, '&'), base).href;
    const touch = [...h.matchAll(/<link[^>]+rel=["'][^"']*apple-touch-icon[^"']*["'][^>]*>/gi)].map((m) => attr(m[0], 'href')).filter(Boolean);
    // Header logo first (the first <img> inside <header>, or inside a link to the home page), then images
    // whose alt names the startup, then any 'logo' image. The last can be a stockist or partner logo.
    const src = (t) => attr(t, 'src') || attr(t, 'data-src');
    const imgs = [...h.matchAll(/<img[^>]+>/gi)].map((m) => m[0]);
    const header = h.match(/<header[\s\S]*?<\/header>/i)?.[0] ?? '';
    const home = [...h.matchAll(/<a[^>]+href=["'](?:\/|https?:\/\/[^"'\/]+\/?)["'][^>]*>\s*(<img[^>]+>)/gi)].map((m) => m[1]);
    const words = s.name.en.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 2);
    const named = imgs.filter((t) => words.some((w) => (attr(t, 'alt') ?? '').toLowerCase().includes(w)));
    const logos = [...[...header.matchAll(/<img[^>]+>/gi)].map((m) => m[0]).slice(0, 1), ...home, ...named, ...imgs.filter((t) => /logo/i.test(t))]
      .map(src).filter(Boolean).filter((u, i, a) => a.indexOf(u) === i);
    const og = h.match(/<meta[^>]+property=["']og:image["'][^>]*>/i);
    logos.forEach((u) => out.push(['websiteLogo', abs(u)]));
    touch.forEach((u) => out.push(['appleTouchIcon', abs(u)]));
    if (og && attr(og[0], 'content')) out.push(['ogImage', abs(attr(og[0], 'content'))]);
  } catch (e) { console.warn(`${s.id}: website failed (${e.message})`); }
  return out;
}

// Earlier results for startups outside --only are kept.
const sources = existsSync(join(OUT, 'sources.json')) ? JSON.parse(readFileSync(join(OUT, 'sources.json'), 'utf8')) : {};
for (const s of startups) {
  const cands = await candidates(s);
  sources[s.id] = { candidates: cands };
  for (const [kind, url] of cands) {
    try {
      const r = await get(url), type = (r.headers.get('content-type') ?? '').split(';')[0];
      if (type && !type.startsWith('image/')) continue; // an HTML error page or redirect, not a logo
      const buf = Buffer.from(await r.arrayBuffer());
      if (buf.length < 300) continue;
      const ext = EXT[type] ?? url.match(/\.(png|jpe?g|webp|svg|ico|gif)(\?|$)/i)?.[1]?.toLowerCase().replace('jpeg', 'jpg') ?? 'png';
      writeFileSync(join(OUT, `${s.id}.${ext}`), buf);
      sources[s.id].saved = { kind, url, file: `${s.id}.${ext}`, bytes: buf.length };
      console.log(`${s.id}: ${kind} -> ${s.id}.${ext}`);
      break;
    } catch {}
  }
  if (!sources[s.id].saved) console.log(`${s.id}: no logo found`);
}
writeFileSync(join(OUT, 'sources.json'), JSON.stringify(sources, null, 1));
