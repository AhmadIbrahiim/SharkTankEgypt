-- One-off: turns company leagues into teams. Run once on remote D1 after schema.sql, before deploying the Worker.
-- Safe to run again: rows that exist are skipped.
INSERT OR IGNORE INTO teams(id, slug, owner, name, created)
  SELECT id, slug, owner, name, submitted FROM companies WHERE status != 'removed';
INSERT OR IGNORE INTO team_members(account_id, team_id, since)
  SELECT j.account_id, j.company_id, j.since FROM league_joins j
  WHERE j.company_id IN (SELECT id FROM teams) AND j.account_id NOT IN (SELECT owner FROM teams);
