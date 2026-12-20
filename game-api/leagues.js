// Company leagues: a company's score is the total of its best 5 players, so a small team can beat a big one.
// A player plays for one company at a time. The owner plays for their own company; anyone else joins one through
// its invite link, and their scores count for it from the day after they join, so a round already played can't be
// carried from team to team.
import { slugsFor } from './profiles.js';

const fail = (error, status = 400) => { throw Response.json({error}, {status}); };
export const TEAM_SIZE = 5;

// Each player on a live company, with the first day that counts for it.
const MEMBERS = `SELECT acc.player, p.account_id, p.company_id, COALESCE(j.since, '0000-01-01') AS since
  FROM profiles p JOIN accounts acc ON acc.id = p.account_id
  JOIN companies c ON c.id = p.company_id AND c.status = 'live'
  LEFT JOIN league_joins j ON j.account_id = p.account_id AND j.company_id = p.company_id`;

// Every member's points in the period, from the later of the period's start and the day they joined.
const TOTALS = `members AS (${MEMBERS}),
  totals AS (
    SELECT m.company_id, m.player, m.account_id, SUM(a.score) AS points FROM members m
    JOIN attempts a ON a.player = m.player
    WHERE a.day BETWEEN MAX(?1, m.since) AND ?2 AND a.score IS NOT NULL GROUP BY m.company_id, m.player
  ),
  best AS (SELECT *, ROW_NUMBER() OVER (PARTITION BY company_id ORDER BY points DESC, player) AS n FROM totals),
  scores AS (
    SELECT company_id, SUM(points) AS points FROM best WHERE n <= ${TEAM_SIZE} GROUP BY company_id
  ),
  ranked AS (SELECT *, RANK() OVER (ORDER BY points DESC) AS place FROM scores)`;

// The company the player plays for now, and whether they own it.
export async function teamOf(db, account) {
  if (!account) return null;
  return db.prepare(`SELECT c.id, c.slug, c.name, c.status, c.owner = p.account_id AS owner FROM profiles p
    JOIN companies c ON c.id = p.company_id WHERE p.account_id = ?`).bind(account.id).first();
}

// The top 20 is the same for everyone, so it is cached for a minute per period at each Cloudflare location.
async function table(db, since, today, fresh) {
  const cache = globalThis.caches?.default;
  const key = new Request(`https://league.internal/${since}/${today}`);
  if (!fresh) {
    const hit = await cache?.match(key).catch(() => null);
    if (hit) return hit.json();
  }
  const {results} = await db.prepare(`WITH ${TOTALS}, counts AS (SELECT company_id, COUNT(*) AS players FROM members GROUP BY company_id)
    SELECT c.slug, c.name, r.points, r.place, n.players FROM ranked r JOIN companies c ON c.id = r.company_id
    JOIN counts n ON n.company_id = r.company_id ORDER BY r.place, c.name LIMIT 20`).bind(since, today).all();
  await cache?.put(key, Response.json(results, {headers:{'Cache-Control':'max-age=60'}})).catch(() => {});
  return results;
}

export async function league(db, account, data, since, today, fresh = false) {
  const [results, own] = await Promise.all([table(db, since, today, fresh), teamOf(db, account)]);
  const mine = own && own.status === 'live' ? {slug: own.slug, name: own.name, owner: !!own.owner} : null;
  // The team on show: the one asked for (an invite link or a tap), else the player's own.
  const wanted = typeof data.team === 'string' && /^[a-z0-9\u0600-\u06ff-]{1,48}$/.test(data.team) ? data.team : mine?.slug;
  return {rows: results, mine, team: wanted ? await team(db, wanted, since, today, mine, results) : null, size: TEAM_SIZE};
}

