// Public player profiles: the page anyone can open from the leaderboard, the owner's private stats, and reports.
// Only signed-in players have a profile. Views and clicks are counters per day; no visitor log is kept.
import { achievements, tierFor } from '../src/career.mjs';
import { progress } from './career.js';
import { adminOverview, slugify } from './companies.js';

const fail = (error, status = 400) => { throw Response.json({error}, {status}); };

export const SOURCES = ['board', 'league', 'team', 'share', 'hall', 'search', 'other'];
export const REASONS = ['spam', 'scam', 'adult', 'gambling', 'offensive', 'other'];
const DAY = 86400000;
const shift = (day, days) => new Date(Date.parse(day) + days * DAY).toISOString().slice(0, 10);

async function sha(text) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, '0')).join('');
}

// Each account gets one address, made from its game nickname the first time anyone needs it, and kept after
// renames. Never from the Google name: that's private to the admin page.
export async function slugFor(db, account, nickname) {
  const accountId = account.id;
  const found = await db.prepare('SELECT slug FROM player_pages WHERE account_id = ?').bind(accountId).first();
  if (found) return found.slug;
  const name = nickname ?? (await db.prepare(`SELECT name FROM attempts WHERE player = ? AND name IS NOT NULL
    ORDER BY day DESC LIMIT 1`).bind(account.player).first())?.name;
  const base = slugify(name || '').replace(/^company$/, 'player').slice(0, 30);
  for (let attempt = 0; attempt < 4; attempt++) {
    const slug = `${base}-${crypto.randomUUID().slice(0, 4 + attempt)}`;
    const saved = await db.prepare(`INSERT INTO player_pages(account_id, slug, created) VALUES(?,?,?)
      ON CONFLICT(account_id) DO NOTHING RETURNING slug`).bind(accountId, slug, Date.now()).first().catch(() => null);
    if (saved) return saved.slug;
    const now = await db.prepare('SELECT slug FROM player_pages WHERE account_id = ?').bind(accountId).first();
    if (now) return now.slug;
  }
  fail('server', 500);
}

// The board's top rows need an address for every account on them.
export async function slugsFor(db, rows) {
  for (const row of rows) if (row.account_id && !row.slug) row.slug = await slugFor(db, {id: row.account_id}, row.name);
}

// Consecutive days with a finished round, counting back from today, or from yesterday when today isn't played yet.
export function streakOf(days, today) {
  const played = new Set(days);
  let day = played.has(today) ? today : shift(today, -1);
  let streak = 0;
  while (played.has(day)) { streak++; day = shift(day, -1); }
  return streak;
}

async function placeOf(db, player, since, until) {
  const row = await db.prepare(`WITH totals AS (SELECT player, SUM(score) AS points FROM attempts
      WHERE day BETWEEN ?1 AND ?2 AND score IS NOT NULL AND player LIKE 'account:%' GROUP BY player)
    SELECT (SELECT COUNT(*) FROM totals t WHERE t.points > mine.points) + 1 AS place FROM totals mine WHERE mine.player = ?3`)
    .bind(since, until, player).first();
  return row ? row.place : null;
}

async function owner(db, slug) {
  if (typeof slug !== 'string' || !/^[a-z0-9\u0600-\u06ff-]{3,48}$/.test(slug)) return null;
  return db.prepare(`SELECT a.id, a.player, pp.slug, pp.created FROM player_pages pp JOIN accounts a ON a.id = pp.account_id
    WHERE pp.slug = ?`).bind(slug).first();
}

