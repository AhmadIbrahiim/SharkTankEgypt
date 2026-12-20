// Company links on the leaderboard: the unlock rule, the form, the review queue and the click-counting redirect.
const fail = (error, status = 400) => { throw Response.json({error}, {status}); };

export const UNLOCK_XP = 1000;
export const PLACEMENTS = ['board', 'strip', 'start', 'home', 'profile', 'league', 'hall'];
// Only marks an entry for a closer look in the review queue; it never blocks one.
const banned = /(?:\b(?:casino|poker|bet|betting|porn|xxx|sex|escort|crack|keygen|warez)\b|1xbet|gambl|onlyfans|loan-?shark)/i;

const clean = (value, max) => typeof value === 'string'
  ? value.normalize('NFKC').replace(/[\p{Cc}\p{Cf}]/gu, '').replace(/\s+/g, ' ').trim().slice(0, max + 1) : '';

export function website(value) {
  let text = clean(value, 200);
  if (text && !/^https?:\/\//i.test(text)) text = 'https://' + text;
  let url;
  try { url = new URL(text); } catch { return null; }
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.port) return null;
  // Allows punycode TLDs such as .مصر (xn--wgbh1c).
  if (!/^(?=.{4,253}$)([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+(?:[a-z]{2,63}|xn--[a-z0-9-]{1,59})$/i.test(url.hostname)) return null;
  url.hash = '';
  return url.href.length <= 200 ? url.href : null;
}

export function slugify(name) {
  const base = name.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\u0600-\u06ff]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40);
  return base || 'company';
}

export async function xpOf(db, player) {
  const row = await db.prepare('SELECT COALESCE(SUM(score + 100), 0) AS xp FROM attempts WHERE player = ? AND score IS NOT NULL').bind(player).first();
  return row.xp;
}

// What the owner sees about their own company, including why it was refused.
export async function mine(db, account) {
  const company = await db.prepare(`SELECT c.id, c.slug, c.name, c.site, c.pitch, c.status, c.note, c.submitted AS version, p.role
    FROM profiles p JOIN companies c ON c.id = p.company_id AND c.owner = p.account_id WHERE p.account_id = ?`).bind(account.id).first();
  // A player on someone else's team learns that adding their own company moves them off it.
  const team = company ? null : await db.prepare(`SELECT c.name FROM profiles p JOIN companies c ON c.id = p.company_id
    WHERE p.account_id = ? AND c.status = 'live'`).bind(account.id).first();
  return {xp: await xpOf(db, account.player), unlock: UNLOCK_XP, company: company || null, team: team?.name || null};
}

// An owner's edit, run as one batch. Exported so the tests can replay a race between two saves on plain SQLite.
export const EDIT_COMPANY = `UPDATE companies SET name=?, site=?, pitch=?, status='pending', note=?, submitted=?, reviewed=NULL
  WHERE id=? AND (CASE WHEN status='removed' THEN NULL ELSE submitted END) IS ?`;
export const EDIT_PROFILE = `INSERT INTO profiles(account_id, company_id, role, updated)
  SELECT ?1, ?2, ?3, ?4 WHERE changes() = 1
    AND EXISTS (SELECT 1 FROM companies WHERE id = ?2 AND submitted = ?4 AND status = 'pending')
  ON CONFLICT(account_id) DO UPDATE SET company_id=excluded.company_id, role=excluded.role, updated=excluded.updated`;

export async function saveCompany(db, account, data) {
  const {xp} = await mine(db, account);
  if (xp < UNLOCK_XP) fail('locked', 403);
  const name = clean(data.name, 40), role = clean(data.role, 40), pitch = clean(data.pitch, 90);
  const site = website(data.site);
  if (name.length < 2 || name.length > 40) fail('company-name');
  if (role.length > 40) fail('company-role');
  if (pitch.length < 10 || pitch.length > 90) fail('company-pitch');
  if (!site) fail('company-site');
  const now = Date.now();
  const flagged = banned.test(site) || banned.test(name) || banned.test(pitch);
  const owned = await db.prepare('SELECT id, submitted FROM companies WHERE owner = ?').bind(account.id).first();
  if (owned) {
    // Any change goes back to review, and the link stays hidden until it is approved again. `version` is the
    // `submitted` time the form was opened on (null for a removed company), so a form left open in another tab,
    // or under an account that has since changed, can't overwrite a newer save or bring back a removed company.
    const version = Number.isInteger(data.version) ? data.version : null;
    // `submitted` doubles as the admin's review token, so it must move on every save, even within one millisecond.
    const next = Math.max(now, owned.submitted + 1);
    // The profile row changes only when the company update just above it did (`changes()`), so a losing save
    // can't slip its role in under the winner's version.
    const [change] = await db.batch([
      db.prepare(EDIT_COMPANY).bind(name, site, pitch, flagged ? 'auto-flag' : null, next, owned.id, version),
      db.prepare(EDIT_PROFILE).bind(account.id, owned.id, role || null, next),
    ]);
    if (change.meta.changes !== 1) fail('stale', 409);
  } else {
    const id = crypto.randomUUID();
    let slug = slugify(name);
    if (await db.prepare('SELECT 1 FROM companies WHERE slug = ?').bind(slug).first()) slug = `${slug}-${id.slice(0, 6)}`;
    // Two first submissions racing on one slug or owner hit a UNIQUE constraint; the client can just try again.
    await db.batch([
      db.prepare(`INSERT INTO companies(id, slug, owner, name, site, pitch, status, note, submitted)
        VALUES(?,?,?,?,?,?,'pending',?,?)`).bind(id, slug, account.id, name, site, pitch, flagged ? 'auto-flag' : null, now),
      db.prepare(`INSERT INTO profiles(account_id, company_id, role, updated) VALUES(?,?,?,?)
        ON CONFLICT(account_id) DO UPDATE SET company_id=excluded.company_id, role=excluded.role, updated=excluded.updated`)
        .bind(account.id, id, role || null, now),
    ]).catch(error => { if (/UNIQUE/i.test(String(error?.message))) fail('stale', 409); throw error; });
  }
  return mine(db, account);
}

