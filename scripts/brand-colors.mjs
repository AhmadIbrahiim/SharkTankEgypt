// Picks two or three brand colours from each startup's logo in public/logos/ and writes them to src/data/brands.json.
// Colours are the most common saturated hues in the logo (white, black, greys and transparency are skipped).
// A logo with no usable colour (a black or white wordmark) keeps the sector default; check the result by eye.
// Usage: node scripts/brand-colors.mjs [--only id1,id2]   (set CHROMIUM_PATH if Playwright has no browser)
import { chromium } from 'playwright';
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';

const OUT = 'src/data/brands.json', DIR = 'public/logos';
const only = process.argv.includes('--only') ? process.argv[process.argv.indexOf('--only') + 1].split(',') : null;
const brands = existsSync(OUT) ? JSON.parse(readFileSync(OUT, 'utf8')) : {};
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const page = await browser.newPage();
for (const [id, b] of Object.entries(brands)) {
  if (only && !only.includes(id)) continue;
  if (!b.logo) continue;
  const file = `${DIR}/${b.logo.split('/').pop()}`;
  const data = `data:image/${{ svg: 'svg+xml', jpg: 'jpeg', webp: 'webp' }[file.split('.').pop()] ?? 'png'};base64,${readFileSync(file).toString('base64')}`;
  const colors = await page.evaluate(async (src) => {
    const img = new Image(); img.src = src; await img.decode();
    const c = document.createElement('canvas'), s = 96; c.width = c.height = s;
    const g = c.getContext('2d'); g.drawImage(img, 0, 0, s, s);
    const px = g.getImageData(0, 0, s, s).data, bins = new Map();
    for (let i = 0; i < px.length; i += 4) {
      const [r, gg, b, a] = [px[i], px[i + 1], px[i + 2], px[i + 3]]; if (a < 200) continue;
      const max = Math.max(r, gg, b), min = Math.min(r, gg, b), sat = max ? (max - min) / max : 0;
      if (sat < .28 || max < 45) continue; // greys, white, black
      const k = [r, gg, b].map((v) => v >> 5).join(',');
      const e = bins.get(k) ?? { n: 0, r: 0, g: 0, b: 0 }; e.n++; e.r += r; e.g += gg; e.b += b; bins.set(k, e);
    }
    const hue = ({ r, g, b }) => { const mx = Math.max(r, g, b), mn = Math.min(r, g, b); if (mx === mn) return 0; const d = mx - mn;
      return (mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60; };
    const out = [];
    for (const e of [...bins.values()].sort((a, b) => b.n - a.n)) {
      const c = { r: e.r / e.n, g: e.g / e.n, b: e.b / e.n };
      if (e.n < 12 || out.some((o) => Math.min(Math.abs(hue(o) - hue(c)), 360 - Math.abs(hue(o) - hue(c))) < 28)) continue;
      out.push(c); if (out.length === 3) break;
    }
    return out.map(({ r, g, b }) => `#${[r, g, b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`);
  }, data);
  if (colors.length) brands[id].colors = colors;
  console.log(id, colors.join(' ') || '(no colour: keeps sector default)');
}
await browser.close();
writeFileSync(OUT, `${JSON.stringify(brands, null, 1)}\n`);
