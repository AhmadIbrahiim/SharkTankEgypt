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
