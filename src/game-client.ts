// What every Shark Challenge page shares: the call to the game API with this browser's key, number formatting,
// rank names and medal icons. The game itself, the leaderboard, the team page and the Profile page all use it.
import { tiers, tierFor } from './career.mjs';
import { digits, locale } from './locale.mjs';
import { gameApi } from './company-links';

export const ar = document.documentElement.lang === 'ar';
export const root = import.meta.env.BASE_URL.replace(/\/$/, '') + (ar ? '' : '/en');
export const fmt = new Intl.NumberFormat(locale(document.documentElement.lang), {useGrouping: false});
export const offline = ar ? 'تعذّر الاتصال. حاول من جديد.' : 'Couldn’t connect. Please try again.';

export async function request(action: string, args: object = {}) {
  let token = localStorage.getItem('shark-key');
  if (!token) {
    token = Array.from(crypto.getRandomValues(new Uint8Array(32)), b => b.toString(16).padStart(2, '0')).join('');
    localStorage.setItem('shark-key', token);
  }
  const response = await fetch(gameApi(), {
    method: 'POST', headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({token, action, lang: ar ? 'ar' : 'en', ...args}),
    signal: AbortSignal.timeout(12000),
  });
  const body = await response.json();
  if (!response.ok) throw new Error(body.error);
  return body;
}

export const rankName = (tier: number) => tiers[tier][ar ? 2 : 1];
export const xpText = (xp: number) => fmt.format(xp) + (ar ? ' نقطة خبرة' : ' XP');
export function nextRank(xp: number) {
  const tier = tierFor(xp);
  const next = tiers[tier + 1];
  if (!next) return ar ? 'وصلت إلى أعلى رتبة' : 'Highest rank reached';
  return xpText(next[0] - xp) + (ar ? ' للوصول إلى رتبة ' : ' to ') + rankName(tier + 1);
}
// The medal sprite holds 16 icons: ranks first, then badges.
export function illustrate(icon: HTMLElement, i: number) {
  icon.style.backgroundPosition = (i % 4 * 100 / 3) + '% ' + (Math.floor(i / 4) * 100 / 3) + '%';
}
export function medal(i: number) {
  const icon = document.createElement('i');
  icon.className = 'insignia';
  illustrate(icon, i);
  icon.setAttribute('aria-hidden', 'true');
  return icon;
}
export const initials = (name: string) => name.trim().split(/\s+/).slice(0, 2).map(word => [...word][0] || '').join('').toUpperCase();
export const playerCount = (n: number) => ar ? (n === 1 ? 'لاعب واحد' : n === 2 ? 'لاعبان' : `${fmt.format(n)} ${n <= 10 ? 'لاعبين' : 'لاعبًا'}`)
  : `${fmt.format(n)} player${n === 1 ? '' : 's'}`;
export const points = (n: number) => fmt.format(n) + (ar ? ' نقطة' : ' points');
export const profileHref = (slug: string, from: string) => `${root}/p/${encodeURIComponent(slug)}/?from=${from}`;
export const teamHref = (slug: string) => `${root}/game/team/#${encodeURIComponent(slug)}`;
export const text = (tag: string, value: string, props: Partial<HTMLElement> = {}) =>
  Object.assign(document.createElement(tag), {textContent: digits(value)}, props);
export { digits, tierFor, tiers };

// The period switch shared by the leaderboard and team pages.
export const PERIODS = ['today', 'week', 'all'] as const;
export type Period = typeof PERIODS[number];
export function periodTabs(box: HTMLElement, current: Period, pick: (period: Period) => void) {
  const buttons = box.querySelectorAll<HTMLButtonElement>('[data-period]');
  const mark = (period: Period) => buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.period === period)));
  buttons.forEach(button => button.onclick = () => { mark(button.dataset.period as Period); pick(button.dataset.period as Period); });
  mark(current);
}

// Copies a link, falling back to selecting it where the clipboard is blocked.
export async function copyLink(input: HTMLInputElement, button: HTMLButtonElement) {
  try { await navigator.clipboard.writeText(input.value); }
  catch { input.select(); document.execCommand('copy'); }
  // The label from before the first click, so quick repeat clicks don't keep "Copied".
  button.dataset.label ??= button.textContent || '';
  button.textContent = ar ? 'تم النسخ' : 'Copied';
  clearTimeout(Number(button.dataset.timer));
  button.dataset.timer = String(window.setTimeout(() => { button.textContent = button.dataset.label!; }, 2000));
}
