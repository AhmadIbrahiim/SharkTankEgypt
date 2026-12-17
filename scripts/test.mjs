// Unit tests for shared logic (node scripts/test.mjs). Data and SEO checks live in check-data / audit-data / audit-seo.
import assert from 'node:assert/strict';
import { norm, matches } from '../src/search.mjs';

import { tierFor, tiers } from '../src/career.mjs';
import { career } from '../game-api/career.js';

// Arabic normalisation: hamza forms, taa marbuta, alef maqsura, diacritics, tatweel, Arabic-Indic digits.
assert.equal(norm('أحمد'), norm('احمد'));
assert.equal(norm('إيمان'), norm('ايمان'));
assert.equal(norm('شارك تانك مصرٌ'), 'شارك تانك مصر');
assert.equal(norm('قهوة'), norm('قهوه'));
assert.equal(norm('مستشفى'), norm('مستشفي'));
assert.equal(norm('ســـمـيـة'), 'سميه');
assert.equal(norm('الموسم ٤'), 'الموسم 4');
assert.equal(norm('Picolé'), 'picole');
const text = norm('Bar & Jar بار أند جار Food طعام Norhan Abaza نورهان أباظة Ahmed El Sewedy أحمد السويدي');
// Partial and multi-word, any order, either language.
assert.ok(matches(text, 'bar jar'));
assert.ok(matches(text, 'jar bar'));
assert.ok(matches(text, 'اباظه'));
assert.ok(matches(text, 'احمد السويدي'));
assert.ok(matches(text, 'sewedy food'));
assert.ok(matches(text, ''));
// One typo in a longer word is tolerated; unrelated words are not.
assert.ok(matches(text, 'norhn'));
assert.ok(matches(text, 'sewedi'));
assert.ok(!matches(text, 'jazz'));
assert.ok(!matches(text, 'bar pizza'));
assert.ok(!matches(text, 'xyzzy'));


for (const [i,[min]] of tiers.entries()) {
  assert.equal(tierFor(min),i);
  if (i) assert.equal(tierFor(min-1),i-1);
}
const rounds = Array.from({length:10}, (_,i) => ({
  day: '2026-12-' + (10+i), score: 4000, won: Number(i===0),
  state: JSON.stringify({hits:Array(10).fill(true), valuation:1, investor:2, fast:5}),
}));
const profile = career(rounds,'2026-12-19');
assert.equal(profile.xp,41000);
assert.deepEqual(profile.counts,{perfect:10,fast:5,valuation:10,chain:100,days:10,investor:20,wins:1,hits:100});
assert.deepEqual(profile.unlocked,['valuation','hits']);
assert.equal(career([rounds[0],rounds[2]],'2026-12-12').counts.days,1);
console.log('tests: ok');
