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
