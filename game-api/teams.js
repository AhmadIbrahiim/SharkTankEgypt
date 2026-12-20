// Teams: everyone on the board plays for a team. A signed-in player who hasn't named a team or joined one plays on
// their own and shows on the board as themselves. Naming the team or inviting someone gives it a row in `teams`, owned by that
// player; others join through its invite link and their points count from the day after they join, so a round
// already played can't be carried from team to team. A team's score is the total of its best 5 players.
// The team's website is its owner's company link, which goes through review as before.
import { slugify, destination } from './companies.js';
import { slugsFor } from './profiles.js';

const fail = (error, status = 400) => { throw Response.json({error}, {status}); };
export const TEAM_SIZE = 5;
const SLUG = /^[a-z0-9\u0600-\u06ff-]{1,48}$/;

// Every signed-in player with the team they play for: `t:<id>` for a named team, `s:<account>` for a player on their own.
// `since` is the first day that counts for a member; an owner's and a lone player's points all count.
const MEMBERS = `SELECT acc.id AS account_id, acc.player,
    COALESCE('t:' || m.team_id, 't:' || o.id, 's:' || acc.id) AS team,
    COALESCE(m.since, '0000-01-01') AS since
  FROM accounts acc LEFT JOIN team_members m ON m.account_id = acc.id LEFT JOIN teams o ON o.owner = acc.id`;

// Each member's points in the period, from the later of the period's start and the day they joined.
const RANKED = `members AS (${MEMBERS}),
  totals AS (
    SELECT m.team, m.account_id, m.player, SUM(a.score) AS points FROM members m
    JOIN attempts a ON a.player = m.player
    WHERE a.day BETWEEN MAX(?1, m.since) AND ?2 AND a.score IS NOT NULL GROUP BY m.team, m.account_id
  ),
  best AS (SELECT *, ROW_NUMBER() OVER (PARTITION BY team ORDER BY points DESC, player) AS n FROM totals),
  scores AS (SELECT team, SUM(points) AS points FROM best WHERE n <= ${TEAM_SIZE} GROUP BY team),
  ranked AS (SELECT *, RANK() OVER (ORDER BY points DESC) AS place,
    ROW_NUMBER() OVER (ORDER BY points DESC, team) AS rownum, COUNT(*) OVER () AS total FROM scores)`;

// Names, sizes, links and profile addresses for ranked rows. `team` is the key from MEMBERS.
const DETAILS = `SELECT r.team, r.points, r.place, r.total, t.slug AS team_slug, t.name AS team_name, pp.slug,
    (SELECT COUNT(*) FROM members x WHERE x.team = r.team) AS players,
    c.slug AS link, c.site,
    acc.id AS account_id, (SELECT name FROM attempts WHERE player = acc.player ORDER BY day DESC LIMIT 1) AS nickname,
    (SELECT SUM(score + 100) FROM attempts WHERE player = acc.player AND score IS NOT NULL) AS xp
  FROM rows r
  LEFT JOIN teams t ON r.team = 't:' || t.id
  LEFT JOIN accounts acc ON acc.id = CASE WHEN t.id IS NULL THEN substr(r.team, 3) ELSE t.owner END
  LEFT JOIN companies c ON c.owner = acc.id AND c.status = 'live' AND t.id IS NOT NULL
  LEFT JOIN player_pages pp ON pp.account_id = acc.id`;

// A row is a team only once it has more than one player. Anyone playing on their own shows as themselves, under their
// own team's name if they gave it one, and links to their profile.
async function shape(db, results) {
  const solo = row => !(row.team_slug && row.players > 1);
  // Solo rows link to the player's profile, which needs an address the first time it's shown.
  for (const row of results) if (solo(row) && row.account_id && !row.slug) {
    const page = {account_id: row.account_id, name: row.nickname};
    await slugsFor(db, [page]);
    row.slug = page.slug;
  }
  return results.map(row => {
    const {team, account_id, nickname, link, site, slug, team_slug, team_name, ...rest} = row;
    Object.assign(rest, destination(site));
    return solo(row)
      ? {...rest, kind: 'solo', name: team_name || nickname, profile: slug ?? null, link: link || null, ...(team_slug ? {slug: team_slug} : {})}
      : {...rest, kind: 'team', slug: team_slug, name: team_name, link: link || null};
  });
}

