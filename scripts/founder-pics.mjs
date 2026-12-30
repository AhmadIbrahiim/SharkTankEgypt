// Draws every founder's profile picture: the person as a sticker, rising from the water in front of a shark fin.
// Usage (macOS, for the cutouts): node scripts/founder-pics.mjs [founder-id…]   No ids: only founders without a picture yet; --all: everyone.
import { chromium } from 'playwright'; import sharp from 'sharp';
import { execFileSync } from 'node:child_process'; import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path';

const OUT = 'public/people/pp', args = process.argv.slice(2), S = 480;
const slug = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const startups = JSON.parse(readFileSync('src/data/startups.json', 'utf8'));
const people = new Map(JSON.parse(readFileSync('src/data/people.json', 'utf8')).filter((p) => p.kind === 'founder').map((p) => [p.id, p]));
const founders = new Map();
for (const x of startups) for (const n of x.founders ?? []) {
  const id = slug(n); if (!id) continue;
  const f = founders.get(id) ?? { id, name: people.get(id)?.name.en ?? n, photo: people.get(id)?.photo?.url };
  // Same rule as src/config.ts: a sole founder may use the reviewed frame from their pitch.
  if (!f.photo && x.founders.length === 1 && x.video && existsSync(`public/people/pitch-${x.video}.jpg`)) f.photo = `/people/pitch-${x.video}.jpg`;
  founders.set(id, f);
}
const ids = args.filter((a) => a !== '--all');
for (const id of ids) if (!founders.has(id)) throw new Error(`No founder "${id}"`);
const todo = [...founders.values()].filter((f) => (ids.length ? ids.includes(f.id) : args.includes('--all') || !existsSync(`${OUT}/${f.id}.webp`)));

// Chosen by eye. Crop [left, right, bottom] as fractions of the photo: screens, captions and bystanders the cutout kept.
const CROP = {
  'anees-abdullateef': [.3, 1, 1], 'fatma-youssef': [.2, 1, 1], 'rana-rafie': [0, .94, 1],
  'mariam-el-shabakshy-interview': [0, 1, .66], 'pitch-group-Zozntdgiv5A': [0, 1, .62],
};
const NO_PERSON = ['joint-7246018', 'mohamed-mahmoud', 'amir-ali', 'nourhan-hany', 'seif-ramadan'];   // no clean cutout: initials instead
const TWO = ['pov-founders', 'masroofi-pitch', 'mohamed-akmal'];   // two people, one face found: show both, never pick one
const key = (u) => u?.replace(/^.*\/|\.\w+$/g, '');
const shared = (u) => [...founders.values()].filter((f) => f.photo === u).length > 1;

// Cutouts and faces, one per photo file.
const tmp = mkdtempSync(join(tmpdir(), 'pp-')), cuts = new Map();
const files = [...new Set(todo.map((f) => f.photo).filter((u) => u?.startsWith('/people/') && !NO_PERSON.includes(key(u))))];
if (files.length) {
  execFileSync('clang', ['-fobjc-arc', '-O2', ...['AppKit', 'CoreImage', 'Vision', 'CoreVideo'].flatMap((f) => ['-framework', f]), '-o', `${tmp}/cut`, 'scripts/founder-cutout.m'], { stdio: 'ignore' });
  const out = execFileSync(`${tmp}/cut`, files.flatMap((u, i) => [`public${u}`, `${tmp}/${i}.png`])).toString();
  for (const line of out.trim().split('\n')) {
    const [file, W, H, ...faces] = line.split(' '); if (file === 'FAIL') continue;
    const url = files[+file.match(/(\d+)\.png$/)[1]], [cl, cr, cb] = CROP[key(url)] ?? [0, 1, 1];
    if (CROP[key(url)]) {
      const left = Math.round(cl * W), width = Math.round(cr * W) - left, height = Math.round(cb * H);
      writeFileSync(file, await sharp(await sharp(file).extract({ left, top: 0, width, height }).toBuffer()).extend({ left, right: W - left - width, top: 0, bottom: H - height, background: '#0000' }).png().toBuffer());
    }
    const { data, info } = await sharp(file).extractChannel('alpha').raw().toBuffer({ resolveWithObject: true });
    let l = info.width, r = 0, t = info.height, b = 0;
    for (let y = 0; y < info.height; y++) for (let x = 0; x < info.width; x++) if (data[y * info.width + x] > 90) { l = Math.min(l, x); r = Math.max(r, x); t = Math.min(t, y); b = Math.max(b, y); }
    cuts.set(url, { file, group: shared(url) || faces.length > 1 || TWO.includes(key(url)), W: +W, H: +H, box: { l, r: r + 1, t, b: b + 1 }, faces: faces.map((f) => f.split(',').map(Number)) });
  }
}

