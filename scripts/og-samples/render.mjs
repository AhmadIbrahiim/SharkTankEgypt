// Sample share posters (1200x630) drawn entirely in HTML/SVG from startups.json, rendered with Chromium.
// Usage: node scripts/og-samples/render.mjs <outDir>  (set CHROMIUM_PATH if Playwright has no browser)
import { chromium } from 'playwright';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve, join } from 'node:path';

const OUT = resolve(process.argv[2] ?? '.og-samples/out');
mkdirSync(OUT, { recursive: true });
const ROOT = resolve('.');
const F = `file://${ROOT}/node_modules/@fontsource-variable`;
const startups = Object.fromEntries(JSON.parse(readFileSync('src/data/startups.json', 'utf8')).map((s) => [s.id, s]));
const people = JSON.parse(readFileSync('src/data/people.json', 'utf8')).filter((p) => p.kind === 'shark');
const namesAr = JSON.parse(readFileSync('src/data/names.json', 'utf8'));
const allPeople = JSON.parse(readFileSync('src/data/people.json', 'utf8'));
const personAr = (en) => allPeople.find((p) => p.name?.en === en && p.kind !== 'shark')?.name?.ar ?? namesAr[en] ?? en;
const logo = readFileSync('public/favicon.svg', 'utf8');

// Shark display names as the site shows them (Mohamed Mansour → Mohamed Ismail Mansour).
const sharkName = (n, lang) => {
  const p = people.find((q) => q.name.en === n || q.name.en.replace(' Ismail', '') === n);
  return p ? p.name[lang] : n;
};
const catAr = { Food: 'أغذية', Fintech: 'تكنولوجيا مالية', Manufacturing: 'تصنيع', Tech: 'تكنولوجيا', Fashion: 'أزياء', Health: 'صحة', Education: 'تعليم', Home: 'المنزل', Beauty: 'تجميل', Agriculture: 'زراعة', Retail: 'تجزئة', Services: 'خدمات', Sports: 'رياضة' };
const loc = (l) => (l === 'ar' ? 'ar-EG' : 'en-US');
const n = (x, l) => x.toLocaleString(loc(l));
const money = (x, l) => `${l === 'ar' ? '' : 'EGP '}${new Intl.NumberFormat(loc(l), { notation: 'compact', maximumFractionDigits: 1 }).format(x)}${l === 'ar' ? ' ج.م' : ''}`;
const pct = (x, l) => new Intl.NumberFormat(loc(l), { style: 'percent', maximumFractionDigits: 1 }).format(x / 100);
const val = (a, p) => (a && p ? a / (p / 100) : null);
const esc = (s = '') => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const eyebrow = (s, l) => l === 'ar'
  ? `الموسم ${n(s.season, l)}  |  الحلقة ${n(s.episode, l)}  |  ${catAr[s.category] ?? s.category}`
  : `Season ${s.season} · Episode ${s.episode} · ${s.category}`;
const list = (xs, l) => new Intl.ListFormat(loc(l), { type: 'conjunction' }).format(xs);

// ---------- generative sector art: seeded tiles, palette + motif mix per category ----------
const PAL = {
  Food: ['#8e1b1b', '#c8962e', '#f3e1dc', '#2a1a14'], Fintech: ['#1f5f66', '#c8962e', '#dbe9ea', '#2a1a14'],
  Manufacturing: ['#2a1a14', '#c8962e', '#8e1b1b', '#ece4d6'], Tech: ['#1f5f66', '#2a1a14', '#f6cf73', '#dbe9ea'],
  Fashion: ['#8e1b1b', '#2a1a14', '#ecd3cc', '#c8962e'], Health: ['#2f6b3a', '#e2eee3', '#c8962e', '#2a1a14'],
};
const MOTIFS = { Food: ['half', 'circle', 'dot', 'quarter'], Fintech: ['coin', 'square', 'quarter', 'bars'], Manufacturing: ['gear', 'tri', 'square', 'bars'],
  Tech: ['grid', 'quarter', 'dot', 'square'], Fashion: ['diamond', 'half', 'stripe', 'circle'], Health: ['plus', 'circle', 'half', 'dot'] };