// The viewer's team key, or null for a guest.
export async function keyOf(db, account) {
  if (!account) return null;
  const row = await db.prepare(`SELECT m.team_id, o.id AS owned FROM accounts acc LEFT JOIN team_members m ON m.account_id = acc.id
    LEFT JOIN teams o ON o.owner = acc.id WHERE acc.id = ?`).bind(account.id).first();
  return row?.team_id ? 't:' + row.team_id : row?.owned ? 't:' + row.owned : 's:' + account.id;
}

// The top 20 is the same for everyone, so it is cached for a minute per period at each Cloudflare location.
async function top(db, since, today, fresh) {
  const cache = globalThis.caches?.default;
  const key = new Request(`https://teams.internal/${since}/${today}`);
  if (!fresh) {
    const hit = await cache?.match(key).catch(() => null);
    if (hit) return hit.json();
  }
  const {results} = await db.prepare(`WITH ${RANKED}, rows AS (SELECT * FROM ranked WHERE rownum <= 20)
    ${DETAILS} ORDER BY r.place, r.team`).bind(since, today).all();
  const rows = await shape(db, results);
  await cache?.put(key, Response.json(rows, {headers:{'Cache-Control':'max-age=60'}})).catch(() => {});
  return rows;
}

// One board for everyone. Guests aren't on it; they see the place their points would take.
export async function board(db, account, guestPlayer, since, today, fresh = false) {
  const key = await keyOf(db, account);
  const [rows, mine] = await Promise.all([
    top(db, since, today, fresh),
    key ? db.prepare(`WITH ${RANKED}, rows AS (SELECT * FROM ranked WHERE team = ?3) ${DETAILS}`).bind(since, today, key).all()
      .then(r => shape(db, r.results)) : [],
  ]);
  const own = mine[0] || null;
  let guest;
  if (!account && guestPlayer) {
    const points = await db.prepare('SELECT SUM(score) AS points FROM attempts WHERE player = ? AND day BETWEEN ? AND ? AND score IS NOT NULL')
      .bind(guestPlayer, since, today).first();
    if (points?.points != null) {
      const ahead = await db.prepare(`WITH ${RANKED} SELECT COUNT(*) AS n FROM ranked WHERE points > ?3`).bind(since, today, points.points).first();
      guest = {points: points.points, place: ahead.n + 1};
    }
  }
  // Matched by team or profile rather than kind: a cached row can still show the player on their own after someone
  // joined their team, or the other way round.
  const same = row => !!own && (!!row.slug && row.slug === own.slug || !!row.profile && row.profile === own.profile);
  return {rows: rows.map(row => ({...row, mine: same(row)})), mine: own, guest, size: TEAM_SIZE};
}

// Top teams with a live website, for the strip on the homepage and the start screen. Chosen from all ranked teams,
// not the cached top 20, which solo players can fill.
export async function linked(db, since, today) {
  const {results} = await db.prepare(`WITH ${RANKED}
    SELECT c.slug, c.site, t.name, r.place FROM ranked r JOIN teams t ON r.team = 't:' || t.id
    JOIN companies c ON c.owner = t.owner AND c.status = 'live'
    WHERE r.place <= 10 ORDER BY r.place, t.name LIMIT 10`).bind(since, today).all();
  return results.map(({site,...row}) => ({...row,...destination(site)}));
}