// Everything the public page shows. Views, clicks and sources are never part of it.
export async function profile(db, slug, today, weekStart) {
  const who = await owner(db, slug);
  if (!who) return null;
  const [{xp, counts}, latest, stats, days, company, week, all, team] = await Promise.all([
    progress(db, who.player, today),
    db.prepare('SELECT name FROM attempts WHERE player = ? AND name IS NOT NULL ORDER BY day DESC LIMIT 1').bind(who.player).first(),
    db.prepare('SELECT MAX(score) AS best, COUNT(score) AS games, MIN(day) AS since FROM attempts WHERE player = ? AND score IS NOT NULL')
      .bind(who.player).first(),
    db.prepare('SELECT day FROM attempts WHERE player = ? AND score IS NOT NULL').bind(who.player).all(),
    // The company card belongs on its owner's profile only, not on the profiles of players who joined its team.
    db.prepare(`SELECT c.slug, c.name, c.pitch, c.site, p.role FROM profiles p JOIN companies c ON c.id = p.company_id
      WHERE p.account_id = ? AND c.status = 'live' AND c.owner = p.account_id`).bind(who.id).first(),
    placeOf(db, who.player, weekStart, today),
    placeOf(db, who.player, '0000-01-01', today),
    // The team the player plays for, owned or joined, once it has someone besides its owner.
    db.prepare(`SELECT slug, name FROM teams t WHERE (owner = ?1 OR id = (SELECT team_id FROM team_members WHERE account_id = ?1))
      AND EXISTS (SELECT 1 FROM team_members m WHERE m.team_id = t.id)`)
      .bind(who.id).first(),
  ]);
  return {
    slug: who.slug, name: latest?.name || null, xp, tier: tierFor(xp),
    week, place: all, best: stats.best, games: stats.games, since: stats.since,
    streak: streakOf(days.results.map(r => r.day), today),
    badges: achievements.filter(([key, goal]) => counts[key] >= goal).map(([key]) => key),
    company: company ? {slug: company.slug, name: company.name, pitch: company.pitch, role: company.role, host: hostOf(company.site)} : null,
    team: team ? {slug: team.slug, name: team.name} : null,
  };
}

export const BOTS = /bot|preview|crawler|spider|facebookexternalhit|whatsapp|telegram|slack|discord|headless/i;

// Counts a profile view once per visitor per profile per day. The visitor key is a hash of IP and profile with a
// random salt made fresh each day. Keys and salts are deleted after two days, so the IP can't be recovered from
// them. The owner's own visits and known bots don't count.
export async function view(db, data, account, ip, today, agent) {
  const who = await owner(db, data.slug);
  if (!who) fail('profile', 404);
  if (account && account.id === who.id) return {counted: false};
  if (BOTS.test(agent || '')) return {counted: false};
  const source = SOURCES.includes(data.source) ? data.source : 'other';
  await db.prepare('INSERT OR IGNORE INTO view_salts(day, salt) VALUES(?,?)').bind(today, crypto.randomUUID()).run();
  const {salt} = await db.prepare('SELECT salt FROM view_salts WHERE day = ?').bind(today).first();
  const visitor = await sha(`${salt}|${ip}|${who.slug}`);
  // The visitor marker and the count commit together, so a failed count doesn't leave the visitor marked as counted.
  const [fresh] = await db.batch([
    db.prepare('INSERT OR IGNORE INTO profile_visitors(day, visitor) VALUES(?,?)').bind(today, visitor),
    db.prepare(`INSERT INTO profile_views(day, account_id, source, count) SELECT ?1, ?2, ?3, 1 WHERE changes() = 1
      ON CONFLICT(day, account_id, source) DO UPDATE SET count = count + 1`).bind(today, who.id, source),
  ]);
  return {counted: fresh.meta.changes === 1};
}

export async function expireVisitors(db, today) {
  await db.batch([
    db.prepare('DELETE FROM profile_visitors WHERE day < ?').bind(shift(today, -1)),
    db.prepare('DELETE FROM view_salts WHERE day < ?').bind(shift(today, -1)),
  ]);
}

function hostOf(site) {
  try { return new URL(site).hostname.replace(/^www\./, ''); } catch { return site; }
}

const sum = rows => rows.reduce((total, row) => total + row.count, 0);

