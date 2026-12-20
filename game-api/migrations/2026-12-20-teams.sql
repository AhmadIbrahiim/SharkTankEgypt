-- One-off: turns company leagues into teams. Run once on remote D1 after schema.sql, right before deploying the
-- Worker; league joins the old Worker records after this runs are not carried over. Don't run it again once the new
-- Worker is live.
-- Each company that isn't removed becomes a team with the same id, slug, owner and name.
INSERT OR IGNORE INTO teams(id, slug, owner, name, created)
  SELECT id, slug, owner, name, submitted FROM companies
  WHERE status != 'removed' AND owner NOT IN (SELECT account_id FROM team_members);
-- A join counts only while the player's profile still points at that company: a player who later saved (and maybe
-- removed) their own company had left the team.
INSERT OR IGNORE INTO team_members(account_id, team_id, since)
  SELECT j.account_id, j.company_id, j.since FROM league_joins j
  JOIN profiles p ON p.account_id = j.account_id AND p.company_id = j.company_id
  WHERE j.company_id IN (SELECT id FROM teams) AND j.account_id NOT IN (SELECT owner FROM teams);
-- league_joins and members' profiles.company_id stay as they were, so rolling the Worker back keeps the old leagues;
-- the new Worker only reads a company through its owner.