const INK = '#0b0a2a', PAL = [
  { bg: '#fff200', hi: '#ffffff', fin: '#0a6cff', sea: '#42cdf8' },
  { bg: '#42cdf8', hi: '#c9f3ff', fin: '#fff200', sea: '#0a6cff' },
  { bg: '#0a6cff', hi: '#4b9bff', fin: '#e50112', sea: '#fff200' },
  { bg: '#e50112', hi: '#ff5a5f', fin: '#42cdf8', sea: '#fff200' },
];
const hash = (s) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
/** Where the cutout goes: faces about the same size and height on every picture, the cut edge always under the water. */
const place = ({ W, box, faces, group }) => {
  const w = box.r - box.l, h = box.b - box.t;
  if (group) {   // everyone in the frame: nobody is singled out
    const s = Math.min(3, 450 / w, 390 / h * 1.5), cy = faces.length ? faces.reduce((a, f) => a + f[1] + f[3] / 2, 0) / faces.length : box.t + h * .15;
    return { s, x: S / 2 - (box.l + w / 2) * s, y: Math.max(200 - cy * s, 445 - box.b * s, 24 - box.t * s) };
  }
  const [fx, fy, fw, fh] = faces[0] ?? [box.l + w * .25, box.t, w * .5, h * .3], cx = fx + fw / 2, cy = fy + fh / 2;
  const s = Math.min(3.8, 215 / fh, Math.max(158 / fh, 225 / (box.b - cy)));   // a tight crop grows until its lower edge reaches the water
  let x = S / 2 - cx * s;
  if (box.r >= W - 2 && x + W * s < S) x += Math.min(95, S + 6 - x - W * s);     // a side cut by the photo's edge moves out of the picture
  else if (box.l <= 1 && x > 0) x -= Math.min(95, x + 6);
  return { s, x, y: Math.max(210 - cy * s, 445 - box.b * s, 24 - box.t * s) };
};
const FIN = 'M66 420C112 250 214 78 424 26C372 128 366 262 424 420Z';
const WAVE = 'M-20 404q31 -34 65 -8t65 0t65 0t65 0t65 0t65 0t65 0t65 0V500H-20Z';
const font = readFileSync('node_modules/@fontsource-variable/big-shoulders-display/files/big-shoulders-display-latin-wght-normal.woff2').toString('base64');
const html = (f) => {
  const h = hash(f.id), c = PAL[h % 4], flip = (h >> 3) & 1, cut = cuts.get(f.photo), p = cut && place(cut);
  const ini = f.name.split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
  const ring = (n, col) => Array.from({ length: 8 }, (_, i) => `drop-shadow(${(Math.cos(i * Math.PI / 4) * n / 2).toFixed(1)}px ${(Math.sin(i * Math.PI / 4) * n / 2).toFixed(1)}px 0 ${col})`).join(' ');
  return `<div class="pp" style="background:radial-gradient(circle at 50% 42%,${c.hi},${c.bg} 62%)"><i style="${flip ? 'left' : 'right'}:0"></i>
<svg viewBox="0 0 ${S} ${S}"${flip ? ' style="transform:scaleX(-1)"' : ''}><path d="${FIN}" fill="${INK}" transform="translate(12 10)"/><path d="${FIN}" fill="${c.fin}" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/></svg>
${cut ? `<div class="man" style="filter:saturate(1.08) contrast(1.04) ${ring(5, '#fff')}"><img src="data:image/png;base64,${readFileSync(cut.file).toString('base64')}" style="width:${cut.W * p.s}px;left:${p.x}px;top:${p.y}px"></div>` : `<b>${ini}</b>`}
<svg viewBox="0 0 ${S} ${S}"><path d="${WAVE}" fill="${c.sea}" stroke="${INK}" stroke-width="9"/><path d="${WAVE}" fill="none" stroke="#fff" stroke-width="7" opacity=".8" transform="translate(0 22)"/></svg></div>`;
};
const css = `@font-face{font-family:En;font-weight:100 900;src:url(data:font/woff2;base64,${font})}*{margin:0}.pp{position:relative;width:${S}px;height:${S}px;overflow:hidden}.pp>*{position:absolute;inset:0;width:100%;height:100%}
.pp>i{background:radial-gradient(${INK} 3.2px,#0000 3.8px) 0 0/17px 17px;inset:0 auto auto;width:62%;height:62%;opacity:.2;-webkit-mask:radial-gradient(circle at 50% 0,#000,#0000 70%)}
.man img{position:absolute;max-width:none}.pp>b{display:grid;place-items:center;height:88%;font:900 250px/1 En;color:#fff;-webkit-text-stroke:22px ${INK};paint-order:stroke fill;letter-spacing:4px}`;
mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch(), queue = [...todo];
await Promise.all([1, 2, 3].map(async () => {
  const page = await browser.newPage({ viewport: { width: S, height: S } });
  for (let f; (f = queue.shift());) {
    await page.setContent(`<style>${css}</style>${html(f)}`);
    await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode())]));
    await sharp(await page.screenshot()).webp({ quality: 82 }).toFile(`${OUT}/${f.id}.webp`);
  }
}));
await browser.close();
// group: shows co-founders or others too. initials: no person on it, so no photo credit.
const LIST = 'src/data/founder-pics.json', done = new Set(todo.map((f) => f.id));
const old = existsSync(LIST) ? JSON.parse(readFileSync(LIST, 'utf8')) : { group: [], initials: [] };
const merge = (was, now) => [...was.filter((id) => founders.has(id) && !done.has(id)), ...todo.filter(now).map((f) => f.id)].sort();
writeFileSync(LIST, `${JSON.stringify({ group: merge(old.group, (f) => cuts.get(f.photo)?.group), initials: merge(old.initials, (f) => !cuts.has(f.photo)) }, null, 1)}\n`);
console.log(`${todo.length} pictures: ${todo.filter((f) => cuts.has(f.photo)).length} with a photo, ${todo.filter((f) => !cuts.has(f.photo)).map((f) => f.id).join(', ') || 'none'} without`);