async function team(db, slug, since, today, mine, rows) {
  const company = await db.prepare(`SELECT id, slug, name FROM companies WHERE slug = ? AND status = 'live'`).bind(slug).first();
  if (!company) return null;
  // A team in the top 20 already has its place and points; only one further down needs the full ranking.
  const listed = rows.find(row => row.slug === company.slug);
  const [standing, best] = await Promise.all([
    listed ? db.prepare(`SELECT ?1 AS points, ?2 AS place, (SELECT COUNT(*) FROM profiles WHERE company_id = ?3) AS players`)
      .bind(listed.points, listed.place, company.id).first()
      : db.prepare(`WITH ${TOTALS} SELECT r.points, r.place, (SELECT COUNT(*) FROM members m WHERE m.company_id = ?3) AS players
      FROM (SELECT 1) LEFT JOIN ranked r ON r.company_id = ?3`).bind(since, today, company.id).first(),
    db.prepare(`WITH ${TOTALS}
      SELECT b.points, b.account_id, pp.slug,
        (SELECT name FROM attempts WHERE player = b.player ORDER BY day DESC LIMIT 1) AS name,
        (SELECT SUM(score + 100) FROM attempts WHERE player = b.player AND score IS NOT NULL) AS xp
      FROM best b LEFT JOIN player_pages pp ON pp.account_id = b.account_id
      WHERE b.company_id = ?3 AND b.n <= ${TEAM_SIZE} ORDER BY b.n`).bind(since, today, company.id).all(),
  ]);
  await slugsFor(db, best.results);
  return {
    slug: company.slug, name: company.name, points: standing?.points ?? 0, place: standing?.place ?? null,
    players: standing?.players ?? 0, member: mine?.slug === company.slug, owner: mine?.slug === company.slug && mine.owner,
    best: best.results.map(({account_id, ...row}) => row),
  };
}

// Joins a live company. An owner already plays for their own company, so they remove it before joining another.
const nextDay = day => new Date(Date.parse(day) + 86400000).toISOString().slice(0, 10);
// Only a player with no company of their own can join a company that is still live. Both are checked inside each
// write, so a company saved or removed meanwhile wins.
const FREE = `NOT EXISTS (SELECT 1 FROM companies WHERE owner = ?1 AND status != 'removed')
  AND EXISTS (SELECT 1 FROM companies WHERE id = ?2 AND status = 'live')`;

export async function join(db, account, data, today, since) {
  const company = typeof data.team === 'string'
    ? await db.prepare(`SELECT id FROM companies WHERE slug = ? AND status = 'live'`).bind(data.team).first() : null;
  if (!company) fail('team', 404);
  if (await db.prepare(`SELECT 1 FROM companies WHERE owner = ? AND status != 'removed'`).bind(account.id).first()) fail('owner', 409);
  // Joining the team the player is already on keeps the day they first joined.
  await db.batch([
    db.prepare(`INSERT INTO league_joins(account_id, company_id, since) SELECT ?1, ?2, ?3 WHERE ${FREE}
      ON CONFLICT(account_id) DO UPDATE SET company_id = excluded.company_id, since = excluded.since
      WHERE NOT EXISTS (SELECT 1 FROM profiles WHERE account_id = ?1 AND company_id = ?2)`).bind(account.id, company.id, nextDay(today)),
    db.prepare(`INSERT INTO profiles(account_id, company_id, role, updated) SELECT ?1, ?2, NULL, ?3 WHERE ${FREE}
      ON CONFLICT(account_id) DO UPDATE SET company_id = excluded.company_id, role = NULL, updated = excluded.updated
      WHERE profiles.company_id IS NOT excluded.company_id`).bind(account.id, company.id, Date.now()),
  ]);
  const own = await teamOf(db, account);
  if (own?.owner) fail('owner', 409);
  if (own?.id !== company.id) fail('team', 404);
  return league(db, account, {team: data.team}, since, today, true);
}

export async function leave(db, account, data, today, since) {
  const own = await teamOf(db, account);
  if (own?.owner) fail('owner', 409);
  // Both writes name the team being left and skip a company the player owns, so a company saved in another tab
  // meanwhile stays attached to its owner.
  if (own) await db.batch([
    db.prepare(`UPDATE profiles SET company_id = NULL, role = NULL, updated = ?3 WHERE account_id = ?1 AND company_id = ?2
      AND NOT EXISTS (SELECT 1 FROM companies WHERE id = ?2 AND owner = ?1)`).bind(account.id, own.id, Date.now()),
    db.prepare('DELETE FROM league_joins WHERE account_id = ?1 AND company_id = ?2').bind(account.id, own.id),
  ]);
  return league(db, account, {team: data.team}, since, today, true);
}
