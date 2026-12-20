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
-- Members' profiles pointed at their team's company; the website now belongs to the owner only.
UPDATE profiles SET company_id = NULL
  WHERE company_id IS NOT NULL AND company_id NOT IN (SELECT id FROM companies WHERE owner = profiles.account_id);