// The owner's numbers. `period` is 7 or 30 days, or 'all'; the comparison is with the period just before.
export async function stats(db, account, data, today) {
  const period = data.period === 'all' ? 'all' : data.period === 30 ? 30 : 7;
  const page = await db.prepare('SELECT slug FROM player_pages WHERE account_id = ?').bind(account.id).first();
  // Only the profile's owner gets an answer; anyone else signed in is told no without any work done.
  if (!page || page.slug !== data.slug) fail('owner', 403);
  const slug = page.slug;
  const since = period === 'all' ? '0000-01-01' : shift(today, 1 - period);
  const before = period === 'all' ? null : shift(since, -period);
  // Click counts belong to the company's owner, not to the players who joined its team.
  const company = await db.prepare(`SELECT c.id, c.status FROM profiles p JOIN companies c ON c.id = p.company_id
    WHERE p.account_id = ? AND c.owner = p.account_id`).bind(account.id).first();
  const [views, clicks, earlierViews, earlierClicks] = await Promise.all([
    db.prepare('SELECT day, source, count FROM profile_views WHERE account_id = ? AND day BETWEEN ? AND ?').bind(account.id, since, today).all(),
    company ? db.prepare('SELECT day, placement, count FROM link_clicks WHERE company_id = ? AND day BETWEEN ? AND ?')
      .bind(company.id, since, today).all() : {results: []},
    before ? db.prepare('SELECT count FROM profile_views WHERE account_id = ? AND day BETWEEN ? AND ?')
      .bind(account.id, before, shift(since, -1)).all() : {results: []},
    before && company ? db.prepare('SELECT count FROM link_clicks WHERE company_id = ? AND day BETWEEN ? AND ?')
      .bind(company.id, before, shift(since, -1)).all() : {results: []},
  ]);
  const group = (rows, key) => Object.entries(rows.reduce((all, row) => ({...all, [row[key]]: (all[row[key]] || 0) + row.count}), {}))
    .map(([name, count]) => ({name, count})).sort((a, b) => b.count - a.count);
  return {
    slug, period, company: company ? company.status : null,
    views: sum(views.results), clicks: sum(clicks.results),
    earlier: before ? {views: sum(earlierViews.results), clicks: sum(earlierClicks.results)} : null,
    daily: group(views.results, 'day').sort((a, b) => a.name.localeCompare(b.name)),
    sources: group(views.results, 'source'), placements: group(clicks.results, 'placement'),
  };
}

// Anyone can report a profile. Once two different signed-in players have open reports on it, the company link is
// hidden until an admin looks again, so one account alone can't take a rival off the board.
export async function report(db, data, account, key) {
  const who = await owner(db, data.slug);
  if (!who) fail('profile', 404);
  if (!REASONS.includes(data.reason)) fail('reason');
  if (account && account.id === who.id) fail('own');
  const reporter = account ? account.player : key;
  // A report on a profile that was reviewed since this person last reported it opens again.
  await db.prepare(`INSERT INTO reports(id, account_id, reporter, reason, created) VALUES(?,?,?,?,?)
    ON CONFLICT(account_id, reporter) DO UPDATE SET reason = excluded.reason, created = excluded.created, resolved = NULL
    WHERE reports.resolved IS NOT NULL`).bind(crypto.randomUUID(), who.id, reporter, data.reason, Date.now()).run();
  // Checked on every signed-in report, a retry included, so the hold applies even if an earlier attempt stopped
  // between saving the report and hiding the company.
  if (account) {
    await db.prepare(`UPDATE companies SET status = 'pending', note = 'reported', reviewed = MAX(?1, COALESCE(reviewed, 0) + 1)
      WHERE status = 'live' AND owner = ?2 AND id = (SELECT company_id FROM profiles WHERE account_id = ?2)
        AND (SELECT COUNT(*) FROM reports WHERE account_id = ?2 AND resolved IS NULL AND reporter LIKE 'account:%') >= 2`)
      .bind(Date.now(), who.id).run();
  }
  return {reported: true};
}

// An admin closes reports on a profile without changing the company (approving or refusing it closes them too).
export async function dismiss(db, data) {
  if (typeof data.account !== 'string' || !Number.isInteger(data.before)) fail('dismiss');
  // Only the reports the admin saw: one filed or reopened since then stays open, even if this call is retried.
  await db.prepare('UPDATE reports SET resolved = ? WHERE account_id = ? AND resolved IS NULL AND created <= ?')
    .bind(Date.now(), data.account, data.before).run();
  return adminOverview(db);
}
