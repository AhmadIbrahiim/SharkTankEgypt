// Round 2 sample posters: one illustrated scene per startup, drawn in SVG in the startup's own brand colours.
// Usage: FONTS=/path/to/node_modules node scripts/og-samples/render2.mjs <outDir>   (set CHROMIUM_PATH if needed)
import { chromium } from 'playwright';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { resolve, join } from 'node:path';

const OUT = resolve(process.argv[2] ?? 'og-samples-out');
mkdirSync(OUT, { recursive: true });
const FN = `file://${resolve(process.env.FONTS ?? 'node_modules')}`;
const ROOT = `file://${resolve('node_modules')}`;
const S = Object.fromEntries(JSON.parse(readFileSync('src/data/startups.json', 'utf8')).map((s) => [s.id, s]));
const allPeople = JSON.parse(readFileSync('src/data/people.json', 'utf8'));
const namesAr = JSON.parse(readFileSync('src/data/names.json', 'utf8'));
const logo = readFileSync('public/favicon.svg', 'utf8');
const sharkName = (n, l) => allPeople.find((q) => q.kind === 'shark' && (q.name.en === n || q.name.en.replace(' Ismail', '') === n))?.name[l] ?? n;
const personAr = (en) => allPeople.find((p) => p.name?.en === en && p.kind !== 'shark')?.name?.ar ?? namesAr[en] ?? en;
const loc = (l) => (l === 'ar' ? 'ar-EG' : 'en-US');
const num = (x, l) => x.toLocaleString(loc(l));
const money = (x, l) => l === 'ar' ? `${new Intl.NumberFormat('ar-EG', { notation: 'compact', maximumFractionDigits: 1 }).format(x)} ج.م`
  : `EGP ${new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(x)}`;
const pct = (x, l) => new Intl.NumberFormat(loc(l), { style: 'percent', maximumFractionDigits: 1 }).format(x / 100);
const list = (xs, l) => new Intl.ListFormat(loc(l), { type: 'conjunction' }).format(xs);
const esc = (s = '') => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const ep = (s, l) => l === 'ar' ? `الموسم ${num(s.season, l)}  |  الحلقة ${num(s.episode, l)}` : `Season ${s.season} · Episode ${s.episode}`;

const fonts = `
@font-face{font-family:Baloo;font-weight:800;src:url(${FN}/@fontsource/baloo-bhaijaan-2/files/baloo-bhaijaan-2-arabic-800-normal.woff2);unicode-range:U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFF,U+0660-0669}
@font-face{font-family:Baloo;font-weight:800;src:url(${FN}/@fontsource/baloo-bhaijaan-2/files/baloo-bhaijaan-2-latin-800-normal.woff2)}
@font-face{font-family:Baloo;font-weight:600;src:url(${FN}/@fontsource/baloo-bhaijaan-2/files/baloo-bhaijaan-2-arabic-700-normal.woff2);unicode-range:U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFF,U+0660-0669}
@font-face{font-family:Baloo;font-weight:600;src:url(${FN}/@fontsource/baloo-bhaijaan-2/files/baloo-bhaijaan-2-latin-700-normal.woff2)}
@font-face{font-family:Lilita;src:url(${FN}/@fontsource/lilita-one/files/lilita-one-latin-400-normal.woff2)}
@font-face{font-family:Fredoka;font-weight:300 700;src:url(${FN}/@fontsource-variable/fredoka/files/fredoka-latin-wght-normal.woff2)}
@font-face{font-family:Grotesk;font-weight:300 700;src:url(${FN}/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2)}
@font-face{font-family:R;font-weight:100 900;src:url(${ROOT}/@fontsource-variable/readex-pro/files/readex-pro-arabic-wght-normal.woff2);unicode-range:U+0600-06FF,U+0660-0669}
@font-face{font-family:R;font-weight:100 900;src:url(${ROOT}/@fontsource-variable/readex-pro/files/readex-pro-latin-wght-normal.woff2)}
*{margin:0;padding:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;position:relative;font-family:R,sans-serif}
.scene{position:absolute;inset:0}
.site{position:absolute;bottom:26px;display:flex;align-items:center;gap:8px;font:600 16px R,sans-serif;padding:7px 14px 7px 8px;border-radius:99px}
.site svg{width:24px;height:24px}
.top{display:flex;align-items:center;gap:16px}
.logo{flex:none;height:92px;min-width:92px;border-radius:24px;background:#fff;box-shadow:0 6px 0 rgb(0 0 0 / .12);overflow:hidden;display:grid;place-items:center}
.logo.icon{width:92px}.logo.icon img{width:92px;height:92px;object-fit:cover;display:block}
.logo.mark{padding:10px 18px}.logo.mark img{height:72px;width:auto;max-width:230px;object-fit:contain;display:block}
.logo.mono{color:#fff;font:800 54px Baloo,sans-serif}
.photo{position:absolute;overflow:hidden}.photo img{width:100%;height:100%;object-fit:cover}
.polaroid{position:absolute;background:#fff;padding:10px 10px 34px;box-shadow:0 10px 24px rgb(0 0 0 / .18)}
.polaroid img{display:block;width:100%;height:100%;object-fit:cover}
.polaroid span{position:absolute;left:0;right:0;bottom:6px;text-align:center;font:600 16px Fredoka,Baloo,sans-serif;color:#333}

`;

