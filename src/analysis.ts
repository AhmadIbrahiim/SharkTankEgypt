// Figures for the analysis hub, the Learn articles and the show map. Each one is computed from the directory's
// records at build time and carries the count it rests on; unknown values are left out, never estimated.
import { startups, valuation, type Startup } from './config';

export const median = (xs: number[]) => {
  const a = [...xs].sort((p, q) => p - q), m = a.length >> 1;
  return a.length ? (a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2) : 0;
};
/** Arabic counted noun: forms for 1, 2, 3 to 10 (plural), 11 to 99 (accusative singular), and 100s (genitive singular). */
export type ArForms = { one: string; two: string; few: string; many: string; hundred: string };
export const arCount = (n: number, f: ArForms) => {
  const m = n % 100;
  if (n === 1) return f.one;
  if (n === 2) return f.two;
  if (m >= 3 && m <= 10) return `${n} ${f.few}`;
  if (m >= 11) return `${n} ${f.many}`;
  return `${n} ${f.hundred}`;
};
export const AR = {
  startup: { one: 'شركة واحدة', two: 'شركتان', few: 'شركات', many: 'شركة', hundred: 'شركة' },
  deal: { one: 'صفقة واحدة', two: 'صفقتان', few: 'صفقات', many: 'صفقة', hundred: 'صفقة' },
  pitch: { one: 'عرض واحد', two: 'عرضان', few: 'عروض', many: 'عرضًا', hundred: 'عرض' },
  shark: { one: 'مستثمر واحد', two: 'مستثمران', few: 'مستثمرين', many: 'مستثمرًا', hundred: 'مستثمر' },
  minute: { one: 'دقيقة واحدة', two: 'دقيقتين', few: 'دقائق', many: 'دقيقة', hundred: 'دقيقة' },
} satisfies Record<string, ArForms>;
/** English count: "1 deal", "4 deals". */
export const enCount = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const share = (part: number, whole: number) => (whole ? Math.round((part / whole) * 100) : 0);

/** Pitches whose on-air outcome is recorded either way (deal or no deal). */
export const decided = startups.filter((x) => x.deal?.made === true || x.deal?.made === false);
export const deals = startups.filter((x) => x.deal?.made);
export const byId = (id: string) => startups.find((x) => x.id === id)!;

/** Deals where both the founders' asking valuation and the agreed valuation are known. */
export const cutRows = deals.flatMap((x) => {
  const ask = valuation(x.ask?.amountEGP, x.ask?.equityPct), got = valuation(x.deal!.amountEGP, x.deal!.equityPct);
  return ask && got ? [{ x, ask, got, cut: (1 - got / ask) * 100 }] : [];
});
export const medianCut = Math.round(median(cutRows.map((r) => r.cut)));
export const keptValuation = cutRows.filter((r) => r.cut <= 0.5).length;

/** Equity: what founders offered against what they gave, over deals where both are known. */
const eqRows = deals.filter((x) => x.ask?.equityPct != null && x.deal!.equityPct != null);
export const equity = { n: eqRows.length, offered: median(eqRows.map((x) => x.ask!.equityPct!)), agreed: median(eqRows.map((x) => x.deal!.equityPct!)) };

export const jointDeals = deals.filter((x) => (x.deal!.sharks ?? []).length > 1);

type Band = { key: string; en: string; ar: string; test: (x: Startup) => boolean };
const rateRows = (bands: Band[], has: (x: Startup) => boolean) => bands.map((b) => {
  const xs = decided.filter((x) => has(x) && b.test(x));
  const n = xs.filter((x) => x.deal!.made).length;
  return { ...b, pitches: xs.length, deals: n, rate: share(n, xs.length) };
});
const M = 1_000_000;
const amt = (x: Startup) => x.ask!.amountEGP!;
const eq = (x: Startup) => x.ask!.equityPct!;

/** Deal rate by the size of the founders' ask (EGP). */
export const rateByAsk = rateRows([
  { key: 'u2', en: 'Under 2M EGP', ar: 'أقل من 2 مليون جنيه', test: (x) => amt(x) < 2 * M },
  { key: '2-5', en: '2M to 5M EGP', ar: 'من 2 إلى 5 ملايين جنيه', test: (x) => amt(x) >= 2 * M && amt(x) <= 5 * M },
  { key: '5-10', en: '5M to 10M EGP', ar: 'من 5 إلى 10 ملايين جنيه', test: (x) => amt(x) > 5 * M && amt(x) <= 10 * M },
  { key: 'o10', en: 'Over 10M EGP', ar: 'أكثر من 10 ملايين جنيه', test: (x) => amt(x) > 10 * M },
], (x) => x.ask?.amountEGP != null);

/** Deal rate by the share of the company the founders offered. */
export const rateByEquity = rateRows([
  { key: 'le10', en: '10% or less', ar: '10% أو أقل', test: (x) => eq(x) <= 10 },
  { key: '11-20', en: '11% to 20%', ar: 'من 11% إلى 20%', test: (x) => eq(x) > 10 && eq(x) <= 20 },
  { key: 'o20', en: 'Over 20%', ar: 'أكثر من 20%', test: (x) => eq(x) > 20 },
], (x) => x.ask?.equityPct != null);

/** Per numbered season: median disclosed deal amount and median equity agreed. */
export const bySeason = [...new Set(deals.map((x) => x.season))].filter((n) => n > 0).sort((a, b) => a - b).map((n) => {
  const ds = deals.filter((x) => x.season === n);
  const withAmt = ds.filter((x) => x.deal!.amountEGP != null), withEq = ds.filter((x) => x.deal!.equityPct != null);
  return { n, amountN: withAmt.length, amount: median(withAmt.map((x) => x.deal!.amountEGP!)), equityN: withEq.length, equity: median(withEq.map((x) => x.deal!.equityPct!)) };
}).filter((s) => s.amountN > 0);
