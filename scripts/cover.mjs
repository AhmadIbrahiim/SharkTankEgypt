// Startup cover poster (1200×630): an illustrated scene in the startup's brand colours, its real logo, the pitch
// photo, and the deal as stated in startups.json. `art: true` renders the text-light cover art used for Google
// (logo and name only), the same scene without the numbers.
// Used by scripts/og.mjs; fonts are served under /__fonts/ (node_modules), images from dist/.

const esc = (s = '') => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// ---------- colour helpers ----------
const rgb = (h) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const hex = (r) => `#${r.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('')}`;
const mix = (a, b, t) => hex(rgb(a).map((v, i) => v + (rgb(b)[i] - v) * t));
const lum = (h) => { const [r, g, b] = rgb(h).map((v) => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
const readable = (bg, ...opts) => opts.find((c) => contrast(bg, c) >= 4.5) ?? (lum(bg) > .4 ? '#111111' : '#ffffff');

// ---------- themes: mood, fonts and background per sector ----------
const THEME = { Food: 'play', Education: 'play', Sports: 'play', Entertainment: 'play', Kids: 'play', Agriculture: 'play',
  Tech: 'tech', Fintech: 'tech', 'Real Estate': 'tech', Environment: 'tech', Other: 'tech', Services: 'tech', Logistics: 'tech', Travel: 'tech',
  Health: 'care', Beauty: 'care', Fashion: 'chic', Home: 'chic', Retail: 'chic', Manufacturing: 'build' };
const FONT = {
  play: { head: 'Baloo', body: 'Baloo', weight: 800, ar: 'Baloo' },
  care: { head: 'Fredoka', body: 'Fredoka', weight: 650, ar: 'Baloo' },
  tech: { head: 'Grotesk', body: 'Grotesk', weight: 700, ar: 'Readex' },
  build: { head: 'Grotesk', body: 'Grotesk', weight: 700, ar: 'Readex' },
  chic: { head: 'Playfair', body: 'Readex', weight: 700, ar: 'Naskh' },
};
const DARK = new Set(['tech', 'build']);

// ---------- props: small two/three-colour drawings in a 100×100 box, per sector ----------
// a = main colour, b = second, c = accent, w = light
const P = {
  bowl: (a, b, c, w) => `<path d="M8 46h84Q88 88 50 90Q12 88 8 46Z" fill="${a}"/><ellipse cx="50" cy="46" rx="42" ry="9" fill="${b}"/><circle cx="36" cy="42" r="7" fill="${c}"/><circle cx="52" cy="40" r="6" fill="${w}"/><circle cx="64" cy="43" r="6" fill="${c}"/><path d="M40 28q-6-8 0-16M56 26q-6-8 0-16" stroke="${b}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  carrot: (a, b, c) => `<path d="M22 82L70 30l12 12-48 52Z" fill="${c}"/><path d="M74 26l8-18 6 16 16-4-14 12" fill="${b}"/>`,
  jar: (a, b, c, w) => `<rect x="24" y="12" width="52" height="14" rx="4" fill="${b}"/><rect x="18" y="24" width="64" height="68" rx="14" fill="${a}"/><rect x="26" y="44" width="48" height="26" rx="6" fill="${w}"/><circle cx="40" cy="57" r="5" fill="${c}"/><circle cx="58" cy="57" r="5" fill="${b}"/>`,
  cup: (a, b, c, w) => `<path d="M18 30h56l-6 60H24Z" fill="${a}"/><path d="M74 42h8a10 10 0 0 1 0 22h-10" stroke="${a}" stroke-width="7" fill="none"/><rect x="18" y="30" width="56" height="10" fill="${b}"/><path d="M36 22q-5-8 0-14M52 22q-5-8 0-14" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  leaf: (a, b) => `<path d="M14 86C10 40 40 12 90 12C90 60 62 92 14 86Z" fill="${a}"/><path d="M14 86L70 32" stroke="${b}" stroke-width="5" stroke-linecap="round"/>`,
  phone: (a, b, c, w) => `<rect x="26" y="6" width="48" height="88" rx="10" fill="${a}"/><rect x="31" y="16" width="38" height="64" rx="4" fill="${w}"/><rect x="36" y="24" width="28" height="8" rx="3" fill="${c}"/><rect x="36" y="38" width="20" height="6" rx="3" fill="${b}"/><rect x="36" y="50" width="28" height="18" rx="4" fill="${b}" opacity=".5"/><circle cx="50" cy="87" r="3" fill="${w}"/>`,
  screen: (a, b, c, w) => `<rect x="6" y="12" width="88" height="60" rx="8" fill="${a}"/><rect x="12" y="18" width="76" height="48" rx="4" fill="${w}"/><path d="M18 58l16-14 12 8 18-20 18 12" stroke="${c}" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/><rect x="38" y="72" width="24" height="12" fill="${a}"/><rect x="26" y="84" width="48" height="6" rx="3" fill="${b}"/>`,
  chip: (a, b, c, w) => `${[22, 40, 58, 76].map((p) => `<rect x="${p - 3}" y="4" width="6" height="16" rx="2" fill="${b}"/><rect x="${p - 3}" y="80" width="6" height="16" rx="2" fill="${b}"/><rect x="4" y="${p - 3}" width="16" height="6" rx="2" fill="${b}"/><rect x="80" y="${p - 3}" width="16" height="6" rx="2" fill="${b}"/>`).join('')}<rect x="16" y="16" width="68" height="68" rx="10" fill="${a}"/><rect x="32" y="32" width="36" height="36" rx="6" fill="${c}"/>`,
  cloud: (a, b, c, w) => `<path d="M24 76a18 18 0 0 1 2-36a24 24 0 0 1 46-6a20 20 0 0 1 4 42Z" fill="${w}"/><path d="M50 46v26M40 62l10 10 10-10" stroke="${a}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  card: (a, b, c, w) => `<rect x="4" y="20" width="92" height="60" rx="9" fill="${a}"/><rect x="4" y="34" width="92" height="10" fill="${b}"/><rect x="14" y="54" width="18" height="14" rx="3" fill="${c}"/><rect x="40" y="60" width="44" height="6" rx="3" fill="${w}" opacity=".8"/>`,
  coin: (a, b, c, w) => `<circle cx="50" cy="54" r="40" fill="${b}"/><circle cx="50" cy="48" r="40" fill="${c}"/><circle cx="50" cy="48" r="28" fill="none" stroke="${b}" stroke-width="5"/><path d="M42 36h16M42 48h16M50 30v36" stroke="${b}" stroke-width="5" stroke-linecap="round"/>`,
  chart: (a, b, c) => `<rect x="10" y="56" width="18" height="34" rx="3" fill="${b}"/><rect x="40" y="36" width="18" height="54" rx="3" fill="${a}"/><rect x="70" y="14" width="18" height="76" rx="3" fill="${c}"/>`,
  heart: (a, b, c, w) => `<path d="M50 88C10 60 6 36 18 22C30 10 46 16 50 28C54 16 70 10 82 22C94 36 90 60 50 88Z" fill="${a}"/><path d="M20 50h18l6-12 8 24 6-12h22" stroke="${w}" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`,
  capsule: (a, b, c, w) => `<g transform="rotate(-40 50 50)"><rect x="10" y="32" width="80" height="36" rx="18" fill="${w}"/><path d="M50 32h22a18 18 0 0 1 0 36H50Z" fill="${a}"/></g>`,
  cross: (a, b, c, w) => `<rect x="8" y="8" width="84" height="84" rx="22" fill="${w}"/><rect x="40" y="20" width="20" height="60" rx="5" fill="${a}"/><rect x="20" y="40" width="60" height="20" rx="5" fill="${a}"/>`,
  drop: (a, b, c, w) => `<path d="M50 6C66 34 80 48 80 64a30 30 0 0 1-60 0C20 48 34 34 50 6Z" fill="${a}"/><ellipse cx="38" cy="60" rx="7" ry="11" fill="${w}" opacity=".6"/>`,
  book: (a, b, c, w) => `<path d="M50 24C36 14 18 14 6 18v62c12-4 30-4 44 6Z" fill="${a}"/><path d="M50 24c14-10 32-10 44-6v62c-12-4-30-4-44 6Z" fill="${b}"/><path d="M50 24v62" stroke="${w}" stroke-width="3"/><path d="M16 34h24M16 46h24M60 34h24M60 46h24" stroke="${w}" stroke-width="3" opacity=".7"/>`,
  pencil: (a, b, c, w) => `<g transform="rotate(-40 50 50)"><rect x="8" y="38" width="62" height="24" rx="3" fill="${a}"/><rect x="8" y="38" width="12" height="24" rx="3" fill="${c}"/><path d="M70 38l22 12-22 12Z" fill="#F3D9B1"/><path d="M85 46l7 4-7 4Z" fill="${b}"/></g>`,
  cap: (a, b, c) => `<path d="M50 18L96 38 50 58 4 38Z" fill="${a}"/><path d="M24 48v20c0 10 52 10 52 0V48L50 60Z" fill="${b}"/><path d="M86 42v26" stroke="${c}" stroke-width="4"/><circle cx="86" cy="72" r="6" fill="${c}"/>`,
  blocks: (a, b, c, w) => `<rect x="6" y="50" width="42" height="42" rx="6" fill="${a}"/><rect x="52" y="50" width="42" height="42" rx="6" fill="${c}"/><rect x="29" y="8" width="42" height="42" rx="6" fill="${b}"/><circle cx="27" cy="71" r="9" fill="${w}"/><rect x="64" y="62" width="18" height="18" fill="${w}"/><path d="M50 18l10 20H40Z" fill="${w}"/>`,
  shirt: (a, b, c, w) => `<path d="M34 10L8 26l12 20 10-6v52h40V40l10 6 12-20-26-16c-2 10-30 10-32 0Z" fill="${a}"/><path d="M40 10c4 8 16 8 20 0" stroke="${b}" stroke-width="4" fill="none"/><rect x="30" y="56" width="40" height="8" fill="${c}"/>`,
  hanger: (a, b) => `<path d="M50 30c0-8 4-12 10-12s10 4 8 10-8 6-18 14L8 76h84L50 42" stroke="${a}" stroke-width="6" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`,
  spool: (a, b, c, w) => `<rect x="20" y="8" width="60" height="12" rx="4" fill="${b}"/><rect x="20" y="80" width="60" height="12" rx="4" fill="${b}"/><rect x="28" y="20" width="44" height="60" fill="${a}"/><path d="M28 30l44 10M28 46l44 10M28 62l44 10" stroke="${w}" stroke-width="3" opacity=".5"/><path d="M72 50q20 10 14 40" stroke="${a}" stroke-width="3" fill="none"/>`,
  scissors: (a, b, c, w) => `<circle cx="24" cy="74" r="14" fill="none" stroke="${a}" stroke-width="8"/><circle cx="76" cy="74" r="14" fill="none" stroke="${a}" stroke-width="8"/><path d="M32 62L70 8M68 62L30 8" stroke="${b}" stroke-width="8" stroke-linecap="round"/>`,
  gear: (a, b, c, w) => `${[0, 45, 90, 135].map((r) => `<rect x="42" y="4" width="16" height="92" rx="3" fill="${a}" transform="rotate(${r} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="32" fill="${a}"/><circle cx="50" cy="50" r="13" fill="${w}"/>`,
  wrench: (a) => `<g transform="rotate(-45 50 50)"><rect x="42" y="30" width="16" height="66" rx="6" fill="${a}"/><path d="M28 8a24 24 0 0 0 44 0v18a22 22 0 0 1-44 0Z" fill="${a}"/></g>`,
  factory: (a, b, c, w) => `<path d="M6 92V48l22 14V48l22 14V48l22 14V20h16v72Z" fill="${a}"/><rect x="18" y="72" width="12" height="12" fill="${c}"/><rect x="42" y="72" width="12" height="12" fill="${c}"/><rect x="66" y="72" width="12" height="12" fill="${c}"/><circle cx="80" cy="12" r="6" fill="${w}" opacity=".7"/>`,
  cube: (a, b, c) => `<path d="M50 6l40 22v44L50 94 10 72V28Z" fill="${a}"/><path d="M50 6l40 22-40 22-40-22Z" fill="${c}"/><path d="M50 50v44L10 72V28Z" fill="${b}"/>`,
  ball: (a, b, c, w) => `<circle cx="50" cy="50" r="42" fill="${w}"/><path d="M50 30l18 13-7 21H39l-7-21Z" fill="${a}"/><path d="M50 8v22M90 40l-22 3M76 84l-15-20M24 84l15-20M10 40l22 3" stroke="${a}" stroke-width="4"/><circle cx="50" cy="50" r="42" fill="none" stroke="${a}" stroke-width="4"/>`,
  trophy: (a, b, c) => `<path d="M26 8h48v26a24 24 0 0 1-48 0Z" fill="${c}"/><path d="M26 16H10q0 26 20 26M74 16h16q0 26-20 26" stroke="${c}" stroke-width="6" fill="none"/><rect x="44" y="56" width="12" height="18" fill="${c}"/><rect x="28" y="74" width="44" height="18" rx="4" fill="${a}"/>`,
  dumbbell: (a, b) => `<rect x="24" y="44" width="52" height="12" rx="4" fill="${b}"/><rect x="8" y="26" width="18" height="48" rx="6" fill="${a}"/><rect x="74" y="26" width="18" height="48" rx="6" fill="${a}"/>`,
  medal: (a, b, c, w) => `<path d="M28 4l14 36h16L72 4H56L50 22 44 4Z" fill="${a}"/><circle cx="50" cy="64" r="30" fill="${c}"/><path d="M50 46l6 12 13 2-9 9 2 13-12-6-12 6 2-13-9-9 13-2Z" fill="${w}"/>`,
  mic: (a, b, c, w) => `<rect x="34" y="6" width="32" height="52" rx="16" fill="${a}"/><path d="M22 42a28 28 0 0 0 56 0" stroke="${b}" stroke-width="6" fill="none"/><rect x="46" y="70" width="8" height="16" fill="${b}"/><rect x="30" y="86" width="40" height="8" rx="4" fill="${b}"/><path d="M40 22h20M40 32h20" stroke="${w}" stroke-width="3" opacity=".6"/>`,
  clapper: (a, b, c, w) => `<rect x="8" y="40" width="84" height="52" rx="6" fill="${a}"/><g transform="rotate(-14 8 40)"><rect x="8" y="22" width="84" height="18" fill="${w}"/>${[0, 1, 2, 3].map((i) => `<path d="M${14 + i * 21} 22h10l-8 18h-10Z" fill="${a}"/>`).join('')}</g>`,
  note: (a, b) => `<path d="M38 72V16l50-10v56" stroke="${a}" stroke-width="8" fill="none"/><ellipse cx="26" cy="74" rx="16" ry="12" fill="${a}"/><ellipse cx="76" cy="64" rx="16" ry="12" fill="${a}"/>`,
  ticket: (a, b, c, w) => `<path d="M6 26h88v16a8 8 0 0 0 0 16v16H6V58a8 8 0 0 0 0-16Z" fill="${c}"/><path d="M66 28v44" stroke="${w}" stroke-width="3" stroke-dasharray="5 5"/><circle cx="34" cy="50" r="10" fill="${a}"/>`,
  house: (a, b, c, w) => `<path d="M50 8L94 46H82v46H18V46H6Z" fill="${a}"/><rect x="40" y="60" width="20" height="32" rx="3" fill="${c}"/><rect x="26" y="50" width="14" height="14" fill="${w}"/><rect x="62" y="50" width="14" height="14" fill="${w}"/>`,
  key: (a, b, c) => `<circle cx="30" cy="50" r="22" fill="none" stroke="${c}" stroke-width="10"/><path d="M52 50h42M80 50v14M68 50v10" stroke="${c}" stroke-width="10"/>`,
  building: (a, b, c, w) => `<rect x="14" y="10" width="44" height="84" fill="${a}"/><rect x="58" y="38" width="30" height="56" fill="${b}"/>${[0, 1, 2, 3, 4].map((r) => `<rect x="22" y="${18 + r * 14}" width="10" height="8" fill="${w}"/><rect x="40" y="${18 + r * 14}" width="10" height="8" fill="${w}"/>`).join('')}`,
  pin: (a, b, c, w) => `<path d="M50 94C24 62 14 48 14 36a36 36 0 0 1 72 0c0 12-10 26-36 58Z" fill="${a}"/><circle cx="50" cy="36" r="14" fill="${w}"/>`,
  sun: (a, b, c) => `${[0, 45, 90, 135, 180, 225, 270, 315].map((r) => `<rect x="46" y="2" width="8" height="18" rx="4" fill="${c}" transform="rotate(${r} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="26" fill="${c}"/>`,
  panel: (a, b, c, w) => `<path d="M14 20h72l10 50H4Z" fill="${a}"/><path d="M38 20l-4 50M62 20l4 50M9 45h82" stroke="${w}" stroke-width="3" opacity=".7"/><rect x="46" y="70" width="8" height="18" fill="${b}"/><rect x="30" y="88" width="40" height="6" rx="3" fill="${b}"/>`,
  bolt: (a, b, c) => `<path d="M58 4L18 56h28L38 96l44-56H54Z" fill="${c}"/>`,
  bottle: (a, b, c, w) => `<rect x="38" y="4" width="24" height="16" rx="3" fill="${b}"/><rect x="42" y="20" width="16" height="10" fill="${b}"/><rect x="24" y="30" width="52" height="64" rx="14" fill="${a}"/><rect x="32" y="50" width="36" height="24" rx="5" fill="${w}"/><circle cx="50" cy="62" r="5" fill="${c}"/>`,
  lipstick: (a, b, c) => `<rect x="30" y="54" width="40" height="40" rx="5" fill="${b}"/><rect x="36" y="34" width="28" height="22" fill="${c}"/><path d="M38 34V14l24-10v30Z" fill="${a}"/>`,
  flower: (a, b, c, w) => `${[0, 72, 144, 216, 288].map((r) => `<ellipse cx="50" cy="26" rx="14" ry="22" fill="${a}" transform="rotate(${r} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="13" fill="${c}"/>`,
  lamp: (a, b, c, w) => `<path d="M30 8h40l14 34H16Z" fill="${a}"/><rect x="47" y="42" width="6" height="40" fill="${b}"/><rect x="28" y="82" width="44" height="10" rx="5" fill="${b}"/><ellipse cx="50" cy="46" rx="18" ry="5" fill="${c}" opacity=".7"/>`,
  sofa: (a, b, c, w) => `<rect x="16" y="28" width="68" height="34" rx="10" fill="${a}"/><rect x="4" y="44" width="20" height="36" rx="8" fill="${b}"/><rect x="76" y="44" width="20" height="36" rx="8" fill="${b}"/><rect x="18" y="58" width="64" height="22" rx="6" fill="${a}"/><rect x="12" y="80" width="6" height="10" fill="${b}"/><rect x="82" y="80" width="6" height="10" fill="${b}"/>`,
  plant: (a, b, c) => `<path d="M30 62h40l-6 32H36Z" fill="${c}"/><path d="M50 62C48 40 30 30 14 30c0 18 16 30 36 32ZM50 62c2-26 20-40 38-40 0 22-18 38-38 40Z" fill="${a}"/>`,
  frame: (a, b, c, w) => `<rect x="10" y="10" width="80" height="80" rx="4" fill="${b}"/><rect x="20" y="20" width="60" height="60" fill="${w}"/><path d="M20 80l20-26 14 16 10-12 16 22Z" fill="${a}"/><circle cx="66" cy="36" r="7" fill="${c}"/>`,
  case: (a, b, c, w) => `<rect x="36" y="12" width="28" height="16" rx="4" fill="none" stroke="${b}" stroke-width="6"/><rect x="6" y="26" width="88" height="62" rx="10" fill="${a}"/><rect x="6" y="48" width="88" height="8" fill="${b}"/><rect x="42" y="44" width="16" height="16" rx="3" fill="${c}"/>`,
  chat: (a, b, c, w) => `<path d="M8 14h84v54H36L18 88V68H8Z" fill="${a}"/><circle cx="32" cy="41" r="6" fill="${w}"/><circle cx="50" cy="41" r="6" fill="${w}"/><circle cx="68" cy="41" r="6" fill="${w}"/>`,
  check: (a, b, c, w) => `<circle cx="50" cy="50" r="42" fill="${a}"/><path d="M30 52l14 14 28-30" stroke="${w}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  star: (a, b, c) => `<path d="M50 6l13 27 30 4-22 21 5 30-26-14-26 14 5-30L7 37l30-4Z" fill="${c}" stroke-linejoin="round"/>`,
  rocket: (a, b, c, w) => `<path d="M50 4c20 14 24 40 16 62H34C26 44 30 18 50 4Z" fill="${w}"/><circle cx="50" cy="34" r="9" fill="${a}"/><path d="M34 52L18 72l18-4ZM66 52l16 20-18-4Z" fill="${a}"/><path d="M40 70l10 26 10-26Z" fill="${c}"/>`,
  tractor: (a, b, c, w) => `<rect x="10" y="40" width="50" height="26" rx="4" fill="${a}"/><rect x="40" y="18" width="26" height="30" rx="3" fill="${a}"/><rect x="46" y="24" width="14" height="14" fill="${w}"/><circle cx="28" cy="74" r="18" fill="${b}"/><circle cx="28" cy="74" r="7" fill="${c}"/><circle cx="76" cy="80" r="12" fill="${b}"/><circle cx="76" cy="80" r="5" fill="${c}"/><rect x="60" y="48" width="30" height="18" rx="3" fill="${a}"/>`,
  bag: (a, b, c, w) => `<path d="M14 30h72l-6 62H20Z" fill="${a}"/><path d="M34 40V24a16 16 0 0 1 32 0v16" stroke="${b}" stroke-width="6" fill="none"/><rect x="36" y="52" width="28" height="18" rx="4" fill="${c}"/>`,
};
const KIT = {
  Food: ['bowl', 'jar', 'carrot', 'cup', 'leaf'], Agriculture: ['tractor', 'leaf', 'carrot', 'sun', 'drop'],
  Tech: ['phone', 'screen', 'chip', 'cloud', 'rocket'], Fintech: ['card', 'coin', 'chart', 'phone', 'check'],
  Health: ['heart', 'capsule', 'cross', 'drop', 'check'], Beauty: ['bottle', 'lipstick', 'flower', 'drop', 'star'],
  Education: ['book', 'pencil', 'cap', 'blocks', 'star'], Kids: ['blocks', 'star', 'ball', 'book', 'pencil'],
  Fashion: ['shirt', 'hanger', 'spool', 'scissors', 'bag'], Retail: ['bag', 'card', 'star', 'check', 'shirt'],
  Manufacturing: ['gear', 'factory', 'wrench', 'cube', 'bolt'], Sports: ['trophy', 'ball', 'dumbbell', 'medal', 'star'],
  Entertainment: ['mic', 'clapper', 'note', 'ticket', 'star'], 'Real Estate': ['house', 'building', 'key', 'pin', 'check'],
  Environment: ['panel', 'sun', 'leaf', 'bolt', 'drop'], Home: ['sofa', 'lamp', 'plant', 'frame', 'star'],
  Services: ['case', 'chat', 'check', 'phone', 'star'], Logistics: ['cube', 'pin', 'phone', 'check', 'rocket'],
  Travel: ['pin', 'case', 'sun', 'ticket', 'star'], Other: ['case', 'chat', 'check', 'rocket', 'star'],
};
const rng = (seed) => { let h = 2166136261; for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507), h = Math.imul(h ^ (h >>> 13), 3266489909), (h ^= h >>> 16) >>> 0) / 4294967296); };
const sparkle = (x, y, r, f) => `<path d="M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z" fill="${f}"/>`;
const place = (name, x, y, size, rot, cols) => `<g transform="translate(${x - size / 2} ${y - size / 2}) rotate(${rot} ${size / 2} ${size / 2}) scale(${size / 100})">${P[name](...cols)}</g>`;

/** The right-hand scene (x 600–1200), drawn left-to-right; the caller mirrors it for Arabic. */
function scene(cv, pal, theme, hasPhoto) {
  const r = rng(cv.id), kit = KIT[cv.category] ?? KIT.Other, [a, b, c, w] = [pal.a, pal.b, pal.c, '#ffffff'];
  const pick = (i) => kit[i % kit.length];
  const hero = pick(Math.floor(r() * 2)), rest = kit.filter((k) => k !== hero);
  let s = '';
  if (theme === 'build') s += `<defs><pattern id="g" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#fff" stroke-opacity=".1"/></pattern></defs><rect width="1200" height="630" fill="url(#g)"/>`;
  if (theme === 'tech') s += Array.from({ length: 14 }, (_, i) => Array.from({ length: 9 }, (_, j) => `<circle cx="${640 + i * 42}" cy="${20 + j * 74}" r="2.5" fill="#fff" opacity=".14"/>`).join('')).join('');
  if (theme === 'play') s += Array.from({ length: 8 }, (_, i) => Array.from({ length: 6 }, (_, j) => `<circle cx="${640 + i * 76 + (j % 2) * 38}" cy="${30 + j * 112}" r="7" fill="${pal.dots}"/>`).join('')).join('');
  if (theme === 'chic') s += `<path d="M640 0h560v630H760C700 520 620 420 680 300S640 80 640 0Z" fill="${pal.panel}"/>`;
  // backdrop blob + ring
  s += `<circle cx="900" cy="315" r="255" fill="${pal.blob}"/><circle cx="900" cy="315" r="200" fill="${pal.blob2}"/>`;
  if (theme !== 'chic') s += `<circle cx="900" cy="315" r="285" fill="none" stroke="${pal.ring}" stroke-width="3" stroke-dasharray="2 14" stroke-linecap="round"/>`;
  // hero prop + four small ones around it
  s += place(hero, 900, 300, 270, Math.round(r() * 16 - 8), [a, b, c, w]);
  const spots = [[700, 120], [1110, 110], [1140, 330], [1100, 530], [690, 520]];
  spots.forEach(([x, y], i) => { if (hasPhoto && i === 4) return; s += place(rest[i % rest.length], x, y, 82 + r() * 30, Math.round(r() * 40 - 20), [i % 2 ? b : a, i % 2 ? a : b, c, w]); });
  for (let i = 0; i < 9; i++) { const x = Math.round(640 + r() * 540), y = Math.round(30 + r() * 570); s += i % 3 ? `<circle cx="${x}" cy="${y}" r="${(4 + r() * 6).toFixed(1)}" fill="${[c, b, w][i % 3]}"/>` : sparkle(x, y, Math.round(10 + r() * 8), theme === 'chic' ? c : w); }
  return s;
}

const L = {
  en: { site: 'shark-tank-egypt.directory', asked: 'Asked', deal: 'Deal!', noDeal: 'No deal', unk: 'Outcome not confirmed', soon: 'Appearance announced', with: 'with', inTank: 'In the tank', for: 'for' },
  ar: { site: 'دليل شارك تانك مصر', asked: 'طلب', deal: 'الصفقة!', noDeal: 'بدون صفقة', unk: 'النتيجة لم تتأكد', soon: 'المشاركة مُعلنة', with: 'مع', inTank: 'في البرنامج', for: 'مقابل' },
};

/** Palette from the brand colours: main/second/accent plus the backgrounds derived from them. */
// Sector colours for a startup whose logo has none (a black or white wordmark) or that has no logo yet.
const SECTOR = { Food: ['#D9482B', '#2E7D32', '#F2B33D'], Agriculture: ['#3E8E41', '#8D5524', '#F2C14E'], Tech: ['#3355FF', '#1B1F5E', '#22D3A6'],
  Fintech: ['#0E7C66', '#0B3D35', '#F2B33D'], Health: ['#E0475B', '#1F6F8B', '#7FD1C7'], Beauty: ['#D9668A', '#7A3E65', '#F4C27A'],
  Education: ['#6B3FA0', '#2C7BE5', '#FFC93C'], Kids: ['#6B3FA0', '#E53935', '#FFC93C'], Fashion: ['#1F1F2E', '#B5838D', '#E5B769'],
  Retail: ['#C2410C', '#1F2937', '#FBBF24'], Manufacturing: ['#0199E5', '#393939', '#FFB020'], Sports: ['#E4572E', '#17BEBB', '#FFC914'],
  Entertainment: ['#8E2DE2', '#E1306C', '#FFD23F'], 'Real Estate': ['#1E5AA8', '#0F2A4A', '#F2B33D'], Environment: ['#2E9E5B', '#0F3D2E', '#FFC93C'],
  Home: ['#8C5E3C', '#2F3E46', '#E9C46A'], Services: ['#1F5F66', '#0F2F33', '#F2B33D'], Logistics: ['#F97316', '#1F2937', '#FACC15'],
  Travel: ['#0EA5E9', '#0C4A6E', '#FDBA74'], Other: ['#1F5F66', '#0F2F33', '#F2B33D'] };
export function palette(colors = [], theme, category = 'Other') {
  const d = SECTOR[category] ?? SECTOR.Other;
  const [a = d[0], b = colors.length ? mix(colors[0], '#000000', .35) : d[1], c = d[2]] = colors;
  const dark = DARK.has(theme);
  const bg = dark ? mix(a, '#0b1020', .55) : mix(a, '#ffffff', .86);
  return { a, b, c, bg, dark,
    ink: dark ? '#ffffff' : readable(bg, mix(a, '#000000', .55), '#1b1b1f'),
    ink2: dark ? 'rgba(255,255,255,.78)' : readable(bg, mix(a, '#000000', .35), '#444'),
    blob: dark ? mix(a, '#ffffff', .12) : mix(a, '#ffffff', .62), blob2: dark ? mix(a, '#ffffff', .22) : mix(a, '#ffffff', .74),
    ring: dark ? 'rgba(255,255,255,.35)' : a, dots: mix(a, '#ffffff', .72), panel: mix(a, '#ffffff', .7) };
}

export function coverHtml(cv, lang, { art = false, fonts = '/__fonts', logoSvg = '' } = {}) {
  const theme = THEME[cv.category] ?? 'tech', F = FONT[theme], pal = palette(cv.colors, theme, cv.category), l = L[lang], ar = lang === 'ar';
  const head = ar ? F.ar : F.head, body = ar ? (F.ar === 'Naskh' ? 'Readex' : F.ar) : F.body;
  const len = [...cv.name].length, size = art ? (len <= 10 ? 120 : len <= 16 ? 96 : 76) : (len <= 9 ? 104 : len <= 14 ? 84 : len <= 20 ? 68 : 60);
  const tile = cv.logo
    ? `<div class="logo ${cv.logoKind === 'icon' ? 'icon' : 'mark'} ${cv.logoLight ? 'onDark' : ''}"><img src="${esc(cv.logo)}"></div>`
    : `<div class="logo mono" style="background:${pal.a};color:${readable(pal.a, '#ffffff', '#111111')}">${esc([...cv.name.trim()][0])}</div>`;
  // "EGP 5M for 30%" → the amount large, the equity under it, so Arabic figures fit too.
  const fig = (t) => { const [amt, ...rest] = t.split(ar ? ' مقابل ' : ' for '); return `<b>${esc(amt)}</b>${rest.length ? `<i>${l.for} ${esc(rest.join(' '))}</i>` : ''}`; };
  const out = cv.dealText ? fig(cv.dealText) : '';
  const verdict = { deal: l.deal, no: l.noDeal, unk: l.unk, scheduled: l.soon }[cv.outcome];
  const okBg = pal.c, okInk = readable(okBg, '#111111', '#ffffff');
  const photo = !art && cv.photo ? `<div class="polaroid"><img src="${esc(cv.photo)}"><span>${l.inTank}</span></div>` : '';
  const f = (fam, file, range = '') => `@font-face{font-family:${fam};font-weight:100 900;src:url(${fonts}/${file}) format('woff2')${range ? `;unicode-range:${range}` : ''}}`;
  const AR = 'U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFF,U+0660-0669';
  return `<!doctype html><html lang="${lang}" dir="${ar ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><style>
${f('Baloo', 'baloo-bhaijaan-2/files/baloo-bhaijaan-2-arabic-800-normal.woff2', AR)}${f('Baloo', 'baloo-bhaijaan-2/files/baloo-bhaijaan-2-latin-800-normal.woff2')}
${f('Fredoka', 'fredoka/files/fredoka-latin-wght-normal.woff2')}${f('Grotesk', 'space-grotesk/files/space-grotesk-latin-wght-normal.woff2')}
${f('Playfair', 'playfair-display/files/playfair-display-latin-wght-normal.woff2')}
${f('Readex', 'readex-pro/files/readex-pro-arabic-wght-normal.woff2', AR)}${f('Readex', 'readex-pro/files/readex-pro-latin-wght-normal.woff2')}
${f('Naskh', 'noto-naskh-arabic/files/noto-naskh-arabic-arabic-wght-normal.woff2', AR)}
*{margin:0;padding:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;position:relative;background:${pal.bg};color:${pal.ink};font-family:${body},Readex,sans-serif}
.scene{position:absolute;inset:0}${ar ? '.scene{transform:scaleX(-1)}' : ''}
.tx{position:absolute;top:${art ? 0 : 48}px;bottom:${art ? 0 : 92}px;inset-inline-start:60px;width:540px;display:flex;flex-direction:column;justify-content:${art ? 'center' : 'flex-start'}}
.top{display:flex;align-items:center;gap:16px}
.logo{flex:none;height:${art ? 128 : 92}px;min-width:${art ? 128 : 92}px;border-radius:24px;background:#fff;box-shadow:0 6px 0 rgb(0 0 0 / .14);overflow:hidden;display:grid;place-items:center}
.logo.onDark{background:#1d1d22}
.logo.icon{width:${art ? 128 : 92}px}.logo.icon img{width:100%;height:100%;object-fit:cover;display:block}
.logo.mark{padding:10px 18px;max-width:230px}.logo.mark img{height:${art ? 104 : 72}px;width:auto;max-width:194px;object-fit:contain;display:block}
.logo.mono{width:${art ? 128 : 92}px;font:800 ${art ? 76 : 54}px ${head},sans-serif}
.eb{display:inline-block;background:${pal.dark ? 'rgba(255,255,255,.14)' : pal.a};color:${pal.dark ? '#fff' : readable(pal.a, '#ffffff', '#111111')};font:600 ${ar ? 20 : 18}px/1.35 ${body},sans-serif;padding:6px 16px;border-radius:99px;white-space:nowrap}
h1{font:${F.weight} ${size}px/1.04 ${head},sans-serif;margin-top:${art ? 26 : 16}px;letter-spacing:${theme === 'tech' || theme === 'build' ? '-2px' : '0'};display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;text-wrap:balance}
[dir=rtl] h1{line-height:1.25;letter-spacing:0}
.sub{font:500 ${(cv.sub ?? "").length > 90 ? 20 : 23}px/1.38 ${body},sans-serif;color:${pal.ink2};margin-top:10px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.deal{display:flex;gap:12px;margin-top:20px;align-items:stretch;max-width:540px}
.deal>div{border-radius:${theme === 'chic' ? 4 : 20}px;padding:10px 20px;min-width:0}
.deal span{display:block;font:600 16px ${body},sans-serif;opacity:.75}
.deal i{display:block;font:600 18px ${body},sans-serif;font-style:normal;opacity:.85}
.deal b{display:block;font:700 30px/1.15 ${head === 'Playfair' ? 'Readex' : head},sans-serif;white-space:nowrap}
.ask{background:${pal.dark ? 'rgba(255,255,255,.12)' : '#ffffff'};${theme === 'play' ? 'transform:rotate(-2deg);' : ''}}
.res{background:${pal.dark ? '#ffffff' : pal.ink};color:${pal.dark ? '#111' : readable(pal.ink, '#ffffff')};${theme === 'play' ? 'transform:rotate(2deg);' : ''}}
.res.deal-ok{background:${okBg};color:${okInk};box-shadow:0 5px 0 ${mix(okBg, '#000000', .25)}}
.res.unk b,.res.scheduled b{font-size:21px;white-space:normal}
.res.unk,.res.scheduled{background:transparent;color:${pal.ink};border:3px dashed ${pal.dark ? 'rgba(255,255,255,.5)' : pal.a}}
.with{font:600 19px ${body},sans-serif;margin-top:14px;color:${pal.ink2};display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.site{position:absolute;bottom:26px;inset-inline-start:60px;display:flex;align-items:center;gap:8px;font:600 16px Readex,sans-serif;padding:7px 14px 7px 8px;border-radius:99px;background:${pal.dark ? '#ffffff' : pal.ink};color:${pal.dark ? '#111' : readable(pal.ink, '#ffffff')}}
.site svg{width:42px;height:42px}
.site:has(svg:only-child){padding:5px}
.polaroid{position:absolute;top:372px;inset-inline-start:${ar ? 610 : 630}px;width:250px;height:196px;background:#fff;padding:10px 10px 34px;box-shadow:0 12px 26px rgb(0 0 0 / .22);transform:rotate(${ar ? 6 : -6}deg)}
.polaroid img{display:block;width:100%;height:100%;object-fit:cover}
.polaroid span{position:absolute;left:0;right:0;bottom:7px;text-align:center;font:600 15px Readex,sans-serif;color:#333}
</style></head><body>
<svg class="scene" viewBox="0 0 1200 630">${scene(cv, pal, theme, !!photo)}</svg>${photo}
<div class="tx">
  <div class="top">${tile}${art ? '' : `<p class="eb">${esc(cv.eyebrow)}</p>`}</div>
  <h1>${esc(cv.name)}</h1>
  ${art ? '' : `${cv.sub ? `<p class="sub">${esc(cv.sub)}</p>` : ''}
  <div class="deal">
    ${cv.ask ? `<div class="ask"><span>${l.asked}</span>${fig(cv.ask)}</div>` : ''}
    <div class="res ${cv.outcome === 'deal' ? 'deal-ok' : cv.outcome}"><span>${cv.outcome === 'deal' ? verdict : l.inTank}</span>${cv.outcome === 'deal' ? (cv.dealText ? out : `<b>${verdict}</b>`) : `<b>${verdict}</b>`}</div>
  </div>
  ${cv.sharks ? `<p class="with">${l.with} ${esc(cv.sharks)}</p>` : ''}`}
</div>
<div class="site">${logoSvg}${art ? '' : `<span>${l.site}</span>`}</div>
</body></html>`;
}
