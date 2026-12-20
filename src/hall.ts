// The Shark Challenge Hall of Fame: once a month, the three players with the most points that month, written up
// from the game's own records and a short conversation with each player. A player appears only after saying yes,
// so a month can have fewer than three entries. Entries are added to src/data/hall-of-fame.json by hand. When a
// featured company is later refused or removed, drop `company` from its entry: the /go/ link only serves live ones.
import raw from './data/hall-of-fame.json';
import type { Lang } from './config';

type Text = Record<Lang, string>;
export type Entry = {
  place: number;
  name: string;            // the nickname the player chose in the game
  profile?: string;        // public profile slug, /p/<slug>/
  company?: {name: string; slug: string; role?: Text};  // company slug for the counted /go/ link
  points: number;          // ranked points that month
  days: number;            // daily challenges finished that month
  best: number;            // best single round that month
  line: Text;              // one sentence for the month's list
  story?: Text;            // a few short paragraphs, separated by blank lines
  quote?: Text;            // the player's own words, from the conversation
  consent: string;         // YYYY-MM-DD the player agreed to be featured
};
export type Month = {month: string; published: string; players: number; entries: Entry[]};

const isText = (t: unknown): t is Text => !!t && typeof (t as Text).en === 'string' && typeof (t as Text).ar === 'string'
  && !!(t as Text).en.trim() && !!(t as Text).ar.trim();
const SLUG = /^[a-z0-9\u0600-\u06ff-]{1,60}$/;
// The first month to be written up: January 2027, the first full month after player profiles went live.
export const FIRST = '2027-01';

// Fails the build on a malformed entry rather than publishing a half-filled page.
function check(m: Month): Month {
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(m.month) || !/^\d{4}-\d{2}-\d{2}$/.test(m.published) || !Number.isInteger(m.players)
    || !Array.isArray(m.entries) || !m.entries.length || m.players < m.entries.length)
    throw new Error(`hall-of-fame: bad month record ${m.month}`);
  const places = m.entries.map((e) => e.place);
  if (new Set(places).size !== places.length) throw new Error(`hall-of-fame: ${m.month} repeats a place`);
  // A month is only worth a page with at least one real write-up, not just numbers.
  if (!m.entries.some((e) => e.story)) throw new Error(`hall-of-fame: ${m.month} needs at least one story`);
  for (const e of m.entries) {
    if (![1, 2, 3].includes(e.place) || !e.name?.trim() || !isText(e.line) || !/^\d{4}-\d{2}-\d{2}$/.test(e.consent)
      || ![e.points, e.days, e.best].every(Number.isInteger) || (e.story && !isText(e.story)) || (e.quote && !isText(e.quote))
      || (e.profile !== undefined && !SLUG.test(e.profile))
      || (e.company && (!e.company.name?.trim() || !SLUG.test(e.company.slug) || (e.company.role && !isText(e.company.role)))))
      throw new Error(`hall-of-fame: bad entry ${m.month} #${e.place}`);
  }
  return {...m, entries: [...m.entries].sort((a, b) => a.place - b.place)};
}

export const months: Month[] = (raw as Month[]).map(check).sort((a, b) => b.month.localeCompare(a.month));
if (new Set(months.map((m) => m.month)).size !== months.length) throw new Error('hall-of-fame: a month appears twice');

export const monthName = (month: string, lang: Lang) => new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB',
  {month: 'long', year: 'numeric', timeZone: 'UTC'}).format(new Date(`${month}-01T00:00:00Z`));

export const paragraphs = (text: string) => text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
