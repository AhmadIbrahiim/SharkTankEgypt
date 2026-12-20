CREATE TABLE IF NOT EXISTS challenges (
  day TEXT PRIMARY KEY,
  deck TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS attempts (
  day TEXT NOT NULL,
  player TEXT NOT NULL,
  name TEXT NOT NULL,
  revision INTEGER NOT NULL DEFAULT 0,
  state TEXT NOT NULL,
  score INTEGER CHECK (score BETWEEN 0 AND 4385),
  PRIMARY KEY (day, player)
);
CREATE INDEX IF NOT EXISTS history ON attempts(player, day);
CREATE TABLE IF NOT EXISTS accounts (
  id TEXT PRIMARY KEY,
  google_sub TEXT NOT NULL UNIQUE,
  player TEXT NOT NULL,
  name TEXT,
  email TEXT,
  created INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS account_players (
  player TEXT PRIMARY KEY,
  account_id TEXT NOT NULL REFERENCES accounts(id),
  linked INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS account_keys ON account_players(account_id);
CREATE UNIQUE INDEX IF NOT EXISTS account_player ON accounts(player);
-- Company links on the leaderboard. A link shows only while its status is 'live'.
CREATE TABLE IF NOT EXISTS companies (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  owner TEXT NOT NULL UNIQUE REFERENCES accounts(id),
  name TEXT NOT NULL,
  site TEXT NOT NULL,
  pitch TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('pending','live','refused','removed')),
  note TEXT,
  submitted INTEGER NOT NULL,
  reviewed INTEGER,
  reviewer TEXT
);
CREATE INDEX IF NOT EXISTS company_status ON companies(status, submitted);
CREATE TABLE IF NOT EXISTS profiles (
  account_id TEXT PRIMARY KEY REFERENCES accounts(id),
  company_id TEXT REFERENCES companies(id),
  role TEXT,
  updated INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS company_members ON profiles(company_id);
CREATE TABLE IF NOT EXISTS link_clicks (
  day TEXT NOT NULL,
  company_id TEXT NOT NULL REFERENCES companies(id),
  placement TEXT NOT NULL,
  count INTEGER NOT NULL,
  PRIMARY KEY (day, company_id, placement)
);
-- Google accounts allowed into /admin, by verified email. Add rows by hand in the D1 console; never commit them.
CREATE TABLE IF NOT EXISTS admins (
  email TEXT PRIMARY KEY COLLATE NOCASE
);
-- Public profile addresses (/p/<slug>), made on first use and kept when the nickname changes.
CREATE TABLE IF NOT EXISTS player_pages (
  account_id TEXT PRIMARY KEY REFERENCES accounts(id),
  slug TEXT NOT NULL UNIQUE,
  created INTEGER NOT NULL
);
-- Profile views per day and source. Only the owner sees them.
CREATE TABLE IF NOT EXISTS profile_views (
  day TEXT NOT NULL,
  account_id TEXT NOT NULL REFERENCES accounts(id),
  source TEXT NOT NULL,
  count INTEGER NOT NULL,
  PRIMARY KEY (day, account_id, source)
);
CREATE INDEX IF NOT EXISTS profile_views_owner ON profile_views(account_id, day);
-- A random salt for each day's visitor hashes. Deleted after two days with the hashes.
CREATE TABLE IF NOT EXISTS view_salts (
  day TEXT PRIMARY KEY,
  salt TEXT NOT NULL
);
-- Hashes of visitor + day + profile, so a visitor counts once a day. Deleted after two days.
CREATE TABLE IF NOT EXISTS profile_visitors (
  day TEXT NOT NULL,
  visitor TEXT NOT NULL,
  PRIMARY KEY (day, visitor)
);
CREATE TABLE IF NOT EXISTS reports (
  id TEXT PRIMARY KEY,
  account_id TEXT NOT NULL REFERENCES accounts(id),
  reporter TEXT NOT NULL,
  reason TEXT NOT NULL,
  created INTEGER NOT NULL,
  resolved INTEGER,
  UNIQUE (account_id, reporter)
);
CREATE INDEX IF NOT EXISTS open_reports ON reports(resolved, created);
-- Company leagues: the first day that counts for the company a player joined. Owners have no row, so all their
-- scores count for their own company.
CREATE TABLE IF NOT EXISTS league_joins (
  account_id TEXT PRIMARY KEY REFERENCES accounts(id),
  company_id TEXT NOT NULL REFERENCES companies(id),
  since TEXT NOT NULL
);
-- Teams: everyone on the board plays for one. A player with no row here (as owner) and none in team_members plays
-- as a team of one under their nickname. A team's website is its owner's company link.
CREATE TABLE IF NOT EXISTS teams (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  owner TEXT NOT NULL UNIQUE REFERENCES accounts(id),
  name TEXT NOT NULL,
  created INTEGER NOT NULL
);
-- Players on someone else's team, with the first day that counts for it. Owners have no row.
CREATE TABLE IF NOT EXISTS team_members (
  account_id TEXT PRIMARY KEY REFERENCES accounts(id),
  team_id TEXT NOT NULL REFERENCES teams(id),
  since TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS team_roster ON team_members(team_id);
