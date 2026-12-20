// Shark Challenge share image (1200×630): the game's shark art, its title and the eight rank medals.
// Used by scripts/og.mjs; fonts are served under /__fonts/ (node_modules), images from dist/.

const esc = (s = '') => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
// medals.webp is a 4×4 sheet; the first eight are the career ranks, Rookie to Shark Legend.
const medal = (i, size) => `<i class="med" style="width:${size}px;height:${size}px;background-position:${(i % 4) * 100 / 3}% ${Math.floor(i / 4) * 100 / 3}%"></i>`;

export const gameHtml = (card, lang, siteLabel, logo) => {
  const ar = lang === 'ar';
  const text = ar ? 'Al' : 'Fi', display = ar ? 'Al' : 'BS';
  const copy = ar
    ? { kicker: `${card.count} سؤال عن البرنامج`, title: 'تحدي<br>شارك تانك', sub: '10 أسئلة في كل جولة. <b>تحدٍّ يومي</b> وترتيب للاعبين.', ladder: 'من مبتدئ إلى أسطورة التحدي' }
    : { kicker: `${card.count} questions from the show`, title: 'Shark<br>Challenge', sub: '10 questions a round. A <b>daily challenge</b> and a leaderboard.', ladder: 'From Rookie to Shark Legend' };
  return `<!doctype html><html lang="${lang}" dir="${ar ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><style>
@font-face{font-family:Al;font-weight:100 900;src:url(/__fonts/alexandria/files/alexandria-arabic-wght-normal.woff2) format('woff2');unicode-range:U+0600-06FF,U+FB50-FDFF,U+FE70-FEFF}
@font-face{font-family:Al;font-weight:100 900;src:url(/__fonts/alexandria/files/alexandria-latin-wght-normal.woff2) format('woff2')}
@font-face{font-family:BS;font-weight:100 900;src:url(/__fonts/big-shoulders-display/files/big-shoulders-display-latin-wght-normal.woff2) format('woff2')}
@font-face{font-family:Fi;font-weight:300 900;src:url(/__fonts/figtree/files/figtree-latin-wght-normal.woff2) format('woff2')}
*{margin:0;padding:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;position:relative;color:#f4faff;background:#020f24;font-family:${text},sans-serif}
.sea{position:absolute;inset:0;background:url(/tank.webp) 70% 40%/cover;${ar ? 'transform:scaleX(-1)' : ''}}
.shade{position:absolute;inset:0;background:linear-gradient(${ar ? 270 : 90}deg,#020f24 0%,#020f24ee 30%,#020f2400 66%),linear-gradient(0deg,#020f24 0%,#020f2400 38%)}
.txt{position:absolute;top:44px;inset-inline-start:64px;width:640px}
.kick{display:inline-block;background:#e50112;color:#fff;font:800 22px/1 ${text};padding:10px 16px 11px;border-radius:8px;transform:rotate(${ar ? 2 : -2}deg);box-shadow:4px 4px 0 #000a;${ar ? '' : 'text-transform:uppercase;letter-spacing:1px'}}
h1{font:900 ${ar ? 96 : 132}px/${ar ? 1.22 : .86} ${display};color:#fff200;margin-top:${ar ? 10 : 18}px;text-shadow:0 6px 0 #0a3a6a,0 0 40px #00c8ff55;${ar ? '' : 'text-transform:uppercase;letter-spacing:1px'}}
.sub{font:600 ${ar ? 27 : 28}px/1.45 ${text};color:#d6f3ff;margin-top:${ar ? 6 : 18}px;max-width:540px}
.sub b{color:#5dfff3}
.lad-l{position:absolute;inset-inline-start:64px;bottom:142px;font:700 17px/1 ${text};color:#9fdcff;${ar ? '' : 'text-transform:uppercase;letter-spacing:2px'}}
.ladder{position:absolute;inset-inline-start:64px;bottom:40px;display:flex;align-items:flex-end;gap:6px}
.med{display:block;background:url(/medals.webp) no-repeat;background-size:400% 400%;filter:drop-shadow(0 6px 10px #000a)}
.url svg{width:72px;height:72px}
.url{display:flex;align-items:center;gap:12px;position:absolute;top:28px;${ar ? 'left' : 'right'}:48px;font:700 20px Fi;color:#e6f7ff;text-shadow:0 2px 8px #000c,0 0 2px #000}
</style></head><body>
<div class="sea"></div><div class="shade"></div>
<div class="txt"><span class="kick">${copy.kicker}</span><h1>${copy.title}</h1><p class="sub">${copy.sub}</p></div>
<p class="lad-l">${copy.ladder}</p>
<div class="ladder">${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => medal(i, 46 + i * 8)).join('')}</div>
<p class="url">${logo}<bdi dir="ltr">${esc(siteLabel)}</bdi></p>
</body></html>`;
};