// A team's page: its standing, website and every player with their points in the period.
export async function team(db, account, slug, since, today) {
  if (typeof slug !== 'string' || !SLUG.test(slug)) fail('team', 404);
  const row = await db.prepare('SELECT id, slug, name, owner, created FROM teams WHERE slug = ?').bind(slug).first();
  if (!row) fail('team', 404);
  const key = 't:' + row.id;
  const [standing, players, company, viewer] = await Promise.all([
    db.prepare(`WITH ${RANKED} SELECT points, place FROM ranked WHERE team = ?3`).bind(since, today, key).first(),
    db.prepare(`WITH members AS (${MEMBERS})
      SELECT m.account_id, m.account_id = ?4 AS owner, pp.slug,
        (SELECT name FROM attempts WHERE player = m.player ORDER BY day DESC LIMIT 1) AS name,
        (SELECT COALESCE(SUM(score), 0) FROM attempts WHERE player = m.player AND score IS NOT NULL AND day BETWEEN MAX(?1, m.since) AND ?2) AS points,
        (SELECT SUM(score + 100) FROM attempts WHERE player = m.player AND score IS NOT NULL) AS xp
      FROM members m LEFT JOIN player_pages pp ON pp.account_id = m.account_id
      WHERE m.team = ?3 ORDER BY points DESC, name`).bind(since, today, key, row.owner).all(),
    db.prepare(`SELECT slug, site FROM companies WHERE owner = ? AND status = 'live'`).bind(row.owner).first(),
    keyOf(db, account),
  ]);
  await slugsFor(db, players.results);
  return {
    slug: row.slug, name: row.name, points: standing?.points ?? 0, place: standing?.place ?? null,
    players: players.results.map(({account_id, ...p}) => ({...p, owner: !!p.owner})),
    link: company?.slug ?? null, ...destination(company?.site), size: TEAM_SIZE,
    member: viewer === key, owner: !!account && account.id === row.owner,
  };
}

