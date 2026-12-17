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
