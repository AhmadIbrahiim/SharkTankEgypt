// Saves the image behind each Facebook photo or post link (its og:image, which Facebook serves to link-preview
// crawlers) into a folder, with a manifest that keeps each image's source link for credits.
// Usage: node scripts/fb-cards.mjs <out-dir> <facebook-url>...
import { mkdirSync, writeFileSync } from 'node:fs';
import { get, meta, PREVIEW } from './harvest.mjs';

const [out, ...urls] = process.argv.slice(2);
if (!out || !urls.length) { console.error('usage: node scripts/fb-cards.mjs <out-dir> <facebook-url>...'); process.exit(2); }
mkdirSync(out, { recursive: true });
const manifest = [];
let failed = 0;
for (const [i, url] of urls.entries()) {
  try {
    const { html } = await get(url, PREVIEW);
    const image = meta(html, 'og:image');
    if (!image) throw new Error('no og:image (private post, or Facebook served a login page)');
    const res = await fetch(image, { headers: { 'user-agent': PREVIEW }, signal: AbortSignal.timeout(20000) });
    if (!res.ok || !/^image\//.test(res.headers.get('content-type') ?? '')) throw new Error(`image HTTP ${res.status} ${res.headers.get('content-type')}`);
    const id = new URL(url).searchParams.get('fbid') ?? `card-${i + 1}`;
    const file = `${id}.jpg`;
    writeFileSync(`${out}/${file}`, Buffer.from(await res.arrayBuffer()));
    manifest.push({ url, file, title: meta(html, 'og:title'), description: meta(html, 'og:description') });
    console.log('✓', url, '→', file);
  } catch (e) {
    failed++;
    manifest.push({ url, error: e.message });
    console.log('✗', url, e.message);
  }
}
writeFileSync(`${out}/manifest.json`, JSON.stringify(manifest, null, 1) + '\n');
console.log(`${urls.length - failed} saved, ${failed} failed`);