// Logos and pictures: LOGOS dir holds <id>.png (square app icons or wide wordmarks); pitch stills come from public/startups.
const LOGOS = resolve(process.env.LOGOS ?? 'og-logos');
const PUB = `file://${resolve('public')}`;
const fileIf = (p) => (existsSync(p) ? `file://${p}` : null);
const logoOf = (id) => ['png', 'jpg', 'webp', 'svg', 'ico', 'gif', 'avif'].map((e) => fileIf(join(LOGOS, `${id}.${e}`))).find(Boolean) ?? null;
// Square icons get a rounded tile; wide wordmarks get a white pill. Fallback: a monogram in the brand colour.
// App-store icons fill a rounded tile; website logos sit on a white tile, scaled to fit.
const SRC = existsSync(join(LOGOS, 'sources.json')) ? JSON.parse(readFileSync(join(LOGOS, 'sources.json'), 'utf8')) : {};
const isIcon = (id) => /appStore|googlePlay/.test(SRC[id]?.saved?.kind ?? '');
const badge = (s, l, color) => { const src = logoOf(s.id);
  return src ? `<div class="logo ${isIcon(s.id) ? 'icon' : 'mark'}"><img src="${src}"></div>`
    : `<div class="logo mono" style="background:${color}">${esc((l === 'ar' ? s.name.ar : s.name.en).trim()[0])}</div>`; };
const still = (s) => (s.photo?.url && existsSync(join('public', s.photo.url)) ? `${PUB}${s.photo.url}` : null);
const site = (l, style) => `<div class="site" style="${style}">${logo}<span>${l === 'ar' ? 'دليل شارك تانك مصر' : 'shark-tank-egypt.directory'}</span></div>`;
const doc = (l, body, css) => `<!doctype html><html lang="${l}" dir="${l === 'ar' ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><style>${fonts}${css}</style></head><body>${body}</body></html>`;

// Small reusable drawing helpers
const star = (x, y, r, fill, rot = 0) => { let p = ''; for (let i = 0; i < 10; i++) { const a = (Math.PI / 5) * i - Math.PI / 2, rr = i % 2 ? r * .45 : r; p += `${i ? 'L' : 'M'}${(x + rr * Math.cos(a)).toFixed(1)} ${(y + rr * Math.sin(a)).toFixed(1)}`; } return `<path d="${p}Z" fill="${fill}" stroke-linejoin="round" transform="rotate(${rot} ${x} ${y})"/>`; };
const burst = (x, y, r, n, fill) => { let p = ''; for (let i = 0; i < n * 2; i++) { const a = (Math.PI / n) * i, rr = i % 2 ? r * .82 : r; p += `${i ? 'L' : 'M'}${(x + rr * Math.cos(a)).toFixed(1)} ${(y + rr * Math.sin(a)).toFixed(1)}`; } return `<path d="${p}Z" fill="${fill}"/>`; };
const cloud = (x, y, s, fill) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${fill}"><circle cx="0" cy="0" r="30"/><circle cx="34" cy="-14" r="38"/><circle cx="72" cy="0" r="30"/><rect x="0" y="0" width="72" height="30"/></g>`;
const sparkle = (x, y, r, fill) => `<path d="M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z" fill="${fill}"/>`;
let FLIP = false;
const block = (x, y, s, fill, side, ch, rot, font = 'Baloo') => `<g transform="rotate(${rot} ${x + s / 2} ${y + s / 2})">
  <path d="M${x} ${y}l${s * .2} ${-s * .2}h${s}l${-s * .2} ${s * .2}z" fill="${side}" opacity=".8"/><path d="M${x + s} ${y}l${s * .2} ${-s * .2}v${s}l${-s * .2} ${s * .2}z" fill="${side}"/>
  <rect x="${x}" y="${y}" width="${s}" height="${s}" rx="${s * .12}" fill="${fill}"/>
  <text ${FLIP ? `transform="translate(${2 * (x + s / 2)} 0) scale(-1 1)"` : ''} x="${x + s / 2}" y="${y + s * .74}" text-anchor="middle" font-family="${font}" font-weight="800" font-size="${s * .66}" fill="#fff">${ch}</text></g>`;