// Removes only the version the owner confirmed, so a stale confirmation can't withdraw a newer submission.
export async function removeCompany(db, account, data) {
  const owned = await db.prepare(`SELECT id FROM companies WHERE owner = ? AND status != 'removed'`).bind(account.id).first();
  if (!owned) return mine(db, account);
  const [change] = await db.batch([
    db.prepare(`UPDATE companies SET status='removed' WHERE id = ? AND submitted = ? AND status != 'removed'`).bind(owned.id, data.version),
    // Everyone on the team leaves with it, so bringing the company back later doesn't bring back its old members.
    db.prepare(`UPDATE profiles SET company_id = NULL WHERE company_id = ?1 AND EXISTS (SELECT 1 FROM companies WHERE id = ?1 AND status = 'removed')`)
      .bind(owned.id),
    db.prepare(`DELETE FROM league_joins WHERE company_id = ?1 AND EXISTS (SELECT 1 FROM companies WHERE id = ?1 AND status = 'removed')`)
      .bind(owned.id),
  ]);
  if (change.meta.changes !== 1) fail('stale', 409);
  return mine(db, account);
}

// Top companies on this week's board: each live company once, at its best player's place.
export async function strip(db, since, until) {
  const {results} = await db.prepare(`
    WITH totals AS (
      SELECT a.player, SUM(a.score) AS points FROM attempts a
      WHERE a.day BETWEEN ? AND ? AND a.score IS NOT NULL AND a.player LIKE 'account:%' GROUP BY a.player
    ), ranked AS (SELECT player, RANK() OVER (ORDER BY points DESC) AS place FROM totals)
    SELECT c.slug, c.name, MIN(r.place) AS place FROM ranked r
    JOIN accounts acc ON acc.player = r.player
    JOIN profiles p ON p.account_id = acc.id
    JOIN companies c ON c.id = p.company_id AND c.status = 'live'
    WHERE r.place <= 10 GROUP BY c.id ORDER BY place, c.name LIMIT 10
  `).bind(since, until).all();
  return results;
}

export async function go(db, slug, placement, day) {
  const company = await db.prepare(`SELECT id, site FROM companies WHERE slug = ? AND status = 'live'`).bind(slug).first();
  if (!company) return null;
  const from = PLACEMENTS.includes(placement) ? placement : 'other';
  // A failed count must not stop the visitor from reaching the site.
  await db.prepare(`INSERT INTO link_clicks(day, company_id, placement, count) VALUES(?,?,?,1)
    ON CONFLICT(day, company_id, placement) DO UPDATE SET count = count + 1`).bind(day, company.id, from).run()
    .catch(error => console.error('click count', error));
  return company.site;
}

// Admin: the person's verified Google email must be in the admins table.
export async function requireAdmin(db, account) {
  if (!account?.email) fail('admin', 403);
  const row = await db.prepare('SELECT 1 FROM admins WHERE email = ? COLLATE NOCASE').bind(account.email).first();
  if (!row) fail('admin', 403);
}