const rng = (seed) => { let h = 2166136261; for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507), h = Math.imul(h ^ (h >>> 13), 3266489909), (h ^= h >>> 16) >>> 0) / 4294967296); };
const tile = (m, x, y, z, fg, bg, r) => {
  const c = `<rect x="${x}" y="${y}" width="${z}" height="${z}" fill="${bg}"/>`, h = z / 2, rot = Math.floor(r() * 4) * 90;
  const g = (s) => `${c}<g transform="rotate(${rot} ${x + h} ${y + h})">${s}</g>`;
  switch (m) {
    case 'half': return g(`<path d="M${x} ${y + h}a${h} ${h} 0 0 1 ${z} 0z" fill="${fg}"/>`);
    case 'quarter': return g(`<path d="M${x} ${y}h${z}a${z} ${z} 0 0 1 -${z} ${z}z" fill="${fg}"/>`);
    case 'circle': return g(`<circle cx="${x + h}" cy="${y + h}" r="${h * .8}" fill="${fg}"/>`);
    case 'dot': return g(`${[0.25, 0.75].flatMap((a) => [0.25, 0.75].map((b) => `<circle cx="${x + z * a}" cy="${y + z * b}" r="${z * .11}" fill="${fg}"/>`)).join('')}`);
    case 'coin': return g(`<circle cx="${x + h}" cy="${y + h}" r="${h * .8}" fill="none" stroke="${fg}" stroke-width="${z * .09}"/><circle cx="${x + h}" cy="${y + h}" r="${h * .4}" fill="${fg}"/>`);
    case 'square': return g(`<rect x="${x + z * .2}" y="${y + z * .2}" width="${z * .6}" height="${z * .6}" fill="${fg}"/>`);
    case 'bars': return g(`${[0, 1, 2].map((i) => `<rect x="${x + z * (.12 + i * .28)}" y="${y + z * (.6 - i * .2)}" width="${z * .2}" height="${z * (.28 + i * .2)}" fill="${fg}"/>`).join('')}`);
    case 'tri': return g(`<path d="M${x} ${y + z}L${x + z} ${y + z}L${x} ${y}z" fill="${fg}"/>`);
    case 'gear': return g(`<circle cx="${x + h}" cy="${y + h}" r="${h * .55}" fill="${fg}"/>${[0, 45, 90, 135].map((a) => `<rect x="${x + h - z * .08}" y="${y + z * .08}" width="${z * .16}" height="${z * .84}" fill="${fg}" transform="rotate(${a} ${x + h} ${y + h})"/>`).join('')}<circle cx="${x + h}" cy="${y + h}" r="${h * .22}" fill="${bg}"/>`);
    case 'grid': return g(`${[0, 1, 2].flatMap((i) => [0, 1, 2].map((j) => (i + j) % 2 ? '' : `<rect x="${x + z * i / 3}" y="${y + z * j / 3}" width="${z / 3}" height="${z / 3}" fill="${fg}"/>`)).join('')}`);
    case 'diamond': return g(`<path d="M${x + h} ${y}L${x + z} ${y + h}L${x + h} ${y + z}L${x} ${y + h}z" fill="${fg}"/>`);
    case 'stripe': return g(`${[0, 1, 2, 3].map((i) => `<rect x="${x}" y="${y + z * i / 4}" width="${z}" height="${z / 8}" fill="${fg}"/>`).join('')}`);
    case 'plus': return g(`<rect x="${x + z * .38}" y="${y + z * .15}" width="${z * .24}" height="${z * .7}" fill="${fg}"/><rect x="${x + z * .15}" y="${y + z * .38}" width="${z * .7}" height="${z * .24}" fill="${fg}"/>`);
  }
};
const art = (s, w, h, z = 105) => {
  const r = rng(s.id), pal = PAL[s.category] ?? PAL.Manufacturing, mot = MOTIFS[s.category] ?? MOTIFS.Manufacturing;
  let out = '';
  for (let y = 0; y < h; y += z) for (let x = 0; x < w; x += z) {
    const bg = pal[Math.floor(r() * pal.length)]; let fg = pal[Math.floor(r() * pal.length)]; if (fg === bg) fg = pal[(pal.indexOf(bg) + 1) % pal.length];
    out += tile(mot[Math.floor(r() * mot.length)], x, y, z, fg, bg, r);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${out}</svg>`;
};

const css = `
@font-face{font-family:R;font-weight:100 900;src:url(${F}/readex-pro/files/readex-pro-arabic-wght-normal.woff2);unicode-range:U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFF,U+0660-0669}
@font-face{font-family:R;font-weight:100 900;src:url(${F}/readex-pro/files/readex-pro-latin-wght-normal.woff2)}
@font-face{font-family:S;font-weight:200 900;src:url(${F}/noto-naskh-arabic/files/noto-naskh-arabic-arabic-wght-normal.woff2);unicode-range:U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFF,U+0660-0669}
@font-face{font-family:S;font-weight:200 900;src:url(${F}/source-serif-4/files/source-serif-4-latin-wght-normal.woff2)}
*{margin:0;padding:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;font-family:R,sans-serif;position:relative}
.brand{display:flex;align-items:center;gap:10px;font-family:S,serif;font-weight:800;font-size:22px}
.brand svg{width:34px;height:34px}
.url{font-size:17px}
.serif{font-family:S,serif}
[dir=rtl] h1{letter-spacing:0!important;line-height:1.3!important}
`;
const doc = (lang, body, extra = '') => `<!doctype html><html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><style>${css}${extra}</style></head><body>${body}</body></html>`;
const brandRow = (lang, light) => `<div class="brand" style="color:${light ? '#FBF8F2' : '#2A1A14'}">${logo.replace('<svg', `<svg style="--x:0"`)}<span>${lang === 'ar' ? 'دليل شارك تانك مصر' : 'Shark Tank Egypt Directory'}</span></div>`;
const URL = 'shark-tank-egypt.directory';

// ---------- A. Deal ticket ----------
const ticket = (s, lang) => {
  const d = s.deal, ar = lang === 'ar';
  return doc(lang, `
<div class="paper"></div>
<div class="left">
  ${brandRow(lang)}
  <div>
    <p class="eb">${eyebrow(s, lang)}</p>
    <h1 class="serif">${esc(s.name[lang])}</h1>
    <p class="fd">${ar ? 'المؤسس' : s.founders.length > 1 ? 'Founders' : 'Founder'}: <b>${esc(list(lang === 'ar' ? s.founders.map(personAr) : s.founders, lang))}</b></p>
  </div>
  <p class="url">${URL}</p>
</div>
<div class="tk">
  <div class="row"><span>${ar ? 'الطلب' : 'The ask'}</span><b>${money(s.ask.amountEGP, lang)}</b><i>${ar ? 'مقابل' : 'for'} ${pct(s.ask.equityPct, lang)}</i></div>
  <div class="cut"></div>
  <div class="row deal"><span>${ar ? 'الصفقة' : 'The deal'}</span><b>${money(d.amountEGP, lang)}</b><i>${ar ? 'مقابل' : 'for'} ${pct(d.equityPct, lang)}</i></div>
  <p class="sh">${ar ? 'مع' : 'With'} ${esc(list(d.sharks.map((x) => sharkName(x, lang)), lang))}</p>
  <div class="stamp">${ar ? 'تمت الصفقة' : 'DEAL'}</div>
</div>`, `
body{background:#F4EFE6;color:#2A1A14;border-top:12px solid #8E1B1B}
.left{position:absolute;inset:40px auto 40px 64px;width:560px;display:flex;flex-direction:column;justify-content:space-between}
[dir=rtl] .left{inset:40px 64px 40px auto}
.eb{white-space:pre;color:#8E1B1B;font-weight:600;font-size:22px;letter-spacing:.5px}
h1{font-size:112px;line-height:1;font-weight:700;letter-spacing:-2px;margin:14px 0 22px}
.fd{font-size:24px;color:#6B5B4F}.fd b{color:#2A1A14;font-weight:500}
.url{color:#6B5B4F}
.tk{position:absolute;top:56px;bottom:56px;right:64px;width:440px;background:#2A1A14;color:#FBF8F2;padding:40px 44px;border-radius:8px}
[dir=rtl] .tk{right:auto;left:64px}
.row span{display:block;font-size:18px;color:#D6C7B2;text-transform:uppercase;letter-spacing:2px}
[dir=rtl] .row span{letter-spacing:0;font-size:22px}
.row{white-space:nowrap}.row b{font-family:S,serif;font-size:54px;font-weight:700;line-height:1.2}
.row i{font-style:normal;font-size:28px;color:#D6C7B2;margin-inline-start:10px}
.row.deal b{color:#F6CF73}.row.deal i{color:#F6CF73}
.cut{height:0;border-top:3px dashed #6B5B4F;margin:26px -44px;position:relative}
.cut:before,.cut:after{content:'';position:absolute;top:-20px;width:38px;height:38px;border-radius:50%;background:#F4EFE6}
.cut:before{left:-19px}.cut:after{right:-19px}
.sh{margin-top:26px;font-size:21px;line-height:1.45;color:#ECE4D6;border-top:1px solid #4A372D;padding-top:18px}
.stamp{position:absolute;bottom:34px;right:34px;transform:rotate(9deg);border:4px solid #4F9A5C;color:#7BC488;font-family:S,serif;font-weight:800;font-size:26px;padding:0 12px;letter-spacing:3px;border-radius:4px}
[dir=rtl] .stamp{right:auto;left:34px;transform:rotate(-9deg);letter-spacing:0;font-size:26px}
`);
};

// ---------- B. Valuation gap ----------
const gap = (s, lang) => {
  const d = s.deal, ar = lang === 'ar', va = val(s.ask.amountEGP, s.ask.equityPct), vd = val(d.amountEGP, d.equityPct);
  const max = Math.max(va, vd), drop = Math.round((1 - vd / va) * 100);
  const after = s.about?.highlights?.[lang]?.find((h) => /round|جولة/.test(h));
  return doc(lang, `
<div class="top">${brandRow(lang, true)}<p class="url">${URL}</p></div>
<div class="hd"><p class="eb">${eyebrow(s, lang)}</p><h1 class="serif">${esc(s.name[lang])}</h1></div>
<div class="chart">
  <div class="bar"><div class="lab"><span>${ar ? 'التقييم في العرض' : 'Valuation pitched'}</span><em>${money(s.ask.amountEGP, lang)} ${ar ? 'مقابل' : 'for'} ${pct(s.ask.equityPct, lang)}</em></div>
    <div class="track"><div class="fill a" style="width:${(va / max) * 100}%"></div><b>${money(va, lang)}</b></div></div>
  <div class="bar"><div class="lab"><span>${ar ? 'التقييم في الصفقة' : 'Valuation in the deal'}</span><em>${money(d.amountEGP, lang)} ${ar ? 'مقابل' : 'for'} ${pct(d.equityPct, lang)}</em></div>
    <div class="track"><div class="fill d" style="width:${(vd / max) * 100}%"></div><b class="in" style="inset-inline-start:calc(${(vd / max) * 100}% + 18px)">${money(vd, lang)}</b></div></div>
</div>
<div class="call"><b class="serif">${ar ? `−${n(drop, lang)}٪` : `−${drop}%`}</b><span>${ar ? 'قيمة أقل مما طلبه المؤسس' : 'valuation cut in the tank'}</span></div>
<div class="ft"><span>${ar ? 'الشاركس' : 'Sharks'}: ${esc(list(d.sharks.map((x) => sharkName(x, lang)), lang))}</span>${after ? `<span class="af">${ar ? 'بعد البرنامج' : 'After the show'}: ${esc(after)}</span>` : ''}</div>
`, `
body{background:#2A1A14;color:#FBF8F2;border-bottom:10px solid #C8962E}
.top{position:absolute;inset:34px 64px auto;display:flex;justify-content:space-between;align-items:center}.url{color:#D6C7B2}
.hd{position:absolute;inset:104px 64px auto}
.eb{white-space:pre;color:#C8962E;font-weight:600;font-size:21px}
h1{font-size:72px;line-height:1.05;font-weight:700;letter-spacing:-1.5px;margin-top:6px}
.chart{position:absolute;inset:262px 330px auto 64px;display:grid;gap:26px}
[dir=rtl] .chart{inset:262px 64px auto 330px}
.lab{display:flex;justify-content:space-between;font-size:19px;margin-bottom:8px}.lab span{color:#D6C7B2}.lab em{font-style:normal;color:#ECE4D6}
.track{position:relative;height:62px;background:rgb(244 239 230 / .08);border-radius:4px}
.fill{position:absolute;inset-block:0;inset-inline-start:0;border-radius:4px}
.fill.a{background:repeating-linear-gradient(135deg,#6B5B4F 0 10px,#584638 10px 20px)}.fill.d{background:#C8962E}
.track b{position:absolute;inset-inline-end:18px;top:50%;transform:translateY(-50%);font-family:S,serif;font-size:32px}
.track b.in{inset-inline-end:auto;color:#F6CF73}
.call{position:absolute;top:262px;right:64px;width:236px;height:212px;border:2px solid #C8962E;border-radius:6px;padding:22px;display:flex;flex-direction:column;justify-content:center}
[dir=rtl] .call{right:auto;left:64px}
.call b{font-size:76px;line-height:1;color:#F6CF73}.call span{font-size:20px;color:#ECE4D6;margin-top:10px;line-height:1.35}
.ft{position:absolute;inset:auto 64px 34px;display:flex;flex-direction:column;gap:6px;font-size:19px;color:#D6C7B2;border-top:1px solid #4A372D;padding-top:14px}
.ft .af{color:#F6CF73}
`);
};

// ---------- C. Sector art (honest no-deal) ----------
const sector = (s, lang) => {
  const ar = lang === 'ar', d = s.deal, up = s.updates?.[0];
  const made = d?.made;
  const ym = up ? new Date(up.date + '-01').toLocaleDateString(loc(lang), { month: 'short', year: 'numeric' }) : '';
  return doc(lang, `
<div class="art">${art(s, 480, 630)}</div>
<div class="tx">
  ${brandRow(lang)}
  <div>
    <p class="eb">${eyebrow(s, lang)}</p>
    <h1 class="serif">${esc(s.name[lang])}</h1>
    <p class="hl">${esc(s.about.highlights[lang][0])}</p>
    <div class="res ${made ? 'ok' : 'no'}">
      <div><span>${ar ? 'الطلب' : 'Asked'}</span><b>${money(s.ask.amountEGP, lang)} ${ar ? 'مقابل' : 'for'} ${pct(s.ask.equityPct, lang)}</b></div>
      <div><span>${ar ? 'النتيجة' : 'Outcome'}</span><b>${made ? (ar ? 'تمت الصفقة' : 'Deal') : (ar ? 'بدون صفقة' : 'No deal')}</b></div>
    </div>
    ${up ? `<p class="up"><span>${ar ? 'بعد البرنامج' : 'After the show'}${ar ? '، ' : ', '}${ym}</span>${esc(up[lang].split(/,|،/)[0])}</p>` : ''}
  </div>
  <p class="url">${URL}</p>
</div>`, `
body{background:#FBF8F2;color:#2A1A14}
.art{position:absolute;inset-block:0;inset-inline-start:0;width:480px}
.tx{position:absolute;inset-block:40px;inset-inline:540px 64px;display:flex;flex-direction:column;justify-content:space-between}
.eb{white-space:pre;color:#1F5F66;font-weight:600;font-size:20px}
h1{font-size:88px;line-height:1.02;font-weight:700;letter-spacing:-1.5px;margin:8px 0 12px}
.hl{font-size:24px;color:#6B5B4F;line-height:1.4}
.res{display:flex;margin-top:24px;border-top:5px solid #6B5B4F;background:#ECE4D6}
.res.ok{border-color:#2F6B3A}
.res div{flex:1;padding:12px 20px}.res div+div{border-inline-start:1px solid #E3D7C3}
.res span{display:block;font-size:15px;color:#6B5B4F}.res b{font-family:S,serif;font-size:28px}
.up{margin-top:16px;font-size:20px;line-height:1.4}.up span{display:block;font-size:15px;color:#1F5F66;font-weight:600}
.url{color:#6B5B4F}
`);
};

// ---------- D. Arabic-first: art band + deal ----------
const arabic = (s) => {
  const lang = 'ar', d = s.deal;
  return doc(lang, `
<div class="band">${art(s, 1200, 150, 75)}</div>
<div class="wrap">
  <div class="mn">
    <p class="eb">${eyebrow(s, lang)}</p>
    <h1 class="serif">${esc(s.name.ar)}</h1>
    <p class="en">${esc(s.name.en)}</p>
    <p class="fd">${s.founders.length > 1 ? 'المؤسسون' : 'المؤسس'}: ${esc(list(s.founders.map(personAr), lang))}</p>
  </div>
  <div class="dl">
    <div><span>طلب</span><b>${money(s.ask.amountEGP, lang)}</b><i>مقابل ${pct(s.ask.equityPct, lang)}</i></div>
    <div class="arrow">←</div>
    <div class="g"><span>حصل على</span><b>${money(d.amountEGP, lang)}</b><i>مقابل ${pct(d.equityPct, lang)}</i></div>
  </div>
</div>
<div class="ft"><span>مع ${esc(list(d.sharks.map((x) => sharkName(x, lang)), lang))}</span>${brandRow(lang, true)}</div>
`, `
body{background:#2A1A14;color:#FBF8F2}
.band{position:absolute;inset:0 0 auto;height:150px;opacity:.95}
.wrap{position:absolute;inset:178px 64px 110px;display:flex;justify-content:space-between;align-items:center;gap:40px}
.eb{white-space:pre;color:#C8962E;font-weight:600;font-size:24px}
h1{font-size:104px;font-weight:700;margin-top:2px}
.en{font-size:24px;color:#D6C7B2;margin-top:-6px}
.fd{font-size:23px;color:#ECE4D6;margin-top:10px}
.dl{display:flex;align-items:center;gap:18px;flex:none}
.dl>div{text-align:center}.dl span{display:block;font-size:22px;color:#D6C7B2}
.dl b{display:block;font-family:S,serif;font-size:50px;font-weight:700;line-height:1.3}
.dl i{font-style:normal;font-size:26px;color:#D6C7B2}
.dl .g{background:#C8962E;color:#2A1A14;padding:16px 26px;border-radius:8px}.dl .g span,.dl .g i{color:#2A1A14}
.arrow{font-size:44px;color:#C8962E}
.ft{position:absolute;inset:auto 64px 32px;display:flex;justify-content:space-between;align-items:center;border-top:1px solid #4A372D;padding-top:18px;font-size:22px;color:#ECE4D6}
`);
};

const jobs = [
  ['1-deal-ticket-bar-and-jar', ticket(startups['bar-and-jar'], 'en')],
  ['2-valuation-gap-simplex', gap(startups.simplex, 'en')],
  ['3-sector-art-masroofi', sector(startups.masroufi, 'en')],
  ['4-arabic-first-simplex', arabic(startups.simplex)],
];
// Sector-art variety: same layout across categories, so 240 cards do not look the same.
const pick = Object.values(startups).filter((s) => s.season && s.ask?.amountEGP && s.ask?.equityPct && s.about?.highlights?.en?.length);
for (const c of ['Food', 'Tech', 'Fashion', 'Health', 'Manufacturing']) {
  const s = pick.find((x) => x.category === c); if (s) jobs.push([`variety-${c.toLowerCase()}-${s.id}`, sector(s, 'en')]);
}
jobs.push(['5-sector-art-masroofi-ar', sector(startups.masroufi, 'ar')]);

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
for (const [name, html] of jobs) {
  const f = join(OUT, `${name}.html`); writeFileSync(f, html);
  await tab.goto(`file://${f}`); await tab.evaluate(() => document.fonts.ready);
  await tab.screenshot({ path: join(OUT, `${name}.png`) });
  console.log(name);
}
await browser.close();