const clean = value => typeof value === 'string' ? value.normalize('NFKC').replace(/[\p{Cc}\p{Cf}]/gu, '').replace(/\s+/g, ' ').trim() : '';
const RUDE = /(?:admin|moderator|official|الادارة|مشرف|fuck|shit|كسم|شرموط)/iu;
export function teamName(value) {
  const name = clean(value);
  if (!/^[\p{L}\p{N}][\p{L}\p{N}\p{M} &'._-]{1,39}$/u.test(name) || RUDE.test(name.normalize('NFD').replace(/[\p{M}ـ _-]/gu, ''))) fail('team-name');
  return name;
}

// The viewer's own team, made on first use. A player on someone else's team has none of their own.
async function ensure(db, account, name) {
  const owned = await db.prepare('SELECT id, slug, name FROM teams WHERE owner = ?').bind(account.id).first();
  if (owned) return owned;
  if (await db.prepare('SELECT 1 FROM team_members WHERE account_id = ?').bind(account.id).first()) fail('member', 409);
  const id = crypto.randomUUID();
  let slug = slugify(name).replace(/^company$/, 'team');
  if (await db.prepare('SELECT 1 FROM teams WHERE slug = ?').bind(slug).first()) slug = `${slug}-${id.slice(0, 6)}`;
  // Joining a team in another tab meanwhile wins: the insert checks membership again.
  await db.prepare(`INSERT INTO teams(id, slug, owner, name, created) SELECT ?1, ?2, ?3, ?4, ?5
    WHERE NOT EXISTS (SELECT 1 FROM team_members WHERE account_id = ?3)`).bind(id, slug, account.id, name, Date.now()).run()
    .catch(error => { if (/UNIQUE/i.test(String(error?.message))) fail('stale', 409); throw error; });
  const made = await db.prepare('SELECT id, slug, name FROM teams WHERE owner = ?').bind(account.id).first();
  return made || fail('member', 409);
}

async function nickname(db, account) {
  const row = await db.prepare('SELECT name FROM attempts WHERE player = ? ORDER BY day DESC LIMIT 1').bind(account.player).first();
  // Only the game nickname is public; the Google name never names a team.
  return row?.name || '';
}

// What the Profile page shows about the viewer's team.
export async function myTeam(db, account) {
  const row = await db.prepare(`SELECT t.id, t.slug, t.name, t.owner = ?1 AS owner,
      (SELECT COUNT(*) FROM team_members m WHERE m.team_id = t.id) + 1 AS players
    FROM teams t WHERE t.owner = ?1 OR t.id = (SELECT team_id FROM team_members WHERE account_id = ?1)`).bind(account.id).first();
  if (!row) return {team: null, name: await nickname(db, account)};
  return {team: {slug: row.slug, name: row.name, owner: !!row.owner, players: row.players}, name: row.name};
}

export async function rename(db, account, data) {
  // Exported for saveCompany, which names the team after a website that was just saved.
  const name = teamName(data.name);
  const own = await ensure(db, account, name);
  await db.batch([
    db.prepare('UPDATE teams SET name = ? WHERE id = ? AND owner = ?').bind(name, own.id, account.id),
    // The website's label follows the team's name. A new name on a live website goes back to review, like any
    // other edit; `submitted` moves on so an admin's older snapshot is stale.
    db.prepare(`UPDATE companies SET name = ?1, submitted = MAX(?3, submitted + 1), reviewed = NULL,
        status = CASE WHEN status = 'live' THEN 'pending' ELSE status END
      WHERE owner = ?2 AND status != 'removed' AND name != ?1`).bind(name, account.id, Date.now()),
  ]);
  return myTeam(db, account);
}

// Makes sure the viewer has a team to invite people to and returns it.
export async function invite(db, account) {
  const nick = await nickname(db, account);
  let name;
  try { name = teamName(!nick ? 'Team' : nick.length < 2 ? `${nick} team` : nick); } catch { name = 'Team'; }
  await ensure(db, account, name);
  return myTeam(db, account);
}

const nextDay = day => new Date(Date.parse(day) + 86400000).toISOString().slice(0, 10);

// Joins a team. An owner whose team has other players keeps it; an owner alone gives up their own empty team.
export async function join(db, account, data, today) {
  if (typeof data.team !== 'string' || !SLUG.test(data.team)) fail('team', 404);
  const target = await db.prepare('SELECT id, owner FROM teams WHERE slug = ?').bind(data.team).first();
  if (!target) fail('team', 404);
  if (target.owner === account.id) return myTeam(db, account);
  const owned = await db.prepare(`SELECT id, (SELECT COUNT(*) FROM team_members WHERE team_id = teams.id) AS others
    FROM teams WHERE owner = ?`).bind(account.id).first();
  if (owned?.others) fail('owner', 409);
  // A team's website belongs to its owner, so a player with one keeps their team until they remove it.
  if (await db.prepare(`SELECT 1 FROM companies WHERE owner = ? AND status != 'removed'`).bind(account.id).first()) fail('website', 409);
  // Joining the team the player is already on keeps the day they first joined. The empty team goes only if it is
  // still empty, so a player who joins it meanwhile isn't left on a deleted team.
  await db.batch([
    // The empty team goes only while the target still exists and no website was saved meanwhile, so a failed
    // join leaves the player where they were.
    ...(owned ? [db.prepare(`DELETE FROM teams WHERE id = ?1 AND NOT EXISTS (SELECT 1 FROM team_members WHERE team_id = ?1)
      AND EXISTS (SELECT 1 FROM teams WHERE id = ?2)
      AND NOT EXISTS (SELECT 1 FROM companies WHERE owner = ?3 AND status != 'removed')`).bind(owned.id, target.id, account.id)] : []),
    db.prepare(`INSERT INTO team_members(account_id, team_id, since) SELECT ?1, ?2, ?3
      WHERE NOT EXISTS (SELECT 1 FROM teams WHERE owner = ?1) AND EXISTS (SELECT 1 FROM teams WHERE id = ?2)
        AND NOT EXISTS (SELECT 1 FROM companies WHERE owner = ?1 AND status != 'removed')
      ON CONFLICT(account_id) DO UPDATE SET team_id = excluded.team_id, since = excluded.since
      WHERE team_members.team_id != excluded.team_id`).bind(account.id, target.id, nextDay(today)),
  ]);
  const now = await db.prepare('SELECT team_id FROM team_members WHERE account_id = ?').bind(account.id).first();
  if (now?.team_id !== target.id) fail('owner', 409);
  return myTeam(db, account);
}

// Leaves the team the page showed. A switch made on another device meanwhile isn't undone by an older page.
export async function leave(db, account, data = {}) {
  const slug = typeof data.team === 'string' ? data.team : null;
  await db.prepare(`DELETE FROM team_members WHERE account_id = ?1
    AND (?2 IS NULL OR team_id = (SELECT id FROM teams WHERE slug = ?2))`).bind(account.id, slug).run();
  return myTeam(db, account);
}