export async function adminOverview(db) {
  const [companies, players, clicks, reports] = await Promise.all([
    db.prepare(`SELECT c.id, c.slug, c.name, c.site, c.pitch, c.status, c.note, c.submitted, c.reviewed,
      a.name AS owner_name, a.email AS owner_email, p.role,
      (SELECT COUNT(*) FROM profiles q WHERE q.company_id = c.id) AS members,
      (SELECT COALESCE(SUM(count), 0) FROM link_clicks l WHERE l.company_id = c.id) AS clicks
      FROM companies c JOIN accounts a ON a.id = c.owner LEFT JOIN profiles p ON p.account_id = a.id
      ORDER BY c.status = 'pending' DESC, c.submitted DESC LIMIT 500`).all(),
    db.prepare(`SELECT a.id, a.name, a.email, a.created, c.name AS company, c.status AS company_status,
      (SELECT COALESCE(SUM(score + 100), 0) FROM attempts t WHERE t.player = a.player AND t.score IS NOT NULL) AS xp,
      (SELECT COUNT(*) FROM attempts t WHERE t.player = a.player AND t.score IS NOT NULL) AS games,
      (SELECT MAX(day) FROM attempts t WHERE t.player = a.player) AS last_played
      FROM accounts a LEFT JOIN profiles p ON p.account_id = a.id LEFT JOIN companies c ON c.id = p.company_id
      ORDER BY a.created DESC LIMIT 1000`).all(),
    db.prepare(`SELECT placement, SUM(count) AS count FROM link_clicks GROUP BY placement`).all(),
    db.prepare(`SELECT r.account_id, MAX(a.name) AS name, MAX(pp.slug) AS slug, MAX(c.name) AS company, MAX(c.status) AS company_status,
      COUNT(*) AS count, GROUP_CONCAT(r.reason) AS reasons, MIN(r.created) AS first, MAX(r.created) AS last
      FROM reports r JOIN accounts a ON a.id = r.account_id LEFT JOIN player_pages pp ON pp.account_id = r.account_id
      LEFT JOIN profiles p ON p.account_id = r.account_id LEFT JOIN companies c ON c.id = p.company_id
      WHERE r.resolved IS NULL GROUP BY r.account_id ORDER BY last DESC LIMIT 200`).all(),
  ]);
  return {companies: companies.results, players: players.results, clicks: clicks.results, reports: reports.results};
}

// Admin: a month's top signed-in players, the shortlist for the Hall of Fame, with the contact details needed to ask
// each one for consent. Points come only from finished daily challenges in that calendar month (Cairo dates).
export async function hall(db, data) {
  if (typeof data.month !== 'string' || !/^\d{4}-(0[1-9]|1[0-2])$/.test(data.month)) fail('month');
  const since = `${data.month}-01`, until = `${data.month}-31`;
  const [top, count] = await Promise.all([
    db.prepare(`WITH totals AS (
        SELECT player, SUM(score) AS points, COUNT(*) AS days, MAX(score) AS best FROM attempts
        WHERE day BETWEEN ?1 AND ?2 AND score IS NOT NULL AND player LIKE 'account:%' GROUP BY player
      )
      SELECT RANK() OVER (ORDER BY t.points DESC) AS place, t.points, t.days, t.best,
        (SELECT name FROM attempts WHERE player = t.player AND day BETWEEN ?1 AND ?2 AND score IS NOT NULL ORDER BY day DESC LIMIT 1) AS nickname,
        a.name AS google_name, a.email, pp.slug AS profile, c.name AS company, c.slug AS company_slug, c.status AS company_status
      FROM totals t JOIN accounts a ON a.player = t.player
      LEFT JOIN player_pages pp ON pp.account_id = a.id
      LEFT JOIN profiles p ON p.account_id = a.id
      LEFT JOIN companies c ON c.id = p.company_id AND c.owner = a.id
      ORDER BY t.points DESC, t.player LIMIT 10`).bind(since, until).all(),
    db.prepare(`SELECT COUNT(DISTINCT player) AS players FROM attempts WHERE day BETWEEN ? AND ? AND score IS NOT NULL
      AND player LIKE 'account:%'`).bind(since, until).first(),
  ]);
  return {month: data.month, players: count.players, top: top.results};
}

export async function review(db, account, data) {
  if (typeof data.id !== 'string' || !['live', 'refused', 'pending'].includes(data.status) || !Number.isInteger(data.submitted)
    || !(data.reviewed === null || Number.isInteger(data.reviewed))) fail('review');
  const note = clean(data.note, 200) || null;
  // `submitted` and `reviewed` pin the version the admin saw: an owner's edit or another admin's decision since
  // then makes this one stale.
  // The new `reviewed` is always above the old one, even within the same millisecond, so every decision changes it.
  // The decision and the closing of reports commit together. Moving a company back to the queue decides nothing, so
  // its reports stay open for the next look.
  const now = Date.now();
  const [change] = await db.batch([
    db.prepare(`UPDATE companies SET status = ?1, note = ?2, reviewed = MAX(?3, COALESCE(reviewed, 0) + 1),
      reviewer = ?4 WHERE id = ?5 AND submitted = ?6 AND reviewed IS ?7 AND status != 'removed'`)
      .bind(data.status, note, now, account.email, data.id, data.submitted, data.reviewed),
    // A decision on the company answers the reports on its owner's profile, the only profile that shows its link.
    db.prepare(`UPDATE reports SET resolved = ?1 WHERE changes() = 1 AND ?2 != 'pending' AND resolved IS NULL
      AND account_id = (SELECT owner FROM companies WHERE id = ?3)`).bind(now, data.status, data.id),
  ]);
  if (change.meta.changes !== 1) fail('stale', 409);
  return adminOverview(db);
}
