import { achievements } from '../src/career.mjs';

// Recompute from completed rounds so retries, refreshes and language switches never grant XP twice.
export function career(rounds, today) {
  let xp = 0, chain = 0, days = 0, previousDay;
  const counts = {perfect:0, fast:0, valuation:0, chain:0, days:0, investor:0, wins:0, hits:0};
  const unlocked = [];
  for (const {day,score,state,won} of rounds) {
    const {hits,fast=0,valuation=0,investor=0} = JSON.parse(state);
    const before = {...counts};
    xp += score + 100;
    const date = Date.parse(day);
    days = date - previousDay === 86400000 ? days+1 : 1;
    previousDay = date;
    counts.days = Math.max(counts.days,days);
    counts.wins += won;
    counts.fast = Math.max(counts.fast,fast);
    counts.valuation += valuation;
    counts.investor += investor;
    counts.perfect = Math.max(counts.perfect,hits.filter(Boolean).length);
    for (const hit of hits) {
      chain = hit ? chain+1 : 0;
      counts.hits += Number(hit);
      counts.chain = Math.max(counts.chain,chain);
    }
    if (day === today) {
      for (const [key,goal] of achievements) {
        if (before[key] < goal && counts[key] >= goal) unlocked.push(key);
      }
    }
  }
  return {xp, counts, unlocked};
}

export async function progress(db, player, today) {
  const {results} = await db.prepare(`
    SELECT day,score,state, (day < ? AND score > 0 AND NOT EXISTS (
      SELECT 1 FROM attempts other WHERE other.day = a.day AND other.score > a.score
    )) AS won FROM attempts a WHERE player=? AND score IS NOT NULL ORDER BY day
  `).bind(today,player).all();
  return career(results,today);
}