// ---------------- 1. Lolo Kids: kids' learning app, brand sky blue + yellow + purple ----------------
const LOLO = { sky: '#5EC8F0', sky2: '#8ADBF7', yellow: '#FFC93C', purple: '#6B3FA0', red: '#E53935', pink: '#F7A1C4', green: '#6CC24A', green2: '#4FA83A' };
const loloArt = (rtl) => { const c = LOLO; FLIP = rtl; return `<svg class="scene" viewBox="0 0 1200 630" ${rtl ? 'style="transform:scaleX(-1)"' : ''}>
  <rect width="1200" height="630" fill="${c.sky}"/>
  <circle cx="1080" cy="40" r="180" fill="${c.sky2}"/><circle cx="1080" cy="40" r="110" fill="${c.yellow}" opacity=".95"/>
  ${cloud(560, 80, 1.1, '#fff')}${cloud(1010, 250, .8, '#ffffffcc')}${cloud(80, 560, 1.3, '#ffffff55')}
  <path d="M520 630C600 520 760 500 880 540S1100 520 1200 470V630Z" fill="${c.green}"/>
  <path d="M640 630C720 570 860 560 960 590S1120 590 1200 560V630Z" fill="${c.green2}"/>
  <!-- tablet with play button -->
  <g transform="rotate(-8 900 300)">
    <rect x="720" y="150" width="380" height="270" rx="34" fill="${c.purple}"/>
    <rect x="744" y="174" width="332" height="222" rx="16" fill="#fff"/>
    <rect x="744" y="174" width="332" height="222" rx="16" fill="${c.pink}" opacity=".35"/>
    <circle cx="910" cy="285" r="62" fill="${c.yellow}"/><path d="M890 252L948 285L890 318Z" fill="${c.purple}" ${rtl ? 'transform="translate(1830 0) scale(-1 1)"' : ''}/>
    ${star(790, 215, 16, c.red, 10)}${star(1040, 360, 13, c.green, -12)}${sparkle(1035, 214, 14, c.purple)}
    <circle cx="1088" cy="285" r="6" fill="#fff" opacity=".6"/>
  </g>
  <!-- toy blocks -->
  ${block(640, 455, 92, c.red, '#B71C1C', 'A', -6)}${block(752, 470, 80, c.yellow, '#E0A800', 'ب', 5)}${block(690, 372, 74, c.green, c.green2, rtl ? '٣' : '3', 8)}
  <!-- balloons -->
  <path d="M1130 175Q1115 300 1150 430" stroke="#fff" stroke-width="2" fill="none"/><ellipse cx="1130" cy="140" rx="36" ry="44" fill="${c.red}"/><path d="M1124 182l6 10l6-10z" fill="${c.red}"/>
  <path d="M1170 215Q1160 320 1150 430" stroke="#fff" stroke-width="2" fill="none"/><ellipse cx="1172" cy="182" rx="30" ry="37" fill="${c.pink}"/>
  <ellipse cx="1120" cy="126" rx="9" ry="14" fill="#fff" opacity=".5"/>
  <!-- paper plane with dashed trail -->
  <path d="M600 210Q640 140 700 150" stroke="#fff" stroke-width="4" stroke-dasharray="4 12" stroke-linecap="round" fill="none"/>
  <path d="M700 132L770 150L712 178L708 160Z" fill="#fff"/><path d="M708 160L712 178L722 166Z" fill="#d6f2fc"/>
  <!-- crayon -->
  <g transform="rotate(-30 1010 520)"><rect x="940" y="505" width="120" height="30" rx="6" fill="${c.purple}"/><rect x="960" y="505" width="14" height="30" fill="#fff" opacity=".4"/><path d="M1060 505L1092 520L1060 535Z" fill="#F3D9B1"/><path d="M1080 514L1092 520L1080 526Z" fill="${c.purple}"/></g>
  ${star(560, 360, 14, c.yellow, 15)}${star(1150, 560, 20, c.yellow, -10)}${sparkle(480, 60, 16, '#fff')}${sparkle(1000, 120, 12, '#fff')}
  <circle cx="610" cy="420" r="7" fill="${c.pink}"/><circle cx="590" cy="300" r="5" fill="#fff"/><circle cx="1110" cy="470" r="6" fill="${c.red}"/>
</svg>`; };
const lolo = (l) => {
  const s = S['lolo-kids'], d = s.deal, ar = l === 'ar', c = LOLO;
  return doc(l, `${loloArt(ar)}
${still(s) ? `<div class="photo" style="left:${ar ? 124 : 744}px;top:174px;width:332px;height:222px;border-radius:16px;transform-origin:${ar ? 176 : 156}px 126px;transform:rotate(${ar ? 8 : -8}deg)"><img src="${still(s)}"><svg viewBox="0 0 332 222" style="position:absolute;inset:0"><circle cx="166" cy="111" r="44" fill="${c.yellow}" opacity=".95"/><path d="${ar ? 'M152 87L194 111L152 135Z' : 'M152 87L194 111L152 135Z'}" fill="${c.purple}"/></svg></div>` : ''}
<div class="tx">
  <div class="top">${badge(s, l, c.purple)}<p class="eb">${ep(s, l)}</p></div>
  <h1>${esc(ar ? 'لولو' : s.name.en)}</h1>
  <p class="sub">${ar ? 'كرتون وقصص وألعاب عربية للأطفال من ٣ إلى ٩ سنوات' : 'Arabic cartoons, stories and games for kids aged 3 to 9'}</p>
  <div class="deal">
    <div class="ask"><span>${ar ? 'طلب' : 'Asked'}</span><b>${money(s.ask.amountEGP, l)}</b><i>${ar ? 'مقابل' : 'for'} ${pct(s.ask.equityPct, l)}</i></div>
    <div class="got"><span>${ar ? 'الصفقة!' : 'Deal!'}</span><b>${money(d.amountEGP, l)}</b><i>${ar ? 'مقابل' : 'for'} ${pct(d.equityPct, l)}</i></div>
  </div>
  <p class="with">${ar ? 'مع' : 'with'} ${esc(list(d.sharks.map((x) => sharkName(x, l)), l))}</p>
</div>${site(l, `inset-inline-start:60px;background:#fff;color:${c.purple}`)}`, `
.tx{position:absolute;top:50px;inset-inline-start:60px;width:560px;color:#fff}
.eb{display:inline-block;background:#fff;color:${c.purple};font:600 20px Baloo,sans-serif;padding:4px 16px 0;border-radius:99px}
h1{font:800 100px/1 Baloo,sans-serif;margin-top:14px;color:${c.yellow};text-shadow:0 7px 0 ${c.purple},4px 7px 0 ${c.purple},-4px 7px 0 ${c.purple};-webkit-text-stroke:4px ${c.purple};paint-order:stroke fill}
[dir=rtl] h1{font-size:112px;line-height:1.1}
.sub{font:600 26px/1.3 Baloo,sans-serif;margin-top:16px;text-shadow:0 2px 0 rgb(0 0 0 / .12);max-width:480px}
.deal{display:flex;gap:14px;margin-top:24px;align-items:stretch}
.deal>div{border-radius:22px;padding:10px 20px 8px;text-align:center}
.deal span{display:block;font:600 17px Baloo,sans-serif;text-transform:uppercase;letter-spacing:1px}
.deal b{display:block;font:800 40px/1.05 Baloo,sans-serif}.deal i{font:600 20px Baloo,sans-serif;font-style:normal}
.ask{background:#fff;color:${c.purple};transform:rotate(-3deg)}
.got{background:${c.red};color:#fff;transform:rotate(3deg);box-shadow:0 6px 0 #B71C1C}.got b{color:${c.yellow}}
.with{font:600 20px Baloo,sans-serif;margin-top:16px}
`);
};

// ---------------- 2. Monster's Table: baby & toddler meals, brand red + cream + blue ----------------
const MT = { red: '#DA3E3F', cream: '#FFF4E4', blue: '#0276C3', pink: '#D8596C', soft: '#FFC6C9', orange: '#F7941D', green: '#5DBB46', green2: '#3E9A2E' };
const monsters = () => { const c = MT, s = S['monsters-table'], d = s.deal;
  const pea = (x, y, r = 13) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c.green}"/><circle cx="${x - r * .3}" cy="${y - r * .3}" r="${r * .3}" fill="#fff" opacity=".45"/>`;
  return doc('en', `<svg class="scene" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${c.cream}"/>
  ${Array.from({ length: 9 }, (_, i) => Array.from({ length: 6 }, (_, j) => `<circle cx="${620 + i * 70 + (j % 2) * 35}" cy="${30 + j * 70}" r="7" fill="${c.soft}"/>`).join('')).join('')}
  <rect width="1200" height="18" fill="${c.red}"/>
  <path d="M0 18h1200v10Q1150 46 1100 28T1000 28T900 28T800 28T700 28T600 28T500 28T400 28T300 28T200 28T100 28T0 28Z" fill="${c.red}"/>
  <!-- the monster peeking from behind the bowl -->
  <g><path d="M790 330Q780 170 900 160Q1030 150 1030 330Z" fill="${c.pink}"/>
    <path d="M830 190L812 140L860 172Z" fill="${c.pink}"/><path d="M990 182L1018 138L1000 196Z" fill="${c.pink}"/>
    <circle cx="865" cy="245" r="30" fill="#fff"/><circle cx="872" cy="250" r="14" fill="#2b1d2e"/><circle cx="877" cy="244" r="5" fill="#fff"/>
    <circle cx="955" cy="238" r="38" fill="#fff"/><circle cx="962" cy="245" r="18" fill="#2b1d2e"/><circle cx="968" cy="237" r="6" fill="#fff"/>
    <ellipse cx="830" cy="295" rx="16" ry="9" fill="${c.soft}"/><ellipse cx="1000" cy="292" rx="16" ry="9" fill="${c.soft}"/>
    <path d="M790 330Q760 300 740 320" stroke="${c.pink}" stroke-width="24" stroke-linecap="round" fill="none"/>
    <circle cx="738" cy="318" r="20" fill="${c.pink}"/></g>
  <!-- bowl of food -->
  <path d="M700 330h420Q1110 520 910 540Q710 520 700 330Z" fill="${c.blue}"/>
  <ellipse cx="910" cy="330" rx="210" ry="30" fill="#015A96"/>
  <path d="M730 380Q910 410 1090 380" stroke="#fff" stroke-width="10" stroke-dasharray="2 26" stroke-linecap="round" fill="none" opacity=".7"/>
  <ellipse cx="910" cy="548" rx="120" ry="14" fill="#015A96"/>
  ${pea(780, 318)}${pea(805, 305)}${pea(1040, 312)}${pea(1060, 322, 11)}
  <g transform="rotate(-20 1050 300)"><path d="M1020 300L1090 288L1086 314Z" fill="${c.orange}"/><path d="M1088 290l18-14M1090 300l22-2M1088 310l18 12" stroke="${c.green}" stroke-width="6" stroke-linecap="round"/></g>
  <g transform="rotate(25 760 300)"><path d="M730 300L800 288L796 314Z" fill="${c.orange}"/></g>
  <!-- spoon -->
  <g transform="rotate(35 1120 250)"><rect x="1105" y="150" width="20" height="170" rx="10" fill="${c.red}"/><ellipse cx="1115" cy="125" rx="34" ry="44" fill="${c.red}"/><ellipse cx="1108" cy="115" rx="10" ry="16" fill="#fff" opacity=".35"/></g>
  <!-- steam -->
  <path d="M860 150q-20-30 0-60t0-60M920 140q-20-30 0-60t0-60M980 150q-20-30 0-60" stroke="${c.soft}" stroke-width="10" stroke-linecap="round" fill="none" opacity=".9" transform="translate(0 -20)"/>
  <!-- broccoli + loose peas -->
  <g transform="translate(640 500)"><rect x="-8" y="0" width="16" height="50" rx="6" fill="${c.green2}"/><circle cx="-20" cy="-6" r="22" fill="${c.green}"/><circle cx="18" cy="-8" r="24" fill="${c.green}"/><circle cx="0" cy="-26" r="24" fill="${c.green}"/></g>
  ${pea(1150, 560)}${pea(1120, 590, 10)}${pea(600, 590, 11)}
  ${star(1150, 420, 16, c.orange, 10)}${star(660, 120, 14, c.blue, -10)}${sparkle(1060, 110, 14, c.red)}
</svg>
<div class="tx">
  <div class="top">${badge(s, 'en', c.red)}<p class="eb">${ep(s, 'en')} · Food</p></div>
  <h1>${esc(s.name.en)}</h1>
  <p class="sub">Frozen meals for babies and toddlers, by ${esc(list(s.founders, 'en'))}</p>
  <div class="menu">
    <div><span>They asked</span><b>${money(s.ask.amountEGP, 'en')} <i>for ${pct(s.ask.equityPct, 'en')}</i></b></div>
    <div class="got"><span>They got</span><b>${money(d.amountEGP, 'en')} <i>for ${pct(d.equityPct, 'en')}</i></b></div>
    <p>Deal with ${esc(list(d.sharks.map((x) => sharkName(x, 'en')), 'en'))}</p>
  </div>
</div>${site('en', `left:60px;background:${c.red};color:#fff`)}`, `
.tx{position:absolute;top:56px;left:60px;width:600px;color:#3a2326}
.eb{display:inline-block;background:${c.blue};color:#fff;font:600 19px Baloo,sans-serif;padding:4px 16px 0;border-radius:99px}
h1{font:400 76px/1 Lilita,sans-serif;color:${c.red};margin-top:14px;letter-spacing:.5px;white-space:nowrap}
.sub{font:600 25px/1.3 Baloo,sans-serif;margin-top:12px;color:#5b4346}
.menu{margin-top:22px;background:#fff;border:4px dashed ${c.soft};border-radius:24px;padding:14px 22px;width:470px}
.menu div{display:flex;justify-content:space-between;align-items:baseline;padding:4px 0}
.menu span{font:600 20px Baloo,sans-serif;color:#7a6266}.menu b{font:400 34px Lilita,sans-serif;color:#3a2326}.menu i{font:600 20px Baloo,sans-serif;font-style:normal;color:#7a6266}
.menu .got b{color:${c.blue}}
.menu p{font:600 18px Baloo,sans-serif;color:${c.red};border-top:2px solid ${c.cream};margin-top:6px;padding-top:8px}
`);
};

// ---------------- 3. Masroofi: kids' prepaid card + money app, brand mint green ----------------
const MS = { mint: '#85DE9A', mint2: '#B5EEC2', green: '#2E9E5B', deep: '#0F3D2E', coin: '#FFC93C', coin2: '#E8A90C', pig: '#FF9EB5', pig2: '#F07A98' };
const masroofi = () => { const c = MS, s = S.masroufi, up = s.updates[0];
  const coin = (x, y, r, rot = 0) => `<g transform="rotate(${rot} ${x} ${y})"><ellipse cx="${x}" cy="${y + r * .12}" rx="${r}" ry="${r}" fill="${c.coin2}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c.coin}"/><circle cx="${x}" cy="${y}" r="${r * .7}" fill="none" stroke="${c.coin2}" stroke-width="${r * .1}"/><text x="${x}" y="${y + r * .32}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${r * .9}" fill="${c.coin2}">£</text></g>`;
  return doc('en', `<svg class="scene" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${c.mint}"/>
  <circle cx="930" cy="330" r="290" fill="${c.mint2}"/>
  <circle cx="930" cy="330" r="200" fill="#d4f6dc"/>
  <!-- generic prepaid card -->
  <g transform="rotate(-12 1000 210)"><rect x="880" y="120" width="260" height="164" rx="18" fill="${c.green}"/>
    <path d="M880 230Q1000 180 1140 250V266a18 18 0 0 1-18 18H898a18 18 0 0 1-18-18Z" fill="${c.deep}" opacity=".35"/>
    <rect x="904" y="160" width="46" height="36" rx="7" fill="${c.coin}"/><path d="M904 178h46M927 160v36" stroke="${c.coin2}" stroke-width="2"/>
    ${[0, 1, 2, 3].map((i) => `<rect x="${904 + i * 54}" y="226" width="42" height="10" rx="5" fill="#fff" opacity=".7"/>`).join('')}
    ${star(1100, 156, 16, '#fff', 0)}</g>
  <!-- piggy bank -->
  <g><ellipse cx="880" cy="420" rx="170" ry="130" fill="${c.pig}"/>
    <ellipse cx="840" cy="370" rx="70" ry="40" fill="#fff" opacity=".25"/>
    <rect x="760" y="510" width="44" height="60" rx="16" fill="${c.pig2}"/><rect x="940" y="510" width="44" height="60" rx="16" fill="${c.pig2}"/>
    <path d="M820 300L800 240L870 290Z" fill="${c.pig2}"/>
    <ellipse cx="1040" cy="430" rx="40" ry="34" fill="${c.pig2}"/><circle cx="1030" cy="425" r="7" fill="#8a3550"/><circle cx="1052" cy="425" r="7" fill="#8a3550"/>
    <circle cx="975" cy="370" r="11" fill="${c.deep}"/><circle cx="979" cy="366" r="4" fill="#fff"/>
    <path d="M712 420q-40-10-36 26q4 26 30 10" stroke="${c.pig2}" stroke-width="10" fill="none" stroke-linecap="round"/>
    <rect x="840" y="292" width="80" height="14" rx="7" fill="#8a3550"/></g>
  ${coin(880, 230, 34, 10)}${coin(800, 130, 26, -12)}${coin(1110, 360, 30, 8)}${coin(1140, 520, 24, -6)}${coin(680, 560, 28, 12)}
  <path d="M880 186v-26M860 192l-12-18M900 192l12-18" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
  ${sparkle(700, 120, 18, '#fff')}${sparkle(1150, 260, 14, '#fff')}${sparkle(640, 380, 12, c.deep)}${star(720, 300, 14, c.coin, 12)}
</svg>
${still(s) ? `<div class="polaroid" style="left:650px;top:330px;width:250px;height:190px;transform:rotate(-7deg)"><img src="${still(s)}"><span>In the tank, Season 1</span></div>` : ''}
<div class="tx">
  <div class="top">${badge(s, 'en', c.green)}<p class="eb">${ep(s, 'en')} · Fintech</p></div>
  <h1>${esc(s.name.en)}</h1>
  <p class="sub">A prepaid card and money app that lets kids spend and save while parents stay in control</p>
  <div class="row">
    <div class="pill"><span>Asked</span><b>${money(s.ask.amountEGP, 'en')} for ${pct(s.ask.equityPct, 'en')}</b></div>
    <div class="pill no"><span>In the tank</span><b>No deal</b></div>
  </div>
  <div class="after"><span>After the show</span><b>Raised a $1.5M round</b> <i>Wamda, July 2023</i></div>
</div>${site('en', `left:60px;background:${c.deep};color:#fff`)}`, `
.tx{position:absolute;top:58px;left:60px;width:560px;color:${c.deep}}
.eb{display:inline-block;background:${c.deep};color:${c.mint};font:600 19px Fredoka,sans-serif;padding:5px 16px;border-radius:99px}
h1{font:700 86px/1 Fredoka,sans-serif;margin-top:12px;letter-spacing:-2px}
.sub{font:500 24px/1.35 Fredoka,sans-serif;margin-top:12px;max-width:520px}
.row{display:flex;gap:12px;margin-top:22px}
.pill{background:#fff;border-radius:20px;padding:10px 20px}.pill.no{background:${c.deep};color:#fff}
.pill span{display:block;font:500 16px Fredoka,sans-serif;opacity:.7}.pill b{font:700 30px Fredoka,sans-serif}
.after{margin-top:14px;background:${c.coin};border-radius:20px;padding:10px 20px;display:inline-block;transform:rotate(-1.5deg)}
.after span{display:block;font:500 16px Fredoka,sans-serif}.after b{font:700 28px Fredoka,sans-serif}.after i{font:500 18px Fredoka,sans-serif;font-style:normal;opacity:.75}
`);
};

// ---------------- 4. Simplex: CNC machine maker, brand blue + charcoal ----------------
const SX = { blue: '#0199E5', deep: '#01558A', night: '#023A5E', char: '#393939', spark: '#FFB020', hot: '#FF6A00' };
const simplex = () => { const c = SX, s = S.simplex, d = s.deal;
  const va = s.ask.amountEGP / (s.ask.equityPct / 100), vd = d.amountEGP / (d.equityPct / 100);
  const gear = (cx, cy, r, teeth, fill) => { let p = ''; for (let i = 0; i < teeth * 4; i++) { const a = (2 * Math.PI / (teeth * 4)) * i, rr = (i % 4 < 2) ? r : r * .84; p += `${i ? 'L' : 'M'}${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)}`; } return `<path d="${p}Z" fill="${fill}"/><circle cx="${cx}" cy="${cy}" r="${r * .35}" fill="${c.night}"/>`; };
  return doc('en', `<svg class="scene" viewBox="0 0 1200 630">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c.blue}"/><stop offset="1" stop-color="${c.night}"/></linearGradient>
  <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#fff" stroke-opacity=".09"/></pattern>
  <radialGradient id="glow"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="${c.spark}"/><stop offset="1" stop-color="${c.hot}" stop-opacity="0"/></radialGradient></defs>
  <rect width="1200" height="630" fill="url(#g)"/><rect width="1200" height="630" fill="url(#grid)"/>
  ${gear(1060, 120, 150, 12, '#ffffff14')}${gear(700, 560, 90, 9, '#ffffff10')}
  <!-- gantry -->
  <rect x="660" y="80" width="500" height="34" rx="6" fill="${c.char}"/><rect x="660" y="80" width="500" height="8" fill="#555"/>
  <rect x="680" y="114" width="24" height="380" fill="${c.char}"/><rect x="1116" y="114" width="24" height="380" fill="${c.char}"/>
  <!-- laser head -->
  <rect x="860" y="100" width="110" height="60" rx="8" fill="#e9eef2"/><rect x="860" y="100" width="110" height="14" fill="${c.blue}"/>
  <rect x="890" y="160" width="50" height="90" fill="#cfd8de"/><path d="M890 250h50l-14 34h-22Z" fill="#9aa8b2"/>
  <rect x="932" y="120" width="22" height="22" rx="4" fill="${c.char}"/><circle cx="943" cy="131" r="5" fill="#3fe07a"/>
  <!-- beam + sparks -->
  <path d="M915 284V452" stroke="#fff" stroke-width="4"/><path d="M915 284V452" stroke="${c.spark}" stroke-width="12" opacity=".35"/>
  <circle cx="915" cy="452" r="70" fill="url(#glow)"/>
  ${Array.from({ length: 16 }, (_, i) => { const a = Math.PI + (Math.PI / 15) * i, l = 40 + (i * 37 % 60); return `<path d="M${915 + 14 * Math.cos(a)} ${452 + 8 * Math.sin(a)}L${(915 + l * Math.cos(a)).toFixed(1)} ${(452 + l * .7 * Math.sin(a)).toFixed(1)}" stroke="${i % 2 ? c.spark : '#fff'}" stroke-width="3" stroke-linecap="round"/>`; }).join('')}
  <!-- metal sheet in perspective with glowing cut path -->
  <path d="M640 440L1180 440L1200 560L620 560Z" fill="#b8c4cc"/><path d="M640 440L1180 440L1182 452L638 452Z" fill="#dfe6ea"/>
  <path d="M620 560h580v16H620z" fill="#7f8f99"/>
  ${(() => { let p = ''; const cx = 915, cy = 0, r = 150; for (let i = 0; i <= 48; i++) { const a = (2 * Math.PI / 48) * i, rr = (i % 4 < 2) ? r : r * .82; p += `${i ? 'L' : 'M'}${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)}`; }
    return `<g transform="translate(0 500) scale(1 .3)"><path d="${p}Z" stroke="${c.char}" stroke-opacity=".45" stroke-width="7" stroke-dasharray="10 12" fill="none"/>
    <path d="${p}" stroke="${c.hot}" stroke-width="12" fill="none" stroke-linejoin="round" stroke-dasharray="560 2000" stroke-dashoffset="-${Math.round(r * 2.2)}"/></g>`; })()}
  <!-- blueprint dimension line -->
  <path d="M640 600H1180M640 590v20M1180 590v20" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>
  <text x="910" y="596" text-anchor="middle" font-family="Grotesk" font-size="15" fill="#fff" fill-opacity=".7">4,500+ CUSTOMERS · 30+ COUNTRIES</text>
</svg>
<div class="tx">
  <div class="top">${badge(s, 'en', c.blue)}<p class="eb">${ep(s, 'en').toUpperCase()}<br>MANUFACTURING</p></div>
  <h1>${esc(s.name.en)}</h1>
  <p class="sub">Egyptian-made CNC routers, plasma cutters, fibre lasers and milling machines</p>
  <table>
    <tr><th>ASKED</th><td>${money(s.ask.amountEGP, 'en')} for ${pct(s.ask.equityPct, 'en')}</td><td class="v">valued at ${money(va, 'en')}</td></tr>
    <tr class="d"><th>DEAL</th><td>${money(d.amountEGP, 'en')} for ${pct(d.equityPct, 'en')}</td><td class="v">valued at ${money(vd, 'en')}</td></tr>
  </table>
  <p class="sh">Sharks: ${esc(list(d.sharks.map((x) => sharkName(x, 'en')), 'en'))}</p>
</div>${site('en', `left:60px;background:#fff;color:${c.night}`)}`, `
.tx{position:absolute;top:56px;left:60px;width:560px;color:#fff}
.eb{font:600 17px/1.5 Grotesk,sans-serif;letter-spacing:2px;color:#bfe6fb;white-space:nowrap}
h1{font:700 88px/1 Grotesk,sans-serif;letter-spacing:-4px;margin-top:12px}
.sub{font:400 23px/1.35 Grotesk,sans-serif;margin-top:10px;color:#dff2fd;max-width:500px}
table{margin-top:22px;border-collapse:collapse;width:540px;font-family:Grotesk,sans-serif}
th{font:600 15px Grotesk;letter-spacing:2px;text-align:left;color:#bfe6fb;padding:10px 0;width:80px}
td{font:700 28px Grotesk;padding:10px 0;border-top:1px solid #ffffff33}th{border-top:1px solid #ffffff33}
td.v{font:400 17px Grotesk;color:#bfe6fb;text-align:right}
tr.d td:first-of-type{color:${c.spark}}
.sh{font:400 16px Grotesk,sans-serif;margin-top:10px;color:#dff2fd}
`);
};

const jobs = [['r2-1-lolo-kids', lolo('en')], ['r2-2-monsters-table', monsters()], ['r2-3-masroofi', masroofi()], ['r2-4-simplex', simplex()], ['r2-5-lolo-kids-ar', lolo('ar')]];
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [name, html] of jobs) {
  const f = join(OUT, `${name}.html`); writeFileSync(f, html);
  await tab.goto(`file://${f}`); await tab.evaluate(() => document.fonts.ready);
  await tab.screenshot({ path: join(OUT, `${name}.png`) }); console.log(name);
}
await browser.close();
