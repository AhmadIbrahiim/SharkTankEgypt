var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// ../src/career.mjs
var achievements = [
  ["perfect", 10, "Perfect Pitch", "\u0627\u0644\u0639\u0644\u0627\u0645\u0629 \u0627\u0644\u0643\u0627\u0645\u0644\u0629", "Get all 10 right in one round.", "\u0623\u062C\u0628 \u0625\u062C\u0627\u0628\u0629 \u0635\u062D\u064A\u062D\u0629 \u0639\u0646 \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0639\u0634\u0631\u0629 \u0641\u064A \u062C\u0648\u0644\u0629 \u0648\u0627\u062D\u062F\u0629."],
  ["fast", 5, "Lightning Fast", "\u0628\u0633\u0631\u0639\u0629 \u0627\u0644\u0628\u0631\u0642", "Get 5 right in under 3 seconds each in one round.", "\u0623\u062C\u0628 5 \u0625\u062C\u0627\u0628\u0627\u062A \u0635\u062D\u064A\u062D\u0629 \u0641\u064A \u062C\u0648\u0644\u0629 \u0648\u0627\u062D\u062F\u0629\u060C \u0643\u0644 \u0645\u0646\u0647\u0627 \u0641\u064A \u0623\u0642\u0644 \u0645\u0646 3 \u062B\u0648\u0627\u0646\u064D."],
  ["valuation", 10, "Human Calculator", "\u062E\u0628\u064A\u0631 \u0627\u0644\u062A\u0642\u064A\u064A\u0645", "Solve 10 valuation questions.", "\u0627\u062C\u0645\u0639 10 \u0625\u062C\u0627\u0628\u0627\u062A \u0635\u062D\u064A\u062D\u0629 \u0641\u064A \u0623\u0633\u0626\u0644\u0629 \u062A\u0642\u064A\u064A\u0645 \u0627\u0644\u0634\u0631\u0643\u0627\u062A."],
  ["chain", 10, "On Fire", "\u0639\u0634\u0631\u0629 \u0639\u0644\u0649 \u0627\u0644\u062A\u0648\u0627\u0644\u064A", "Get 10 right in a row, even across rounds.", "\u0623\u062C\u0628 10 \u0625\u062C\u0627\u0628\u0627\u062A \u0635\u062D\u064A\u062D\u0629 \u0645\u062A\u062A\u0627\u0644\u064A\u0629\u060C \u062D\u062A\u0649 \u0644\u0648 \u0627\u0645\u062A\u062F\u062A \u0627\u0644\u0633\u0644\u0633\u0644\u0629 \u0625\u0644\u0649 \u0627\u0644\u062C\u0648\u0644\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629."],
  ["days", 7, "Regular Investor", "\u0623\u0633\u0628\u0648\u0639 \u0628\u0644\u0627 \u0627\u0646\u0642\u0637\u0627\u0639", "Finish 7 daily challenges on consecutive days.", "\u0623\u0643\u0645\u0644 \u0627\u0644\u062A\u062D\u062F\u064A \u0627\u0644\u064A\u0648\u0645\u064A 7 \u0623\u064A\u0627\u0645 \u0645\u062A\u062A\u0627\u0644\u064A\u0629."],
  ["investor", 25, "Shark Expert", "\u062E\u0628\u064A\u0631 \u0627\u0644\u0645\u0633\u062A\u062B\u0645\u0631\u064A\u0646", "Get 25 investor questions right.", "\u0627\u062C\u0645\u0639 25 \u0625\u062C\u0627\u0628\u0629 \u0635\u062D\u064A\u062D\u0629 \u0641\u064A \u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0645\u0633\u062A\u062B\u0645\u0631\u064A\u0646."],
  ["wins", 1, "Top of the Tank", "\u0635\u062F\u0627\u0631\u0629 \u0627\u0644\u064A\u0648\u0645", "Finish first with a positive score at Cairo midnight. Ties count.", "\u0643\u0646 \u0641\u064A \u0627\u0644\u0645\u0631\u0643\u0632 \u0627\u0644\u0623\u0648\u0644 \u0639\u0646\u062F \u0645\u0646\u062A\u0635\u0641 \u0627\u0644\u0644\u064A\u0644 \u0628\u062A\u0648\u0642\u064A\u062A \u0627\u0644\u0642\u0627\u0647\u0631\u0629\u060C \u0628\u0646\u062A\u064A\u062C\u0629 \u0623\u0643\u0628\u0631 \u0645\u0646 \u0635\u0641\u0631. \u0627\u0644\u062A\u0639\u0627\u062F\u0644 \u0639\u0644\u0649 \u0627\u0644\u0645\u0631\u0643\u0632 \u0627\u0644\u0623\u0648\u0644 \u064A\u0643\u0641\u064A."],
  ["hits", 100, "Century Club", "\u0646\u0627\u062F\u064A \u0627\u0644\u0645\u0626\u0629", "Reach 100 correct answers.", "\u0627\u062C\u0645\u0639 100 \u0625\u062C\u0627\u0628\u0629 \u0635\u062D\u064A\u062D\u0629."]
];

// career.js
function career(rounds, today) {
  let xp = 0, chain = 0, days = 0, previousDay;
  const counts = { perfect: 0, fast: 0, valuation: 0, chain: 0, days: 0, investor: 0, wins: 0, hits: 0 };
  const unlocked = [];
  for (const { day, score, state, won } of rounds) {
    const { hits, fast = 0, valuation = 0, investor = 0 } = JSON.parse(state);
    const before = { ...counts };
    xp += score + 100;
    const date = Date.parse(day);
    days = date - previousDay === 864e5 ? days + 1 : 1;
    previousDay = date;
    counts.days = Math.max(counts.days, days);
    counts.wins += won;
    counts.fast = Math.max(counts.fast, fast);
    counts.valuation += valuation;
    counts.investor += investor;
    counts.perfect = Math.max(counts.perfect, hits.filter(Boolean).length);
    for (const hit of hits) {
      chain = hit ? chain + 1 : 0;
      counts.hits += Number(hit);
      counts.chain = Math.max(counts.chain, chain);
    }
    if (day === today) {
      for (const [key, goal] of achievements) {
        if (before[key] < goal && counts[key] >= goal) unlocked.push(key);
      }
    }
  }
  return { xp, counts, unlocked };
}
__name(career, "career");
async function progress(db, player, today) {
  const { results } = await db.prepare(`
    SELECT day,score,state, (day < ? AND score > 0 AND NOT EXISTS (
      SELECT 1 FROM attempts other WHERE other.day = a.day AND other.score > a.score
    )) AS won FROM attempts a WHERE player=? AND score IS NOT NULL ORDER BY day
  `).bind(today, player).all();
  return career(results, today);
}
__name(progress, "progress");

// accounts.js
var fail = /* @__PURE__ */ __name((error, status = 400) => {
  throw Response.json({ error }, { status });
}, "fail");
var text = /* @__PURE__ */ __name((bytes) => new TextDecoder().decode(bytes), "text");
var base64url = /* @__PURE__ */ __name((s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4)), (c) => c.charCodeAt(0)), "base64url");
var cached;
var cachedUntil = 0;
async function googleKeys(env) {
  if (env.GOOGLE_JWKS) return JSON.parse(env.GOOGLE_JWKS).keys;
  if (Date.now() < cachedUntil) return cached;
  const response = await fetch("https://www.googleapis.com/oauth2/v3/certs");
  if (!response.ok) fail("auth", 503);
  const age = /max-age=(\d+)/.exec(response.headers.get("Cache-Control") || "");
  cached = (await response.json()).keys;
  cachedUntil = Date.now() + (age ? Number(age[1]) * 1e3 : 36e5);
  return cached;
}
__name(googleKeys, "googleKeys");
async function verifyGoogle(credential, env) {
  if (!env.GOOGLE_CLIENT_ID) fail("auth", 503);
  const parts = typeof credential === "string" ? credential.split(".") : [];
  if (parts.length !== 3) fail("credential");
  let header, claims, signature;
  try {
    header = JSON.parse(text(base64url(parts[0])));
    claims = JSON.parse(text(base64url(parts[1])));
    signature = base64url(parts[2]);
  } catch {
    fail("credential");
  }
  if (!header || typeof header !== "object" || !claims || typeof claims !== "object") fail("credential");
  const jwk = (await googleKeys(env)).find((k) => k.kid === header.kid);
  if (header.alg !== "RS256" || !jwk) fail("credential");
  const key = await crypto.subtle.importKey("jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
  const signed = await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, signature, new TextEncoder().encode(parts[0] + "." + parts[1]));
  if (!signed || claims.aud !== env.GOOGLE_CLIENT_ID || !["accounts.google.com", "https://accounts.google.com"].includes(claims.iss) || !(claims.exp * 1e3 > Date.now()) || typeof claims.sub !== "string" || !claims.sub) fail("credential");
  return claims;
}
__name(verifyGoogle, "verifyGoogle");
async function resolve(db, key) {
  return db.prepare(`SELECT a.id, a.player, a.name, a.email, a.google_sub FROM account_players k
    JOIN accounts a ON a.id = k.account_id WHERE k.player = ?`).bind(key).first();
}
__name(resolve, "resolve");
var publicAccount = /* @__PURE__ */ __name((account) => account && { name: account.name, email: account.email }, "publicAccount");
async function signIn(db, key, linked, claims) {
  if (linked) {
    if (linked.google_sub !== claims.sub) fail("linked", 409);
    return linked;
  }
  const name = typeof claims.name === "string" ? claims.name.slice(0, 80) : null;
  const email = claims.email_verified && typeof claims.email === "string" ? claims.email.slice(0, 254) : null;
  const now = Date.now();
  await db.prepare(`INSERT INTO accounts(id, google_sub, player, name, email, created) VALUES(?1,?2,'account:'||?1,?3,?4,?5)
    ON CONFLICT(google_sub) DO UPDATE SET name = excluded.name, email = excluded.email`).bind(crypto.randomUUID(), claims.sub, name, email, now).run();
  const account = await db.prepare("SELECT id, player FROM accounts WHERE google_sub = ?").bind(claims.sub).first();
  await db.batch([
    // Carry this browser's guest rounds into the account. On a day both played, the account's finished round stays,
    // so replaying on a fresh browser and signing in can't replace a score. A finished guest round replaces an
    // unfinished account round.
    db.prepare(`DELETE FROM attempts WHERE player = ?1 AND score IS NULL AND EXISTS (SELECT 1 FROM attempts b
      WHERE b.player = ?2 AND b.day = attempts.day AND b.score IS NOT NULL)`).bind(account.player, key),
    db.prepare("DELETE FROM attempts WHERE player = ?1 AND EXISTS (SELECT 1 FROM attempts b WHERE b.player = ?2 AND b.day = attempts.day)").bind(key, account.player),
    db.prepare("UPDATE attempts SET player = ? WHERE player = ?").bind(account.player, key),
    db.prepare("INSERT OR IGNORE INTO account_players(player, account_id, linked) VALUES(?,?,?)").bind(key, account.id, now)
  ]);
  const result = await resolve(db, key);
  if (result?.google_sub !== claims.sub) fail("linked", 409);
  return result;
}
__name(signIn, "signIn");
async function signOut(db, key) {
  await db.prepare("DELETE FROM account_players WHERE player = ?").bind(key).run();
}
__name(signOut, "signOut");

// ../src/quiz.ts
var questions = [
  {
    level: "easy",
    source: "/season/1/",
    topic: "show",
    correct: 1,
    en: {
      prompt: "What year did Shark Tank Egypt first air?",
      options: ["2021", "2023", "2024", "2025"],
      detail: "The first season aired in 2023 on CBC and WATCH IT."
    },
    ar: {
      prompt: "\u0641\u064A \u0623\u064A \u0639\u0627\u0645 \u0639\u064F\u0631\u0636 \u0627\u0644\u0645\u0648\u0633\u0645 \u0627\u0644\u0623\u0648\u0644 \u0645\u0646 \u0634\u0627\u0631\u0643 \u062A\u0627\u0646\u0643 \u0645\u0635\u0631\u061F",
      options: ["2021", "2023", "2024", "2025"],
      detail: "\u0639\u064F\u0631\u0636 \u0627\u0644\u0645\u0648\u0633\u0645 \u0627\u0644\u0623\u0648\u0644 \u0639\u0627\u0645 2023 \u0639\u0644\u0649 CBC \u0648WATCH IT."
    }
  },
  {
    level: "easy",
    source: "/evica/",
    topic: "pitch",
    correct: 2,
    en: {
      prompt: "What did Efika\u2019s robot clean?",
      options: ["Swimming pools", "Factory floors", "Solar panels", "High-rise windows"],
      detail: "Mohamed Mahmoud pitched a robot that cleans solar panels in Season 1."
    },
    ar: {
      prompt: "\u0645\u0627 \u0627\u0644\u0630\u064A \u0643\u0627\u0646 \u0631\u0648\u0628\u0648\u062A \u0625\u0641\u064A\u0643\u0627 \u0645\u0635\u0645\u0651\u0645\u064B\u0627 \u0644\u062A\u0646\u0638\u064A\u0641\u0647\u061F",
      options: ["\u062D\u0645\u0627\u0645\u0627\u062A \u0627\u0644\u0633\u0628\u0627\u062D\u0629", "\u0623\u0631\u0636\u064A\u0627\u062A \u0627\u0644\u0645\u0635\u0627\u0646\u0639", "\u0627\u0644\u0623\u0644\u0648\u0627\u062D \u0627\u0644\u0634\u0645\u0633\u064A\u0629", "\u0646\u0648\u0627\u0641\u0630 \u0627\u0644\u0645\u0628\u0627\u0646\u064A \u0627\u0644\u0634\u0627\u0647\u0642\u0629"],
      detail: "\u0639\u0631\u0636 \u0645\u062D\u0645\u062F \u0645\u062D\u0645\u0648\u062F \u0631\u0648\u0628\u0648\u062A\u064B\u0627 \u0644\u062A\u0646\u0638\u064A\u0641 \u0627\u0644\u0623\u0644\u0648\u0627\u062D \u0627\u0644\u0634\u0645\u0633\u064A\u0629 \u0641\u064A \u0627\u0644\u0645\u0648\u0633\u0645 \u0627\u0644\u0623\u0648\u0644."
    }
  },
  {
    level: "easy",
    source: "/interact/",
    topic: "pitch",
    correct: 0,
    en: {
      prompt: "What did Interact\u2019s device turn an ordinary display into?",
      options: ["An interactive screen", "A video camera", "A 3D projector", "A Wi-Fi router"],
      detail: "Interact pitched its device as an alternative to buying a smart board."
    },
    ar: {
      prompt: "\u0625\u0644\u0649 \u0645\u0627\u0630\u0627 \u064A\u062D\u0648\u0651\u0644 \u062C\u0647\u0627\u0632 \u0625\u0646\u062A\u0631\u0627\u0643\u062A \u0634\u0627\u0634\u0629 \u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u0639\u0627\u062F\u064A\u0629\u061F",
      options: ["\u0634\u0627\u0634\u0629 \u062A\u0641\u0627\u0639\u0644\u064A\u0629", "\u0643\u0627\u0645\u064A\u0631\u0627 \u0641\u064A\u062F\u064A\u0648", "\u062C\u0647\u0627\u0632 \u0639\u0631\u0636 \u062B\u0644\u0627\u062B\u064A \u0627\u0644\u0623\u0628\u0639\u0627\u062F", "\u0631\u0627\u0648\u062A\u0631 \u0648\u0627\u064A \u0641\u0627\u064A"],
      detail: "\u0642\u062F\u0651\u0645 \u0645\u0624\u0633\u0633\u0648 \u0625\u0646\u062A\u0631\u0627\u0643\u062A \u0627\u0644\u062C\u0647\u0627\u0632 \u0628\u062F\u064A\u0644\u064B\u0627 \u0639\u0646 \u0634\u0631\u0627\u0621 \u0633\u0628\u0648\u0631\u0629 \u0630\u0643\u064A\u0629."
    }
  },
  {
    level: "medium",
    source: "/al-ahram-cookware/",
    topic: "ask",
    correct: 3,
    en: {
      prompt: "How much did the founders behind Cookito ask for?",
      options: ["EGP 20 million", "EGP 40 million", "EGP 60 million", "EGP 80 million"],
      detail: "Mohamed and Mostafa El-Ashmawy asked for EGP 80 million for 30% of Al Ahram Cookware."
    },
    ar: {
      prompt: "\u0643\u0645 \u0637\u0644\u0628 \u0645\u0624\u0633\u0633\u0627 \xAB\u0643\u0648\u0643\u064A\u062A\u0648\xBB \u0645\u0646 \u0627\u0644\u0645\u0633\u062A\u062B\u0645\u0631\u064A\u0646\u061F",
      options: ["20 \u0645\u0644\u064A\u0648\u0646 \u062C\u0646\u064A\u0647", "40 \u0645\u0644\u064A\u0648\u0646 \u062C\u0646\u064A\u0647", "60 \u0645\u0644\u064A\u0648\u0646 \u062C\u0646\u064A\u0647", "80 \u0645\u0644\u064A\u0648\u0646 \u062C\u0646\u064A\u0647"],
      detail: "\u0637\u0644\u0628 \u0645\u062D\u0645\u062F \u0648\u0645\u0635\u0637\u0641\u0649 \u0627\u0644\u0639\u0634\u0645\u0627\u0648\u064A 80 \u0645\u0644\u064A\u0648\u0646 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 30% \u0645\u0646 \u0634\u0631\u0643\u0629 \u0627\u0644\u0623\u0647\u0631\u0627\u0645 \u0644\u0623\u0648\u0627\u0646\u064A \u0627\u0644\u0637\u0647\u064A."
    }
  },
  {
    level: "medium",
    source: "/tern-icecream/",
    topic: "show",
    correct: 1,
    en: {
      prompt: "Which guest shark was on the panel for Tern Ice Cream\u2019s pitch?",
      options: ["Mark Cuban", "Robert Herjavec", "Kevin O\u2019Leary", "Daymond John"],
      detail: "Robert Herjavec joined the Egyptian panel for the July 2025 specials. Tern pitched in the second episode."
    },
    ar: {
      prompt: "\u0645\u0646 \u0643\u0627\u0646 \u0636\u064A\u0641 \u0644\u062C\u0646\u0629 \u0627\u0644\u0645\u0633\u062A\u062B\u0645\u0631\u064A\u0646 \u0641\u064A \u062D\u0644\u0642\u0629 \u062A\u064A\u0631\u0646 \u0622\u064A\u0633 \u0643\u0631\u064A\u0645\u061F",
      options: ["\u0645\u0627\u0631\u0643 \u0643\u0648\u0628\u0627\u0646", "\u0631\u0648\u0628\u0631\u062A \u0647\u064A\u0631\u062C\u0627\u0641\u064A\u0643", "\u0643\u064A\u0641\u0646 \u0623\u0648\u0644\u064A\u0631\u064A", "\u062F\u0627\u064A\u0645\u0648\u0646\u062F \u062C\u0648\u0646"],
      detail: "\u0627\u0646\u0636\u0645 \u0631\u0648\u0628\u0631\u062A \u0647\u064A\u0631\u062C\u0627\u0641\u064A\u0643 \u0625\u0644\u0649 \u0627\u0644\u0644\u062C\u0646\u0629 \u0641\u064A \u062D\u0644\u0642\u0627\u062A \u064A\u0648\u0644\u064A\u0648 2025 \u0627\u0644\u062E\u0627\u0635\u0629. \u0642\u062F\u0651\u0645\u062A \u062A\u064A\u0631\u0646 \u0639\u0631\u0636\u0647\u0627 \u0641\u064A \u062B\u0627\u0646\u064A \u062A\u0644\u0643 \u0627\u0644\u062D\u0644\u0642\u0627\u062A."
    }
  },
  {
    level: "hard",
    source: "/game-guru/",
    topic: "pitch",
    correct: 0,
    en: {
      prompt: "Which game did Game Guru\u2019s founder mention in her pitch?",
      options: ["Backgammon", "Billiards", "Foosball", "Table tennis"],
      detail: "The founder showed a line of classic tabletop games, including backgammon, chess and dominoes."
    },
    ar: {
      prompt: "\u0623\u064A \u0644\u0639\u0628\u0629 \u0630\u0643\u0631\u062A\u0647\u0627 \u0645\u0624\u0633\u0633\u0629 \u062C\u064A\u0645 \u062C\u0648\u0631\u0648 \u0641\u064A \u0639\u0631\u0636\u0647\u0627\u061F",
      options: ["\u0627\u0644\u0637\u0627\u0648\u0644\u0629", "\u0627\u0644\u0628\u0644\u064A\u0627\u0631\u062F\u0648", "\u0627\u0644\u0628\u064A\u0628\u064A \u0641\u0648\u062A", "\u062A\u0646\u0633 \u0627\u0644\u0637\u0627\u0648\u0644\u0629"],
      detail: "\u0630\u0643\u0631\u062A \u0627\u0644\u0645\u0624\u0633\u0633\u0629 \u0627\u0644\u0637\u0627\u0648\u0644\u0629 \u0648\u0627\u0644\u0634\u0637\u0631\u0646\u062C \u0648\u0627\u0644\u062F\u0648\u0645\u064A\u0646\u0648 \u0636\u0645\u0646 \u0627\u0644\u0623\u0644\u0639\u0627\u0628 \u0627\u0644\u062A\u064A \u062A\u0635\u0646\u0639\u0647\u0627 \u062C\u064A\u0645 \u062C\u0648\u0631\u0648."
    }
  },
  {
    level: "hard",
    source: "/haxel/",
    topic: "deal",
    correct: 2,
    en: {
      prompt: "Which pair agreed to invest in running-shoe brand Haxel on air?",
      options: ["Dina Ghabbour and Hilda Louca", "Ayman Abbas and Abdallah Sallam", "Aya and Mounaz Abdel Raouf", "Mohamed Farouk and Ahmed Tarek Khalil"],
      detail: "Haxel reached an on-air agreement with Aya and Mounaz Abdel Raouf, the co-founders of OKHTEIN."
    },
    ar: {
      prompt: "\u0623\u064A\u0651 \u0645\u0633\u062A\u062B\u0645\u0631\u064A\u0646 \u0627\u062A\u0641\u0642\u0627 \u0645\u0639 \u0645\u0624\u0633\u0633\u064A \u0647\u0627\u0643\u0633\u0644 \u0644\u0623\u062D\u0630\u064A\u0629 \u0627\u0644\u062C\u0631\u064A \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C\u061F",
      options: ["\u062F\u064A\u0646\u0627 \u063A\u0628\u0648\u0631 \u0648\u0647\u064A\u0644\u062F\u0627 \u0644\u0648\u0642\u0627", "\u0623\u064A\u0645\u0646 \u0639\u0628\u0627\u0633 \u0648\u0639\u0628\u062F \u0627\u0644\u0644\u0647 \u0633\u0644\u0627\u0645", "\u0622\u064A\u0629 \u0648\u0645\u0648\u0646\u0627\u0632 \u0639\u0628\u062F \u0627\u0644\u0631\u0624\u0648\u0641", "\u0645\u062D\u0645\u062F \u0641\u0627\u0631\u0648\u0642 \u0648\u0623\u062D\u0645\u062F \u0637\u0627\u0631\u0642 \u062E\u0644\u064A\u0644"],
      detail: "\u0627\u062A\u0641\u0642 \u0645\u0624\u0633\u0633\u0627 \u0647\u0627\u0643\u0633\u0644 \u0639\u0644\u0649 \u0627\u0644\u0647\u0648\u0627\u0621 \u0645\u0639 \u0622\u064A\u0629 \u0648\u0645\u0648\u0646\u0627\u0632 \u0639\u0628\u062F \u0627\u0644\u0631\u0624\u0648\u0641\u060C \u0645\u0624\u0633\u0633\u062A\u064E\u064A \u0623\u062E\u062A\u064A\u0646."
    }
  },
  {
    level: "easy",
    source: "/fit-crumble/",
    topic: "pitch",
    correct: 3,
    en: {
      prompt: "What did Fit Crumble bring to the Tank?",
      options: ["Nut butter", "Protein shakes", "Granola bars", "Protein cookies"],
      detail: "The idea began with a protein cookie co-founder Sawsan Abdel Samie baked for Farah Zeidan."
    },
    ar: {
      prompt: "\u0645\u0627 \u0627\u0644\u0645\u0646\u062A\u062C \u0627\u0644\u0630\u064A \u0642\u062F\u0651\u0645\u062A\u0647 \u0641\u064A\u062A \u0643\u0631\u0627\u0645\u0628\u0644 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C\u061F",
      options: ["\u0632\u0628\u062F\u0629 \u0627\u0644\u0645\u0643\u0633\u0631\u0627\u062A", "\u0645\u0634\u0631\u0648\u0628\u0627\u062A \u0627\u0644\u0628\u0631\u0648\u062A\u064A\u0646", "\u0623\u0644\u0648\u0627\u062D \u0627\u0644\u062C\u0631\u0627\u0646\u0648\u0644\u0627", "\u0643\u0648\u0643\u064A\u0632 \u0627\u0644\u0628\u0631\u0648\u062A\u064A\u0646"],
      detail: "\u0628\u062F\u0623\u062A \u0627\u0644\u0641\u0643\u0631\u0629 \u0639\u0646\u062F\u0645\u0627 \u062E\u0628\u0632\u062A \u0633\u0648\u0633\u0646 \u0639\u0628\u062F \u0627\u0644\u0633\u0645\u064A\u0639 \u0643\u0648\u0643\u064A\u0632 \u0628\u0631\u0648\u062A\u064A\u0646 \u0644\u0634\u0631\u064A\u0643\u062A\u0647\u0627 \u0641\u0631\u062D \u0632\u064A\u062F\u0627\u0646."
    }
  },
  {
    level: "hard",
    source: "/sahahly/",
    topic: "investor",
    correct: 1,
    en: {
      prompt: "Whose offer did Sahahly\u2019s founders accept on the show?",
      options: ["Dina Ghabbour", "Ayman Abbas", "Ahmed Tarek Khalil", "Abdallah Sallam"],
      detail: "Three sharks made offers. Sahahly accepted Ayman Abbas\u2019s offer, which included cash and services."
    },
    ar: {
      prompt: "\u0645\u064E\u0646 \u0635\u0627\u062D\u0628 \u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u0630\u064A \u0642\u0628\u0644\u0647 \u0645\u0624\u0633\u0633\u0627 \u0635\u062D\u062D\u0644\u064A\u061F",
      options: ["\u062F\u064A\u0646\u0627 \u063A\u0628\u0648\u0631", "\u0623\u064A\u0645\u0646 \u0639\u0628\u0627\u0633", "\u0623\u062D\u0645\u062F \u0637\u0627\u0631\u0642 \u062E\u0644\u064A\u0644", "\u0639\u0628\u062F \u0627\u0644\u0644\u0647 \u0633\u0644\u0627\u0645"],
      detail: "\u062A\u0644\u0642\u0649 \u0627\u0644\u0645\u0624\u0633\u0633\u0627\u0646 \u062B\u0644\u0627\u062B\u0629 \u0639\u0631\u0648\u0636\u060C \u0648\u0642\u0628\u0644\u0627 \u0639\u0631\u0636 \u0623\u064A\u0645\u0646 \u0639\u0628\u0627\u0633 \u0627\u0644\u0630\u064A \u062C\u0645\u0639 \u0628\u064A\u0646 \u0645\u0628\u0644\u063A \u0646\u0642\u062F\u064A \u0648\u062E\u062F\u0645\u0627\u062A."
    }
  },
  {
    level: "medium",
    source: "/o2-volta/",
    topic: "deal",
    correct: 2,
    en: {
      prompt: "What stake did Mohamed Farouk ask for in his EGP 1 million offer to O2 Volta?",
      options: ["10%", "20%", "30%", "40%"],
      detail: "Farouk offered EGP 1 million for 30%. The founders had asked for EGP 500,000 for 10%."
    },
    ar: {
      prompt: "\u0639\u0631\u0636 \u0645\u062D\u0645\u062F \u0641\u0627\u0631\u0648\u0642 \u0645\u0644\u064A\u0648\u0646 \u062C\u0646\u064A\u0647 \u0639\u0644\u0649 \u0623\u0648 \u062A\u0648 \u0641\u0648\u0644\u062A\u0627. \u0643\u0645 \u0637\u0644\u0628 \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629\u061F",
      options: ["10%", "20%", "30%", "40%"],
      detail: "\u0639\u0631\u0636 \u0645\u062D\u0645\u062F \u0641\u0627\u0631\u0648\u0642 \u0645\u0644\u064A\u0648\u0646 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 30%\u060C \u0648\u0643\u0627\u0646 \u0627\u0644\u0645\u0624\u0633\u0633\u0648\u0646 \u0642\u062F \u0637\u0644\u0628\u0648\u0627 500,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 10%."
    }
  },
  {
    level: "easy",
    source: "/yumby/",
    topic: "pitch",
    correct: 2,
    en: {
      prompt: "What does the Yumby app help people find?",
      options: ["Hotels", "Gyms", "Restaurants", "Bookshops"],
      detail: "Yumby users save their favourite restaurants and share recommendations with friends."
    },
    ar: {
      prompt: "\u0639\u0645\u0651 \u064A\u0628\u062D\u062B \u0645\u0633\u062A\u062E\u062F\u0645\u0648 \u062A\u0637\u0628\u064A\u0642 \u064A\u0627\u0645\u0628\u064A\u061F",
      options: ["\u0627\u0644\u0641\u0646\u0627\u062F\u0642", "\u0627\u0644\u0635\u0627\u0644\u0627\u062A \u0627\u0644\u0631\u064A\u0627\u0636\u064A\u0629", "\u0627\u0644\u0645\u0637\u0627\u0639\u0645", "\u0627\u0644\u0645\u0643\u062A\u0628\u0627\u062A"],
      detail: "\u064A\u062D\u0641\u0638 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645\u0648\u0646 \u0639\u0644\u0649 \u064A\u0627\u0645\u0628\u064A \u0645\u0637\u0627\u0639\u0645\u0647\u0645 \u0627\u0644\u0645\u0641\u0636\u0644\u0629 \u0648\u064A\u062A\u0628\u0627\u062F\u0644\u0648\u0646 \u0627\u0644\u062A\u0631\u0634\u064A\u062D\u0627\u062A \u0645\u0639 \u0627\u0644\u0623\u0635\u062F\u0642\u0627\u0621."
    }
  },
  {
    level: "medium",
    source: "/habu-arts/",
    topic: "pitch",
    correct: 0,
    en: {
      prompt: "Where is the Habu Arts workshop?",
      options: ["Luxor", "Fayoum", "Aswan", "Alexandria"],
      detail: "The team makes home accessories by hand from white alabaster in Luxor."
    },
    ar: {
      prompt: "\u0623\u064A\u0646 \u062A\u0642\u0639 \u0648\u0631\u0634\u0629 \u0647\u0627\u0628\u0648 \u0622\u0631\u062A\u0633\u061F",
      options: ["\u0627\u0644\u0623\u0642\u0635\u0631", "\u0627\u0644\u0641\u064A\u0648\u0645", "\u0623\u0633\u0648\u0627\u0646", "\u0627\u0644\u0625\u0633\u0643\u0646\u062F\u0631\u064A\u0629"],
      detail: "\u064A\u0635\u0646\u0639 \u0641\u0631\u064A\u0642 \u0627\u0644\u0648\u0631\u0634\u0629 \u0641\u064A \u0627\u0644\u0623\u0642\u0635\u0631 \u0642\u0637\u0639 \u062F\u064A\u0643\u0648\u0631 \u0645\u0646\u0632\u0644\u064A\u0629 \u0645\u0646 \u0627\u0644\u0645\u0631\u0645\u0631 \u0627\u0644\u0623\u0628\u064A\u0636 \u064A\u062F\u0648\u064A\u064B\u0627."
    }
  },
  {
    level: "hard",
    source: "/life-snacks/",
    topic: "pitch",
    correct: 1,
    en: {
      prompt: "What stake did Life Snacks offer for EGP 30 million?",
      options: ["10%", "15%", "20%", "25%"],
      detail: "Life Snacks asked for EGP 30 million for 15% in the first special episode."
    },
    ar: {
      prompt: "\u0645\u0627 \u0627\u0644\u062D\u0635\u0629 \u0627\u0644\u062A\u064A \u0639\u0631\u0636\u062A\u0647\u0627 \u0644\u0627\u064A\u0641 \u0633\u0646\u0627\u0643\u0633 \u0645\u0642\u0627\u0628\u0644 30 \u0645\u0644\u064A\u0648\u0646 \u062C\u0646\u064A\u0647\u061F",
      options: ["10%", "15%", "20%", "25%"],
      detail: "\u0637\u0644\u0628\u062A \u0644\u0627\u064A\u0641 \u0633\u0646\u0627\u0643\u0633 30 \u0645\u0644\u064A\u0648\u0646 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 15% \u0641\u064A \u0623\u0648\u0644\u0649 \u0627\u0644\u062D\u0644\u0642\u0627\u062A \u0627\u0644\u062E\u0627\u0635\u0629."
    }
  },
  {
    level: "easy",
    source: "/masroufi/",
    topic: "pitch",
    correct: 3,
    en: {
      prompt: "Which of these does Masroofi offer?",
      options: ["Language practice", "Electric scooters", "Specialty coffee", "Prepaid cards"],
      detail: "Children use the card and a companion app to learn how to manage their allowance."
    },
    ar: {
      prompt: "\u0645\u0627\u0630\u0627 \u064A\u0642\u062F\u0651\u0645 \u0645\u0635\u0631\u0648\u0641\u064A\u061F",
      options: ["\u0645\u0645\u0627\u0631\u0633\u0629 \u0627\u0644\u0644\u063A\u0627\u062A", "\u0633\u0643\u0648\u062A\u0631\u0627\u062A \u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629", "\u0642\u0647\u0648\u0629 \u0645\u062E\u062A\u0635\u0629", "\u0628\u0637\u0627\u0642\u0627\u062A \u0645\u062F\u0641\u0648\u0639\u0629 \u0645\u0633\u0628\u0642\u064B\u0627"],
      detail: "\u064A\u062A\u0639\u0644\u0645 \u0627\u0644\u0623\u0637\u0641\u0627\u0644 \u0625\u062F\u0627\u0631\u0629 \u0645\u0635\u0631\u0648\u0641\u0647\u0645 \u0628\u0628\u0637\u0627\u0642\u0629 \u0648\u062A\u0637\u0628\u064A\u0642 \u0639\u0644\u0649 \u0627\u0644\u0647\u0627\u062A\u0641."
    }
  },
  {
    level: "easy",
    source: "/tutoro/",
    topic: "identify",
    correct: 2,
    en: {
      prompt: "Students get help from classmates who have already passed the same course. Can you name the business?",
      options: ["Amanleek", "Chug Up", "Tutoruu", "Polygon EV"],
      detail: "Tutoruu matches university students with tutors who know the course from experience."
    },
    ar: {
      prompt: "\u0623\u064A \u0645\u0646\u0635\u0629 \u062A\u0631\u0628\u0637 \u0627\u0644\u0637\u0627\u0644\u0628 \u0628\u0632\u0645\u0644\u0627\u0621 \u0633\u0628\u0642 \u0644\u0647\u0645 \u0627\u062C\u062A\u064A\u0627\u0632 \u0627\u0644\u0645\u0642\u0631\u0631 \u0646\u0641\u0633\u0647\u061F",
      options: ["\u0623\u0645\u0627\u0646\u0644\u064A\u0643", "\u062A\u0634\u0627\u062C \u0623\u0628", "\u062A\u0648\u062A\u0648\u0631\u0648", "\u0628\u0648\u0644\u064A\u062C\u0648\u0646 \u0625\u064A \u0641\u064A"],
      detail: "\u062A\u0631\u0628\u0637 \u062A\u0648\u062A\u0648\u0631\u0648 \u0627\u0644\u0637\u0627\u0644\u0628 \u0627\u0644\u062C\u0627\u0645\u0639\u064A \u0628\u0632\u0645\u064A\u0644 \u062F\u0631\u0633 \u0627\u0644\u0645\u0642\u0631\u0631 \u0646\u0641\u0633\u0647 \u0648\u0646\u062C\u062D \u0641\u064A\u0647."
    }
  },
  {
    level: "easy",
    source: "/bikado/",
    topic: "pitch",
    correct: 2,
    en: {
      prompt: "Which of these does Bikado offer?",
      options: ["AI website creation", "Milkshakes", "Language practice", "Ordering medicine"],
      detail: "The app gives children a chance to use the language they\u2019re learning in practical exercises."
    },
    ar: {
      prompt: "\u0645\u0627 \u0627\u0644\u062E\u062F\u0645\u0629 \u0627\u0644\u062A\u064A \u0642\u062F\u0651\u0645\u0647\u0627 \u0641\u0631\u064A\u0642 \u0628\u064A\u0643\u0627\u062F\u0648\u061F",
      options: ["\u0625\u0646\u0634\u0627\u0621 \u0645\u0648\u0627\u0642\u0639 \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A", "\u0645\u064A\u0644\u0643 \u0634\u064A\u0643", "\u0645\u0645\u0627\u0631\u0633\u0629 \u0627\u0644\u0644\u063A\u0627\u062A", "\u0637\u0644\u0628 \u0627\u0644\u0623\u062F\u0648\u064A\u0629"],
      detail: "\u064A\u062A\u062F\u0631\u0628 \u0627\u0644\u0623\u0637\u0641\u0627\u0644 \u0639\u0644\u0649 \u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u062A\u064A \u064A\u062A\u0639\u0644\u0645\u0648\u0646\u0647\u0627 \u0641\u064A \u062A\u0645\u0627\u0631\u064A\u0646 \u0639\u0645\u0644\u064A\u0629."
    }
  },
  {
    level: "easy",
    source: "/career-180/",
    topic: "identify",
    correct: 3,
    en: {
      prompt: "Young job seekers can get career advice and look for work on the same platform. Which startup fits this description?",
      options: ["Nuit Fragrances", "Goldabikia", "Pharmabill", "Career 180"],
      detail: "Career 180 combines job listings with career coaching for young people."
    },
    ar: {
      prompt: "\u0623\u064A \u0645\u0646\u0635\u0629 \u062A\u062C\u0645\u0639 \u0628\u064A\u0646 \u0627\u0644\u0625\u0631\u0634\u0627\u062F \u0627\u0644\u0645\u0647\u0646\u064A \u0648\u0627\u0644\u0628\u062D\u062B \u0639\u0646 \u0639\u0645\u0644 \u0644\u0644\u0634\u0628\u0627\u0628\u061F",
      options: ["\u0646\u0648\u064A \u0641\u0631\u0627\u062C\u0631\u0627\u0646\u0633\u0632", "\u062C\u0648\u0644\u062F\u0627\u0628\u064A\u0643\u064A\u0627", "\u0641\u0627\u0631\u0645\u0627\u0628\u064A\u0644", "\u0643\u0627\u0631\u064A\u0631 180"],
      detail: "\u062A\u062C\u0645\u0639 \u0643\u0627\u0631\u064A\u0631 180 \u0628\u064A\u0646 \u0641\u0631\u0635 \u0627\u0644\u0639\u0645\u0644 \u0648\u062C\u0644\u0633\u0627\u062A \u0627\u0644\u062A\u0648\u062C\u064A\u0647 \u0627\u0644\u0645\u0647\u0646\u064A \u0644\u0644\u0634\u0628\u0627\u0628."
    }
  },
  {
    level: "easy",
    source: "/skoolix/",
    topic: "pitch",
    correct: 2,
    en: {
      prompt: "What is Skoolix known for?",
      options: ["Digital business cards", "Motorcycle brake pads", "School management software", "Perfumes"],
      detail: "Teachers record attendance, set homework and share grades with families in one app."
    },
    ar: {
      prompt: "\u0645\u0627 \u0646\u0648\u0639 \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C \u0627\u0644\u0630\u064A \u0642\u062F\u0651\u0645\u0647 \u0641\u0631\u064A\u0642 \u0633\u0643\u0648\u0644\u064A\u0643\u0633\u061F",
      options: ["\u0628\u0637\u0627\u0642\u0627\u062A \u0623\u0639\u0645\u0627\u0644 \u0631\u0642\u0645\u064A\u0629", "\u062A\u064A\u0644 \u0641\u0631\u0627\u0645\u0644 \u0627\u0644\u062F\u0631\u0627\u062C\u0627\u062A \u0627\u0644\u0646\u0627\u0631\u064A\u0629", "\u0628\u0631\u0646\u0627\u0645\u062C \u0644\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0645\u062F\u0627\u0631\u0633", "\u0639\u0637\u0648\u0631"],
      detail: "\u064A\u0633\u062C\u0651\u0644 \u0627\u0644\u0645\u0639\u0644\u0645\u0648\u0646 \u0627\u0644\u062D\u0636\u0648\u0631 \u0648\u0627\u0644\u0648\u0627\u062C\u0628\u0627\u062A \u0648\u0627\u0644\u062F\u0631\u062C\u0627\u062A \u0648\u064A\u062A\u0627\u0628\u0639\u0647\u0627 \u0623\u0648\u0644\u064A\u0627\u0621 \u0627\u0644\u0623\u0645\u0648\u0631 \u0641\u064A \u062A\u0637\u0628\u064A\u0642 \u0648\u0627\u062D\u062F."
    }
  },
  {
    level: "easy",
    source: "/schoolz/",
    topic: "identify",
    correct: 1,
    en: {
      prompt: "The Cairo platform arranges rides for pupils on their way to school. Can you name the business?",
      options: ["Naydin", "Schoolz", "El Motaheda", "Nuit Fragrances"],
      detail: "Schoolz organises the school run. Drivers take pupils to school through the platform."
    },
    ar: {
      prompt: "\u0645\u0627 \u0627\u0633\u0645 \u0627\u0644\u0645\u0646\u0635\u0629 \u0627\u0644\u062A\u064A \u062A\u0646\u0638\u0651\u0645 \u0631\u062D\u0644\u0627\u062A \u0627\u0644\u062A\u0644\u0627\u0645\u064A\u0630 \u0625\u0644\u0649 \u0627\u0644\u0645\u062F\u0627\u0631\u0633 \u0645\u0646 \u0645\u0642\u0631\u0647\u0627 \u0641\u064A \u0627\u0644\u0642\u0627\u0647\u0631\u0629\u061F",
      options: ["\u0646\u0627\u064A\u062F\u064A\u0646", "\u0633\u0643\u0648\u0644\u0632", "\u0627\u0644\u0645\u062A\u062D\u062F\u0629", "\u0646\u0648\u064A \u0641\u0631\u0627\u062C\u0631\u0627\u0646\u0633\u0632"],
      detail: "\u062A\u062A\u0648\u0644\u0649 \u0633\u0643\u0648\u0644\u0632 \u062A\u0646\u0638\u064A\u0645 \u0631\u062D\u0644\u0627\u062A \u0627\u0644\u062A\u0644\u0627\u0645\u064A\u0630 \u0628\u064A\u0646 \u0627\u0644\u0628\u064A\u062A \u0648\u0627\u0644\u0645\u062F\u0631\u0633\u0629."
    }
  },
  {
    level: "easy",
    source: "/simple/",
    topic: "pitch",
    correct: 1,
    en: {
      prompt: "Which of these does Sympl offer?",
      options: ["Milkshakes", "Instalment payments", "University tutoring", "Conversational AI"],
      detail: "Shoppers can split a purchase into smaller payments at participating stores."
    },
    ar: {
      prompt: "\u0645\u0627 \u0627\u0644\u062E\u062F\u0645\u0629 \u0627\u0644\u062A\u064A \u064A\u0642\u062F\u0651\u0645\u0647\u0627 \u0633\u064A\u0645\u0628\u0644 \u0644\u0644\u0645\u062A\u0633\u0648\u0642\u064A\u0646\u061F",
      options: ["\u0645\u064A\u0644\u0643 \u0634\u064A\u0643", "\u0627\u0644\u062F\u0641\u0639 \u0639\u0644\u0649 \u0623\u0642\u0633\u0627\u0637", "\u062F\u0631\u0648\u0633 \u062C\u0627\u0645\u0639\u064A\u0629", "\u0645\u062D\u0627\u062F\u062B\u0627\u062A \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A"],
      detail: "\u064A\u0633\u062A\u0637\u064A\u0639 \u0627\u0644\u0645\u0634\u062A\u0631\u064A \u0633\u062F\u0627\u062F \u0642\u064A\u0645\u0629 \u0645\u0634\u062A\u0631\u064A\u0627\u062A\u0647 \u0639\u0644\u0649 \u062F\u0641\u0639\u0627\u062A \u0641\u064A \u0627\u0644\u0645\u062A\u0627\u062C\u0631 \u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629."
    }
  },
  {
    level: "easy",
    source: "/engine/",
    topic: "identify",
    correct: 2,
    en: {
      prompt: "The team reads genetic information from DNA samples. Can you name the business?",
      options: ["POV", "Horra", "Engine", "Sparemart"],
      detail: "Engine analyses DNA to read genetic information."
    },
    ar: {
      prompt: "\u0623\u064A \u0641\u0631\u064A\u0642 \u064A\u062D\u0644\u0651\u0644 \u0639\u064A\u0646\u0627\u062A \u0627\u0644\u062D\u0645\u0636 \u0627\u0644\u0646\u0648\u0648\u064A \u0644\u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0631\u0627\u062B\u064A\u0629\u061F",
      options: ["\u0628\u064A \u0623\u0648 \u0641\u064A", "\u062D\u0631\u0629", "\u0625\u0646\u062C\u064A\u0646", "\u0633\u0628\u064A\u0631 \u0645\u0627\u0631\u062A"],
      detail: "\u062A\u0642\u0631\u0623 \u0625\u0646\u062C\u064A\u0646 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0631\u0627\u062B\u064A\u0629 \u0645\u0646 \u062E\u0644\u0627\u0644 \u062A\u062D\u0644\u064A\u0644 \u0627\u0644\u062D\u0645\u0636 \u0627\u0644\u0646\u0648\u0648\u064A."
    }
  },
  {
    level: "easy",
    source: "/dark-solution/",
    topic: "pitch",
    correct: 1,
    en: {
      prompt: "What did Dark Solution pitch?",
      options: ["Perfumes", "Specialty coffee", "AI website creation", "Houseplants"],
      detail: "The brand runs its own roastery for coffee beans."
    },
    ar: {
      prompt: "\u0645\u0627\u0630\u0627 \u0642\u062F\u0651\u0645 \u0641\u0631\u064A\u0642 \u062F\u0627\u0631\u0643 \u0633\u0644\u064A\u0648\u0634\u0646 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C\u061F",
      options: ["\u0639\u0637\u0648\u0631", "\u0642\u0647\u0648\u0629 \u0645\u062E\u062A\u0635\u0629", "\u0625\u0646\u0634\u0627\u0621 \u0645\u0648\u0627\u0642\u0639 \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A", "\u0646\u0628\u0627\u062A\u0627\u062A \u0645\u0646\u0632\u0644\u064A\u0629"],
      detail: "\u062A\u062D\u0645\u0651\u0635 \u062F\u0627\u0631\u0643 \u0633\u0644\u064A\u0648\u0634\u0646 \u062D\u0628\u0648\u0628 \u0627\u0644\u0628\u0646 \u0641\u064A \u0645\u062D\u0645\u0635\u062A\u0647\u0627."
    }
  },
  {
    level: "easy",
    source: "/zero-sugar/",
    topic: "identify",
    correct: 1,
    en: {
      prompt: "The range includes ice cream and versions of traditional desserts made without sugar. Which startup fits this description?",
      options: ["DXwand", "Zero Sugar", "Career 180", "Scooby"],
      detail: "Zero Sugar makes sugar-free versions of familiar treats, including ice cream."
    },
    ar: {
      prompt: "\u0623\u064A \u0639\u0644\u0627\u0645\u0629 \u062A\u0628\u064A\u0639 \u0622\u064A\u0633 \u0643\u0631\u064A\u0645 \u0648\u062D\u0644\u0648\u064A\u0627\u062A \u062A\u0642\u0644\u064A\u062F\u064A\u0629 \u0645\u0646 \u062F\u0648\u0646 \u0633\u0643\u0631\u061F",
      options: ["\u062F\u064A \u0625\u0643\u0633 \u0648\u0627\u0646\u062F", "\u0632\u064A\u0631\u0648 \u0634\u0648\u062C\u0631", "\u0643\u0627\u0631\u064A\u0631 180", "\u0633\u0643\u0648\u0628\u064A"],
      detail: "\u062A\u0635\u0646\u0639 \u0632\u064A\u0631\u0648 \u0634\u0648\u062C\u0631 \u0622\u064A\u0633 \u0643\u0631\u064A\u0645 \u0648\u062D\u0644\u0648\u064A\u0627\u062A \u062A\u0642\u0644\u064A\u062F\u064A\u0629 \u062E\u0627\u0644\u064A\u0629 \u0645\u0646 \u0627\u0644\u0633\u0643\u0631."
    }
  },
  {
    level: "easy",
    source: "/pharmabill/",
    topic: "pitch",
    correct: 1,
    en: {
      prompt: "Which of these does Pharmabill offer?",
      options: ["Career guidance", "Ordering medicine", "Rubbish chutes", "AI website creation"],
      detail: "Pharmacies use the platform to reach medicine warehouses."
    },
    ar: {
      prompt: "\u0645\u0627 \u0627\u0644\u062E\u062F\u0645\u0629 \u0627\u0644\u062A\u064A \u064A\u0642\u062F\u0651\u0645\u0647\u0627 \u0641\u0627\u0631\u0645\u0627\u0628\u064A\u0644\u061F",
      options: ["\u0627\u0644\u0625\u0631\u0634\u0627\u062F \u0627\u0644\u0645\u0647\u0646\u064A", "\u0637\u0644\u0628 \u0627\u0644\u0623\u062F\u0648\u064A\u0629", "\u0623\u0646\u0627\u0628\u064A\u0628 \u0627\u0644\u0642\u0645\u0627\u0645\u0629", "\u0625\u0646\u0634\u0627\u0621 \u0645\u0648\u0627\u0642\u0639 \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A"],
      detail: "\u062A\u0631\u0628\u0637 \u0627\u0644\u0645\u0646\u0635\u0629 \u0627\u0644\u0635\u064A\u062F\u0644\u064A\u0627\u062A \u0628\u0645\u062E\u0627\u0632\u0646 \u0627\u0644\u0623\u062F\u0648\u064A\u0629."
    }
  },
  {
    level: "easy",
    source: "/el-motaheda/",
    topic: "identify",
    correct: 2,
    en: {
      prompt: "The factory makes brake pads for motorcycles in Egypt. Which startup fits this description?",
      options: ["Scooby", "Mystery Bag", "El Motaheda", "Amanleek"],
      detail: "El Motaheda manufactures the pads that press against a motorcycle\u2019s brake disc."
    },
    ar: {
      prompt: "\u0623\u064A \u0645\u0635\u0646\u0639 \u064A\u064F\u0646\u062A\u062C \u062A\u064A\u0644 \u0641\u0631\u0627\u0645\u0644 \u0627\u0644\u062F\u0631\u0627\u062C\u0627\u062A \u0627\u0644\u0646\u0627\u0631\u064A\u0629 \u0641\u064A \u0645\u0635\u0631\u061F",
      options: ["\u0633\u0643\u0648\u0628\u064A", "\u0645\u064A\u0633\u062A\u0631\u064A \u0628\u0627\u062C", "\u0627\u0644\u0645\u062A\u062D\u062F\u0629", "\u0623\u0645\u0627\u0646\u0644\u064A\u0643"],
      detail: "\u062A\u0646\u062A\u062C \u0627\u0644\u0645\u062A\u062D\u062F\u0629 \u0641\u064A \u0645\u0635\u0631 \u062A\u064A\u0644 \u0627\u0644\u0641\u0631\u0627\u0645\u0644 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0641\u064A \u0627\u0644\u062F\u0631\u0627\u062C\u0627\u062A \u0627\u0644\u0646\u0627\u0631\u064A\u0629."
    }
  },
  {
    level: "easy",
    source: "/metadoc/",
    topic: "pitch",
    correct: 3,
    en: {
      prompt: "Which of these does METADOC offer?",
      options: ["Meat from a cattle ranch", "Fried chicken", "Coffee oil", "Remote medical consultations"],
      detail: "Patients can speak to a doctor through a primary care app."
    },
    ar: {
      prompt: "\u0645\u0627\u0630\u0627 \u064A\u0642\u062F\u0651\u0645 \u062A\u0637\u0628\u064A\u0642 \u0645\u064A\u062A\u0627\u062F\u0648\u0643\u061F",
      options: ["\u0644\u062D\u0648\u0645 \u0645\u0646 \u0645\u0632\u0631\u0639\u0629 \u0645\u0627\u0634\u064A\u0629", "\u062F\u062C\u0627\u062C \u0645\u0642\u0644\u064A", "\u0632\u064A\u062A \u0627\u0644\u0642\u0647\u0648\u0629", "\u0627\u0633\u062A\u0634\u0627\u0631\u0627\u062A \u0637\u0628\u064A\u0629 \u0639\u0646 \u0628\u064F\u0639\u062F"],
      detail: "\u064A\u062A\u064A\u062D \u062A\u0637\u0628\u064A\u0642 \u0627\u0644\u0631\u0639\u0627\u064A\u0629 \u0627\u0644\u0623\u0648\u0644\u064A\u0629 \u0644\u0644\u0645\u0631\u064A\u0636 \u0627\u0633\u062A\u0634\u0627\u0631\u0629 \u0637\u0628\u064A\u0628 \u0639\u0628\u0631 \u0627\u0644\u0647\u0627\u062A\u0641."
    }
  },
  {
    level: "easy",
    source: "/halite-egypt/",
    topic: "identify",
    correct: 1,
    en: {
      prompt: "The team works with rock salt in Siwa Oasis. Can you name the business?",
      options: ["Tap", "Halite Egypt", "ProTile", "Amanleek"],
      detail: "Halite Egypt takes its name from halite, the mineral form of rock salt found in Siwa."
    },
    ar: {
      prompt: "\u0623\u064A \u0645\u0634\u0631\u0648\u0639 \u064A\u0639\u0645\u0644 \u0641\u064A \u0625\u0646\u062A\u0627\u062C \u0627\u0644\u0645\u0644\u062D \u0627\u0644\u0635\u062E\u0631\u064A \u0641\u064A \u0648\u0627\u062D\u0629 \u0633\u064A\u0648\u0629\u061F",
      options: ["\u062A\u0627\u0628", "\u0647\u0627\u0644\u064A\u062A \u0625\u064A\u062C\u064A\u0628\u062A", "\u0628\u0631\u0648\u062A\u0627\u064A\u0644", "\u0623\u0645\u0627\u0646\u0644\u064A\u0643"],
      detail: "\u064A\u0631\u062C\u0639 \u0627\u0633\u0645 \u0647\u0627\u0644\u064A\u062A \u0625\u064A\u062C\u064A\u0628\u062A \u0625\u0644\u0649 \u0627\u0644\u0647\u0627\u0644\u064A\u062A\u060C \u0648\u0647\u0648 \u0627\u0644\u0645\u0644\u062D \u0627\u0644\u0635\u062E\u0631\u064A \u0627\u0644\u0645\u0648\u062C\u0648\u062F \u0641\u064A \u0633\u064A\u0648\u0629."
    }
  },
  {
    level: "easy",
    source: "/tab/",
    topic: "pitch",
    correct: 0,
    en: {
      prompt: "What is Tap known for?",
      options: ["Digital business cards", "Prepaid cards", "Milkshakes", "Coding and robotics courses"],
      detail: "People can share contact details using a card, sticker or key ring."
    },
    ar: {
      prompt: "\u0645\u0627\u0630\u0627 \u0642\u062F\u0651\u0645 \u0641\u0631\u064A\u0642 \u062A\u0627\u0628 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C\u061F",
      options: ["\u0628\u0637\u0627\u0642\u0627\u062A \u0623\u0639\u0645\u0627\u0644 \u0631\u0642\u0645\u064A\u0629", "\u0628\u0637\u0627\u0642\u0627\u062A \u0645\u062F\u0641\u0648\u0639\u0629 \u0645\u0633\u0628\u0642\u064B\u0627", "\u0645\u064A\u0644\u0643 \u0634\u064A\u0643", "\u062F\u0631\u0648\u0633 \u0627\u0644\u0628\u0631\u0645\u062C\u0629 \u0648\u0627\u0644\u0631\u0648\u0628\u0648\u062A\u0627\u062A"],
      detail: "\u064A\u0645\u0643\u0646 \u062A\u0628\u0627\u062F\u0644 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0628\u0628\u0637\u0627\u0642\u0629 \u0623\u0648 \u0645\u0644\u0635\u0642 \u0623\u0648 \u0645\u064A\u062F\u0627\u0644\u064A\u0629 \u0645\u0641\u0627\u062A\u064A\u062D."
    }
  },
  {
    level: "easy",
    source: "/the-baby-garage/",
    topic: "identify",
    correct: 0,
    en: {
      prompt: "Parents can sell or donate baby gear their children have outgrown. Can you name the business?",
      options: ["The Baby Garage", "El Motaheda", "ProTile", "Amanleek"],
      detail: "The Baby Garage gives families a place to trade new and used baby supplies."
    },
    ar: {
      prompt: "\u0639\u0644\u0649 \u0623\u064A \u0645\u0646\u0635\u0629 \u064A\u0645\u0643\u0646 \u0644\u0644\u0623\u0647\u0644 \u0628\u064A\u0639 \u0645\u0633\u062A\u0644\u0632\u0645\u0627\u062A \u0623\u0637\u0641\u0627\u0644\u0647\u0645 \u0627\u0644\u0645\u0633\u062A\u0639\u0645\u0644\u0629 \u0623\u0648 \u0627\u0644\u062A\u0628\u0631\u0639 \u0628\u0647\u0627\u061F",
      options: ["\u0630\u0627 \u0628\u064A\u0628\u064A \u062C\u0631\u0627\u0686", "\u0627\u0644\u0645\u062A\u062D\u062F\u0629", "\u0628\u0631\u0648\u062A\u0627\u064A\u0644", "\u0623\u0645\u0627\u0646\u0644\u064A\u0643"],
      detail: "\u064A\u0639\u0631\u0636 \u0627\u0644\u0622\u0628\u0627\u0621 \u0648\u0627\u0644\u0623\u0645\u0647\u0627\u062A \u0639\u0644\u0649 \u0630\u0627 \u0628\u064A\u0628\u064A \u062C\u0631\u0627\u0686 \u0645\u0633\u062A\u0644\u0632\u0645\u0627\u062A \u0627\u0644\u0623\u0637\u0641\u0627\u0644 \u0627\u0644\u062C\u062F\u064A\u062F\u0629 \u0648\u0627\u0644\u0645\u0633\u062A\u0639\u0645\u0644\u0629."
    }
  },
  {
    level: "easy",
    source: "/dentolize/",
    topic: "pitch",
    correct: 3,
    en: {
      prompt: "What is Dentolize known for?",
      options: ["Perfumes", "A smart apiary", "Digital textile printing", "Dental clinic software"],
      detail: "Dentists manage their practices through the app and patients can book appointments."
    },
    ar: {
      prompt: "\u0645\u0627\u0630\u0627 \u064A\u0642\u062F\u0651\u0645 \u062F\u0646\u062A\u0648\u0644\u0627\u064A\u0632\u061F",
      options: ["\u0639\u0637\u0648\u0631", "\u0645\u0646\u062D\u0644 \u0630\u0643\u064A", "\u0627\u0644\u0637\u0628\u0627\u0639\u0629 \u0627\u0644\u0631\u0642\u0645\u064A\u0629 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0645\u0634\u0629", "\u0628\u0631\u0646\u0627\u0645\u062C \u0644\u0639\u064A\u0627\u062F\u0627\u062A \u0627\u0644\u0623\u0633\u0646\u0627\u0646"],
      detail: "\u064A\u062F\u064A\u0631 \u0623\u0637\u0628\u0627\u0621 \u0627\u0644\u0623\u0633\u0646\u0627\u0646 \u0639\u064A\u0627\u062F\u0627\u062A\u0647\u0645 \u0639\u0628\u0631 \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0648\u064A\u062D\u062C\u0632 \u0627\u0644\u0645\u0631\u0636\u0649 \u0645\u0648\u0627\u0639\u064A\u062F \u0627\u0644\u0643\u0634\u0641."
    }
  },
  {
    level: "easy",
    source: "/sparemart/",
    topic: "identify",
    correct: 0,
    en: {
      prompt: "The Cairo marketplace delivers replacement parts to car owners. Which startup fits this description?",
      options: ["Sparemart", "Kaynuna", "Lamarckii", "METADOC"],
      detail: "Sparemart is an online parts market for motorists in Egypt."
    },
    ar: {
      prompt: "\u0623\u064A \u0633\u0648\u0642 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0629 \u0641\u064A \u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u062A\u0648\u0635\u0644 \u0642\u0637\u0639 \u0627\u0644\u063A\u064A\u0627\u0631 \u0625\u0644\u0649 \u0623\u0635\u062D\u0627\u0628 \u0627\u0644\u0633\u064A\u0627\u0631\u0627\u062A\u061F",
      options: ["\u0633\u0628\u064A\u0631 \u0645\u0627\u0631\u062A", "\u0643\u064A\u0646\u0648\u0646\u0629", "\u0644\u0627\u0645\u0627\u0631\u0643\u064A", "\u0645\u064A\u062A\u0627\u062F\u0648\u0643"],
      detail: "\u0633\u0628\u064A\u0631 \u0645\u0627\u0631\u062A \u0633\u0648\u0642 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0629 \u0644\u0642\u0637\u0639 \u063A\u064A\u0627\u0631 \u0627\u0644\u0633\u064A\u0627\u0631\u0627\u062A \u062A\u0648\u0635\u0644 \u0627\u0644\u0637\u0644\u0628\u0627\u062A \u0625\u0644\u0649 \u0627\u0644\u0639\u0645\u064A\u0644."
    }
  },
  {
    level: "easy",
    source: "/lakanto/",
    topic: "pitch",
    correct: 2,
    en: {
      prompt: "What did LAKANTO pitch?",
      options: ["A smart apiary", "Facade tiles", "Monk fruit sweets", "Handbags and wallets"],
      detail: "The brand uses monk fruit extract to sweeten its sugar-free treats."
    },
    ar: {
      prompt: "\u0645\u0627\u0630\u0627 \u0642\u062F\u0651\u0645 \u0641\u0631\u064A\u0642 \u0644\u0627\u0643\u0627\u0646\u062A\u0648 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C\u061F",
      options: ["\u0645\u0646\u062D\u0644 \u0630\u0643\u064A", "\u0628\u0644\u0627\u0637 \u0644\u0644\u0648\u0627\u062C\u0647\u0627\u062A", "\u062D\u0644\u0648\u064A\u0627\u062A \u0628\u0641\u0627\u0643\u0647\u0629 \u0627\u0644\u0631\u0627\u0647\u0628", "\u062D\u0642\u0627\u0626\u0628 \u064A\u062F \u0648\u0645\u062D\u0627\u0641\u0638"],
      detail: "\u062A\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0639\u0644\u0627\u0645\u0629 \u062E\u0644\u0627\u0635\u0629 \u0641\u0627\u0643\u0647\u0629 \u0627\u0644\u0631\u0627\u0647\u0628 \u0644\u062A\u062D\u0644\u064A\u0629 \u0645\u0646\u062A\u062C\u0627\u062A\u0647\u0627 \u0627\u0644\u062E\u0627\u0644\u064A\u0629 \u0645\u0646 \u0627\u0644\u0633\u0643\u0631."
    }
  },
  {
    level: "easy",
    source: "/cleo-foods/",
    topic: "identify",
    correct: 0,
    en: {
      prompt: "The company sells flavoured rice cakes as an alternative to bread. Which startup fits this description?",
      options: ["Cleo Foods", "Tap", "Lamarckii", "Sparemart"],
      detail: "Cleo Foods sells rice cakes in several flavours as a substitute for bread."
    },
    ar: {
      prompt: "\u0623\u064A \u0639\u0644\u0627\u0645\u0629 \u062A\u0628\u064A\u0639 \u0643\u0639\u0643 \u0627\u0644\u0623\u0631\u0632 \u0628\u0646\u0643\u0647\u0627\u062A \u0645\u062E\u062A\u0644\u0641\u0629 \u0644\u064A\u0624\u0643\u0644 \u0628\u062F\u0644\u064B\u0627 \u0645\u0646 \u0627\u0644\u062E\u0628\u0632\u061F",
      options: ["\u0643\u0644\u064A\u0648 \u0641\u0648\u062F\u0632", "\u062A\u0627\u0628", "\u0644\u0627\u0645\u0627\u0631\u0643\u064A", "\u0633\u0628\u064A\u0631 \u0645\u0627\u0631\u062A"],
      detail: "\u062A\u0642\u062F\u0651\u0645 \u0643\u0644\u064A\u0648 \u0641\u0648\u062F\u0632 \u0643\u0639\u0643 \u0627\u0644\u0623\u0631\u0632 \u0628\u0646\u0643\u0647\u0627\u062A \u0645\u062E\u062A\u0644\u0641\u0629 \u0644\u0645\u0646 \u064A\u0628\u062D\u062B \u0639\u0646 \u0628\u062F\u064A\u0644 \u0644\u0644\u062E\u0628\u0632."
    }
  },
  {
    level: "easy",
    source: "/snugglez/",
    topic: "pitch",
    correct: 2,
    en: {
      prompt: "What did Snugglez pitch?",
      options: ["Digital business cards", "Instalment payments", "Wearable sleeping bags", "Date palm crafts"],
      detail: "Babies and toddlers wear the sleeping bags to bed."
    },
    ar: {
      prompt: "\u0645\u0627\u0630\u0627 \u0642\u062F\u0651\u0645 \u0641\u0631\u064A\u0642 \u0633\u0646\u0627\u062C\u0644\u0632 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C\u061F",
      options: ["\u0628\u0637\u0627\u0642\u0627\u062A \u0623\u0639\u0645\u0627\u0644 \u0631\u0642\u0645\u064A\u0629", "\u0627\u0644\u062F\u0641\u0639 \u0639\u0644\u0649 \u0623\u0642\u0633\u0627\u0637", "\u0623\u0643\u064A\u0627\u0633 \u0646\u0648\u0645 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u0627\u0631\u062A\u062F\u0627\u0621", "\u0645\u0634\u063A\u0648\u0644\u0627\u062A \u0645\u0646 \u0645\u062E\u0644\u0641\u0627\u062A \u0627\u0644\u0646\u062E\u064A\u0644"],
      detail: "\u0635\u0645\u0651\u0645 \u0627\u0644\u0641\u0631\u064A\u0642 \u0623\u0643\u064A\u0627\u0633 \u0646\u0648\u0645 \u064A\u0631\u062A\u062F\u064A\u0647\u0627 \u0627\u0644\u0631\u0636\u0651\u0639 \u0648\u0627\u0644\u0623\u0637\u0641\u0627\u0644 \u0627\u0644\u0635\u063A\u0627\u0631."
    }
  },
  {
    level: "easy",
    source: "/amanleek/",
    topic: "identify",
    correct: 3,
    en: {
      prompt: "Customers compare medical and car insurance quotes from different insurers. Can you name the business?",
      options: ["Gammbaz", "Wady Le3b", "METADOC", "Amanleek"],
      detail: "Amanleek is an online insurance broker for individuals and businesses."
    },
    ar: {
      prompt: "\u0623\u064A\u0646 \u064A\u0645\u0643\u0646 \u0644\u0644\u0639\u0645\u0644\u0627\u0621 \u0645\u0642\u0627\u0631\u0646\u0629 \u0639\u0631\u0648\u0636 \u0627\u0644\u062A\u0623\u0645\u064A\u0646 \u0627\u0644\u0637\u0628\u064A \u0648\u062A\u0623\u0645\u064A\u0646 \u0627\u0644\u0633\u064A\u0627\u0631\u0627\u062A \u0645\u0646 \u0639\u062F\u0629 \u0634\u0631\u0643\u0627\u062A\u061F",
      options: ["\u062C\u0627\u0645\u0628\u0627\u0632", "\u0648\u0627\u062F\u064A \u0644\u0639\u0628", "\u0645\u064A\u062A\u0627\u062F\u0648\u0643", "\u0623\u0645\u0627\u0646\u0644\u064A\u0643"],
      detail: "\u0623\u0645\u0627\u0646\u0644\u064A\u0643 \u0648\u0633\u064A\u0637 \u062A\u0623\u0645\u064A\u0646 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A \u064A\u062E\u062F\u0645 \u0627\u0644\u0623\u0641\u0631\u0627\u062F \u0648\u0627\u0644\u0634\u0631\u0643\u0627\u062A."
    }
  },
  {
    level: "easy",
    source: "/waymoure/",
    topic: "pitch",
    correct: 0,
    en: {
      prompt: "What is Waymoure known for?",
      options: ["Suitcases", "Dried meat snacks", "Custom-built cars", "Toothpaste"],
      detail: "The brand designs luggage to resist breakage during travel."
    },
    ar: {
      prompt: "\u0645\u0627 \u0627\u0644\u0645\u0646\u062A\u062C \u0627\u0644\u0630\u064A \u062A\u0635\u0645\u0651\u0645\u0647 \u0648\u0627\u064A\u0645\u0648\u0631\u061F",
      options: ["\u062D\u0642\u0627\u0626\u0628 \u0633\u0641\u0631", "\u0648\u062C\u0628\u0627\u062A \u0645\u0646 \u0627\u0644\u0644\u062D\u0645 \u0627\u0644\u0645\u062C\u0641\u0641", "\u0633\u064A\u0627\u0631\u0627\u062A \u062D\u0633\u0628 \u0627\u0644\u0637\u0644\u0628", "\u0645\u0639\u062C\u0648\u0646 \u0623\u0633\u0646\u0627\u0646"],
      detail: "\u062A\u0635\u0645\u0645 \u0627\u0644\u0639\u0644\u0627\u0645\u0629 \u062D\u0642\u0627\u0626\u0628 \u062A\u062A\u062D\u0645\u0644 \u0627\u0644\u0635\u062F\u0645\u0627\u062A \u0623\u062B\u0646\u0627\u0621 \u0627\u0644\u0633\u0641\u0631."
    }
  },
  {
    level: "easy",
    source: "/kaynuna/",
    topic: "identify",
    correct: 1,
    en: {
      prompt: "Shoppers choose indoor plants to suit the light and space in their homes. Which team made this pitch?",
      options: ["Dentolize", "Kaynuna", "Sparemart", "Nuit Fragrances"],
      detail: "Kaynuna helps first-time plant owners work out what will grow well indoors."
    },
    ar: {
      prompt: "\u0623\u064A \u0645\u0634\u0631\u0648\u0639 \u064A\u0633\u0627\u0639\u062F\u0643 \u0641\u064A \u0627\u062E\u062A\u064A\u0627\u0631 \u0646\u0628\u0627\u062A \u064A\u0646\u0627\u0633\u0628 \u0625\u0636\u0627\u0621\u0629 \u0628\u064A\u062A\u0643 \u0648\u0645\u0633\u0627\u062D\u062A\u0647\u061F",
      options: ["\u062F\u0646\u062A\u0648\u0644\u0627\u064A\u0632", "\u0643\u064A\u0646\u0648\u0646\u0629", "\u0633\u0628\u064A\u0631 \u0645\u0627\u0631\u062A", "\u0646\u0648\u064A \u0641\u0631\u0627\u062C\u0631\u0627\u0646\u0633\u0632"],
      detail: "\u062A\u0633\u0627\u0639\u062F \u0643\u064A\u0646\u0648\u0646\u0629 \u0645\u0646 \u064A\u0632\u0631\u0639 \u0644\u0623\u0648\u0644 \u0645\u0631\u0629 \u0639\u0644\u0649 \u0627\u062E\u062A\u064A\u0627\u0631 \u0646\u0628\u0627\u062A \u064A\u0646\u0627\u0633\u0628 \u0638\u0631\u0648\u0641 \u0628\u064A\u062A\u0647."
    }
  },
  {
    level: "easy",
    source: "/helpoo/",
    topic: "pitch",
    correct: 2,
    en: {
      prompt: "What is Helpoo known for?",
      options: ["Motorcycle brake pads", "Handmade soap", "Roadside assistance", "Car spare parts"],
      detail: "Drivers can request help through the app when their car breaks down."
    },
    ar: {
      prompt: "\u0645\u0627 \u0627\u0644\u062E\u062F\u0645\u0629 \u0627\u0644\u062A\u064A \u064A\u0642\u062F\u0651\u0645\u0647\u0627 \u0647\u064A\u0644\u0628\u0648\u061F",
      options: ["\u062A\u064A\u0644 \u0641\u0631\u0627\u0645\u0644 \u0627\u0644\u062F\u0631\u0627\u062C\u0627\u062A \u0627\u0644\u0646\u0627\u0631\u064A\u0629", "\u0635\u0627\u0628\u0648\u0646 \u0645\u0635\u0646\u0648\u0639 \u064A\u062F\u0648\u064A\u064B\u0627", "\u0627\u0644\u0645\u0633\u0627\u0639\u062F\u0629 \u0639\u0644\u0649 \u0627\u0644\u0637\u0631\u064A\u0642", "\u0642\u0637\u0639 \u063A\u064A\u0627\u0631 \u0627\u0644\u0633\u064A\u0627\u0631\u0627\u062A"],
      detail: "\u064A\u0637\u0644\u0628 \u0627\u0644\u0633\u0627\u0626\u0642 \u0627\u0644\u0645\u0633\u0627\u0639\u062F\u0629 \u0639\u0628\u0631 \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0625\u0630\u0627 \u062A\u0639\u0637\u0644\u062A \u0633\u064A\u0627\u0631\u062A\u0647 \u0639\u0644\u0649 \u0627\u0644\u0637\u0631\u064A\u0642."
    }
  },
  {
    level: "easy",
    source: "/mystery-bag/",
    topic: "identify",
    correct: 0,
    en: {
      prompt: "Restaurants put surplus food in bags for customers to collect. Can you name the business?",
      options: ["Mystery Bag", "Career 180", "Tutoruu", "Lamarckii"],
      detail: "Mystery Bag connects customers with restaurants that have food left over to sell."
    },
    ar: {
      prompt: "\u0623\u064A \u0645\u0634\u0631\u0648\u0639 \u064A\u062A\u064A\u062D \u0644\u0643 \u0634\u0631\u0627\u0621 \u0641\u0627\u0626\u0636 \u0637\u0639\u0627\u0645 \u0627\u0644\u0645\u0637\u0627\u0639\u0645 \u0641\u064A \u0623\u0643\u064A\u0627\u0633 \u062C\u0627\u0647\u0632\u0629 \u0644\u0644\u0627\u0633\u062A\u0644\u0627\u0645\u061F",
      options: ["\u0645\u064A\u0633\u062A\u0631\u064A \u0628\u0627\u062C", "\u0643\u0627\u0631\u064A\u0631 180", "\u062A\u0648\u062A\u0648\u0631\u0648", "\u0644\u0627\u0645\u0627\u0631\u0643\u064A"],
      detail: "\u062A\u0631\u0628\u0637 \u0645\u064A\u0633\u062A\u0631\u064A \u0628\u0627\u062C \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0628\u0645\u0637\u0627\u0639\u0645 \u0644\u062F\u064A\u0647\u0627 \u0641\u0627\u0626\u0636 \u0637\u0639\u0627\u0645 \u0645\u0639\u0631\u0648\u0636 \u0644\u0644\u0628\u064A\u0639."
    }
  },
  {
    level: "easy",
    source: "/carvizita/",
    topic: "pitch",
    correct: 1,
    en: {
      prompt: "Which of these does CarVizita offer?",
      options: ["University tutoring", "Mobile car maintenance", "Electric vehicle charging", "Meat from a cattle ranch"],
      detail: "Car owners book a technician to come to them instead of driving to a workshop."
    },
    ar: {
      prompt: "\u0623\u064A \u062E\u062F\u0645\u0629 \u064A\u0633\u062A\u0637\u064A\u0639 \u0635\u0627\u062D\u0628 \u0627\u0644\u0633\u064A\u0627\u0631\u0629 \u062D\u062C\u0632\u0647\u0627 \u0639\u0628\u0631 \u0643\u0627\u0631 \u0641\u064A\u0632\u064A\u062A\u0627\u061F",
      options: ["\u062F\u0631\u0648\u0633 \u062C\u0627\u0645\u0639\u064A\u0629", "\u0635\u064A\u0627\u0646\u0629 \u0633\u064A\u0627\u0631\u0627\u062A \u0645\u062A\u0646\u0642\u0644\u0629", "\u0634\u062D\u0646 \u0627\u0644\u0633\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629", "\u0644\u062D\u0648\u0645 \u0645\u0646 \u0645\u0632\u0631\u0639\u0629 \u0645\u0627\u0634\u064A\u0629"],
      detail: "\u064A\u062D\u062C\u0632 \u0635\u0627\u062D\u0628 \u0627\u0644\u0633\u064A\u0627\u0631\u0629 \u0632\u064A\u0627\u0631\u0629 \u0645\u0646 \u0627\u0644\u0641\u0646\u064A \u0639\u0628\u0631 \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0641\u062A\u062A\u0645 \u0627\u0644\u0635\u064A\u0627\u0646\u0629 \u0641\u064A \u0645\u0643\u0627\u0646 \u0627\u0644\u0633\u064A\u0627\u0631\u0629."
    }
  },
  {
    level: "easy",
    source: "/good-steel-chute/",
    topic: "identify",
    correct: 1,
    en: {
      prompt: "Residents can drop bags down a chute from their floor in an apartment building. Which team made this pitch?",
      options: ["DXwand", "Good Steel Chute Systems", "Bikado", "Chug Up"],
      detail: "Good Steel Chute Systems makes the chutes that carry rubbish down apartment buildings."
    },
    ar: {
      prompt: "\u0623\u064A \u0634\u0631\u0643\u0629 \u062A\u0635\u0646\u0639 \u0623\u0646\u0627\u0628\u064A\u0628 \u062A\u064F\u0644\u0642\u0649 \u0641\u064A\u0647\u0627 \u0623\u0643\u064A\u0627\u0633 \u0627\u0644\u0642\u0645\u0627\u0645\u0629 \u0645\u0646 \u0637\u0648\u0627\u0628\u0642 \u0627\u0644\u0639\u0645\u0627\u0631\u0627\u062A\u061F",
      options: ["\u062F\u064A \u0625\u0643\u0633 \u0648\u0627\u0646\u062F", "\u062C\u0648\u062F \u0633\u062A\u064A\u0644", "\u0628\u064A\u0643\u0627\u062F\u0648", "\u062A\u0634\u0627\u062C \u0623\u0628"],
      detail: "\u062A\u0635\u0646\u0639 \u062C\u0648\u062F \u0633\u062A\u064A\u0644 \u0623\u0646\u0627\u0628\u064A\u0628 \u064A\u0644\u0642\u064A \u0641\u064A\u0647\u0627 \u0627\u0644\u0633\u0643\u0627\u0646 \u0627\u0644\u0642\u0645\u0627\u0645\u0629 \u0645\u0646 \u0637\u0648\u0627\u0628\u0642\u0647\u0645 \u0641\u062A\u0646\u0632\u0644 \u0625\u0644\u0649 \u0623\u0633\u0641\u0644 \u0627\u0644\u0645\u0628\u0646\u0649."
    }
  },
  {
    level: "easy",
    source: "/goldabikia/",
    topic: "pitch",
    correct: 3,
    en: {
      prompt: "Which of these does Goldabikia offer?",
      options: ["University tutoring", "Insurance comparisons", "Dental clinic software", "Reused lithium batteries"],
      detail: "Used lithium cells go into units that store electricity."
    },
    ar: {
      prompt: "\u0645\u0627\u0630\u0627 \u064A\u0635\u0646\u0639 \u0641\u0631\u064A\u0642 \u062C\u0648\u0644\u062F\u0627\u0628\u064A\u0643\u064A\u0627\u061F",
      options: ["\u062F\u0631\u0648\u0633 \u062C\u0627\u0645\u0639\u064A\u0629", "\u0645\u0642\u0627\u0631\u0646\u0629 \u0639\u0631\u0648\u0636 \u0627\u0644\u062A\u0623\u0645\u064A\u0646", "\u0628\u0631\u0646\u0627\u0645\u062C \u0644\u0639\u064A\u0627\u062F\u0627\u062A \u0627\u0644\u0623\u0633\u0646\u0627\u0646", "\u0628\u0637\u0627\u0631\u064A\u0627\u062A \u0644\u064A\u062B\u064A\u0648\u0645 \u064A\u064F\u0639\u0627\u062F \u0627\u0633\u062A\u062E\u062F\u0627\u0645\u0647\u0627"],
      detail: "\u064A\u062C\u0645\u0639 \u0627\u0644\u0641\u0631\u064A\u0642 \u062E\u0644\u0627\u064A\u0627 \u0627\u0644\u0644\u064A\u062B\u064A\u0648\u0645 \u0627\u0644\u0645\u0633\u062A\u0639\u0645\u0644\u0629 \u0648\u064A\u0635\u0646\u0639 \u0645\u0646\u0647\u0627 \u0648\u062D\u062F\u0627\u062A \u0644\u062A\u062E\u0632\u064A\u0646 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0621."
    }
  },
  {
    level: "easy",
    source: "/churreto/",
    topic: "identify",
    correct: 1,
    en: {
      prompt: "The dessert is made from strips of dough fried until crisp, Spanish style. Which startup fits this description?",
      options: ["Good Steel Chute Systems", "Churrito", "Horra", "Tutoruu"],
      detail: "Churrito specialises in churros, the Spanish fried dough dessert."
    },
    ar: {
      prompt: "\u0623\u064A \u0645\u0634\u0631\u0648\u0639 \u064A\u0628\u064A\u0639 \u0623\u0635\u0627\u0628\u0639 \u0627\u0644\u0639\u062C\u064A\u0646 \u0627\u0644\u0645\u0642\u0644\u064A\u0629 \u0639\u0644\u0649 \u0627\u0644\u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A\u0629\u061F",
      options: ["\u062C\u0648\u062F \u0633\u062A\u064A\u0644", "\u062A\u0634\u0648\u0631\u064A\u062A\u0648", "\u062D\u0631\u0629", "\u062A\u0648\u062A\u0648\u0631\u0648"],
      detail: "\u062A\u062A\u062E\u0635\u0635 \u062A\u0634\u0648\u0631\u064A\u062A\u0648 \u0641\u064A \u062D\u0644\u0648\u0649 \u0627\u0644\u062A\u0634\u0648\u0631\u0648\u0632 \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A\u0629 \u0627\u0644\u0645\u0635\u0646\u0648\u0639\u0629 \u0645\u0646 \u0627\u0644\u0639\u062C\u064A\u0646 \u0627\u0644\u0645\u0642\u0644\u064A."
    }
  },
  {
    level: "easy",
    source: "/nile-naturals/",
    topic: "pitch",
    correct: 0,
    en: {
      prompt: "What did Nile Naturals pitch?",
      options: ["Handmade soap", "Dried meat snacks", "Electric vehicle charging", "University tutoring"],
      detail: "The family business makes natural soap by hand."
    },
    ar: {
      prompt: "\u0645\u0627\u0630\u0627 \u0642\u062F\u0651\u0645 \u0641\u0631\u064A\u0642 \u0646\u0627\u064A\u0644 \u0646\u0627\u062A\u0634\u0648\u0631\u0627\u0644\u0632 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C\u061F",
      options: ["\u0635\u0627\u0628\u0648\u0646 \u0645\u0635\u0646\u0648\u0639 \u064A\u062F\u0648\u064A\u064B\u0627", "\u0648\u062C\u0628\u0627\u062A \u0645\u0646 \u0627\u0644\u0644\u062D\u0645 \u0627\u0644\u0645\u062C\u0641\u0641", "\u0634\u062D\u0646 \u0627\u0644\u0633\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629", "\u062F\u0631\u0648\u0633 \u062C\u0627\u0645\u0639\u064A\u0629"],
      detail: "\u062A\u0634\u062A\u0631\u0643 \u0627\u0644\u0639\u0627\u0626\u0644\u0629 \u0641\u064A \u0635\u0646\u0639 \u0627\u0644\u0635\u0627\u0628\u0648\u0646 \u0627\u0644\u0637\u0628\u064A\u0639\u064A \u064A\u062F\u0648\u064A\u064B\u0627."
    }
  },
  {
    level: "easy",
    source: "/chug-up/",
    topic: "identify",
    correct: 2,
    en: {
      prompt: "The bottles use scented pods to change how plain water tastes. Which team made this pitch?",
      options: ["Scooby", "Horra", "Chug Up", "Lil Kitchen"],
      detail: "Chug Up pairs a water bottle with a scented pod so the aroma changes the experience of drinking."
    },
    ar: {
      prompt: "\u0645\u0646 \u0642\u062F\u0651\u0645 \u0632\u062C\u0627\u062C\u0629 \u0645\u0627\u0621 \u062A\u0633\u062A\u062E\u062F\u0645 \u0643\u0628\u0633\u0648\u0644\u0627\u062A \u0639\u0637\u0631\u064A\u0629 \u0644\u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u0625\u062D\u0633\u0627\u0633 \u0628\u0627\u0644\u0645\u0630\u0627\u0642\u061F",
      options: ["\u0633\u0643\u0648\u0628\u064A", "\u062D\u0631\u0629", "\u062A\u0634\u0627\u062C \u0623\u0628", "\u0644\u064A\u0644 \u0643\u064A\u062A\u0634\u0646"],
      detail: "\u0645\u0639 \u0643\u0644 \u0631\u0634\u0641\u0629 \u0645\u0646 \u0632\u062C\u0627\u062C\u0629 \u062A\u0634\u0627\u062C \u0623\u0628\u060C \u064A\u0634\u0645\u0651 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0631\u0627\u0626\u062D\u0629 \u0627\u0644\u0643\u0628\u0633\u0648\u0644\u0629 \u0627\u0644\u0639\u0637\u0631\u064A\u0629."
    }
  },
  {
    level: "easy",
    source: "/plume/",
    topic: "pitch",
    correct: 2,
    en: {
      prompt: "Which of these does Plume offer?",
      options: ["Houseplants", "Phone camera accessories", "Bedding", "Electric scooters"],
      detail: "A family workshop grew into a supplier of bed linen to hotels."
    },
    ar: {
      prompt: "\u0645\u0627 \u0627\u0644\u0645\u0646\u062A\u062C \u0627\u0644\u0630\u064A \u0639\u0631\u0636\u062A\u0647 \u0628\u0644\u0648\u0645 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C\u061F",
      options: ["\u0646\u0628\u0627\u062A\u0627\u062A \u0645\u0646\u0632\u0644\u064A\u0629", "\u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062A \u0644\u0644\u062A\u0635\u0648\u064A\u0631 \u0628\u0627\u0644\u0647\u0627\u062A\u0641", "\u0645\u0641\u0631\u0648\u0634\u0627\u062A \u0623\u0633\u0631\u0651\u0629", "\u0633\u0643\u0648\u062A\u0631\u0627\u062A \u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629"],
      detail: "\u0628\u062F\u0623\u062A \u0628\u0644\u0648\u0645 \u0641\u064A \u0648\u0631\u0634\u0629 \u0639\u0627\u0626\u0644\u064A\u0629\u060C \u062B\u0645 \u062A\u0648\u0633\u0639\u062A \u0641\u064A \u062A\u0648\u0631\u064A\u062F \u0645\u0641\u0631\u0648\u0634\u0627\u062A \u0627\u0644\u0623\u0633\u0631\u0651\u0629 \u0644\u0644\u0641\u0646\u0627\u062F\u0642."
    }
  },
  {
    level: "easy",
    source: "/lamarckii/",
    topic: "identify",
    correct: 2,
    en: {
      prompt: "The team uses technology to tackle the loss of bees from hives. Which team made this pitch?",
      options: ["Lil Kitchen", "Nile Naturals", "Lamarckii", "Good Steel Chute Systems"],
      detail: "Lamarckii pitched a smart apiary to help beekeepers monitor their hives."
    },
    ar: {
      prompt: "\u0623\u064A \u0641\u0631\u064A\u0642 \u0642\u062F\u0651\u0645 \u062A\u0642\u0646\u064A\u0629 \u0644\u0645\u0648\u0627\u062C\u0647\u0629 \u0627\u062E\u062A\u0641\u0627\u0621 \u0627\u0644\u0646\u062D\u0644 \u0645\u0646 \u0627\u0644\u062E\u0644\u0627\u064A\u0627\u061F",
      options: ["\u0644\u064A\u0644 \u0643\u064A\u062A\u0634\u0646", "\u0646\u0627\u064A\u0644 \u0646\u0627\u062A\u0634\u0648\u0631\u0627\u0644\u0632", "\u0644\u0627\u0645\u0627\u0631\u0643\u064A", "\u062C\u0648\u062F \u0633\u062A\u064A\u0644"],
      detail: "\u0639\u0631\u0636 \u0641\u0631\u064A\u0642 \u0644\u0627\u0645\u0627\u0631\u0643\u064A \u0645\u0646\u062D\u0644\u064B\u0627 \u0630\u0643\u064A\u064B\u0627 \u064A\u0633\u0627\u0639\u062F \u0627\u0644\u0646\u062D\u0651\u0627\u0644\u064A\u0646 \u0639\u0644\u0649 \u0645\u062A\u0627\u0628\u0639\u0629 \u0627\u0644\u062E\u0644\u0627\u064A\u0627."
    }
  },
  {
    level: "easy",
    source: "/jouzoor/",
    topic: "pitch",
    correct: 2,
    en: {
      prompt: "What did Jouzoor pitch?",
      options: ["Facade tiles", "Reused lithium batteries", "Date palm crafts", "Fried chicken"],
      detail: "Artisans turn discarded parts of date palms into bags and home decorations."
    },
    ar: {
      prompt: "\u0645\u0627\u0630\u0627 \u0642\u062F\u0651\u0645 \u0641\u0631\u064A\u0642 \u062C\u0630\u0648\u0631 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C\u061F",
      options: ["\u0628\u0644\u0627\u0637 \u0644\u0644\u0648\u0627\u062C\u0647\u0627\u062A", "\u0628\u0637\u0627\u0631\u064A\u0627\u062A \u0644\u064A\u062B\u064A\u0648\u0645 \u064A\u064F\u0639\u0627\u062F \u0627\u0633\u062A\u062E\u062F\u0627\u0645\u0647\u0627", "\u0645\u0634\u063A\u0648\u0644\u0627\u062A \u0645\u0646 \u0645\u062E\u0644\u0641\u0627\u062A \u0627\u0644\u0646\u062E\u064A\u0644", "\u062F\u062C\u0627\u062C \u0645\u0642\u0644\u064A"],
      detail: "\u064A\u0635\u0646\u0639 \u0627\u0644\u062D\u0631\u0641\u064A\u0648\u0646 \u062D\u0642\u0627\u0626\u0628 \u0648\u0642\u0637\u0639 \u062F\u064A\u0643\u0648\u0631 \u0645\u0646 \u0645\u062E\u0644\u0641\u0627\u062A \u0646\u062E\u064A\u0644 \u0627\u0644\u0628\u0644\u062D."
    }
  },
  {
    level: "easy",
    source: "/iron-mist/",
    topic: "identify",
    correct: 0,
    en: {
      prompt: "The spray is designed to smooth creases in clothes without an iron. Can you name the business?",
      options: ["Iron Mist", "Ami's Bakery", "Scooby", "Halite Egypt"],
      detail: "Iron Mist is a spray for clothes. Its makers pitch it as an alternative to ironing."
    },
    ar: {
      prompt: "\u0623\u064A \u0645\u0634\u0631\u0648\u0639 \u0642\u062F\u0651\u0645 \u0628\u062E\u0627\u062E\u064B\u0627 \u0644\u0641\u0631\u062F \u062A\u062C\u0627\u0639\u064A\u062F \u0627\u0644\u0645\u0644\u0627\u0628\u0633 \u0628\u062F\u0644\u064B\u0627 \u0645\u0646 \u0643\u064A\u0651\u0647\u0627\u061F",
      options: ["\u0623\u064A\u0631\u0648\u0646 \u0645\u064A\u0633\u062A", "\u0625\u064A\u0645\u064A\u0632 \u0628\u064A\u0643\u0631\u064A", "\u0633\u0643\u0648\u0628\u064A", "\u0647\u0627\u0644\u064A\u062A \u0625\u064A\u062C\u064A\u0628\u062A"],
      detail: "\u0642\u062F\u0651\u0645 \u0641\u0631\u064A\u0642 \u0623\u064A\u0631\u0648\u0646 \u0645\u064A\u0633\u062A \u0627\u0644\u0628\u062E\u0627\u062E \u0628\u062F\u064A\u0644\u064B\u0627 \u0644\u0643\u064A\u0651 \u0627\u0644\u0645\u0644\u0627\u0628\u0633."
    }
  },
  {
    level: "easy",
    source: "/amis-bakery/",
    topic: "pitch",
    correct: 2,
    en: {
      prompt: "Which of these does Ami's Bakery offer?",
      options: ["Perfumes", "Digital textile printing", "Cookie cakes", "Football match bookings"],
      detail: "Two sisters developed oversized cookies that several people can share."
    },
    ar: {
      prompt: "\u0645\u0627 \u0627\u0644\u0645\u0646\u062A\u062C \u0627\u0644\u0630\u064A \u0627\u0628\u062A\u0643\u0631\u062A\u0647 \u0625\u064A\u0645\u064A\u0632 \u0628\u064A\u0643\u0631\u064A\u061F",
      options: ["\u0639\u0637\u0648\u0631", "\u0627\u0644\u0637\u0628\u0627\u0639\u0629 \u0627\u0644\u0631\u0642\u0645\u064A\u0629 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0645\u0634\u0629", "\u0642\u0637\u0639 \u0643\u0648\u0643\u064A\u0632 \u0643\u0628\u064A\u0631\u0629", "\u062D\u062C\u0632 \u0623\u0645\u0627\u0643\u0646 \u0641\u064A \u0645\u0628\u0627\u0631\u064A\u0627\u062A \u0643\u0631\u0629 \u0627\u0644\u0642\u062F\u0645"],
      detail: "\u0627\u0628\u062A\u0643\u0631\u062A \u0623\u062E\u062A\u0627\u0646 \u0642\u0637\u0639 \u0643\u0648\u0643\u064A\u0632 \u0643\u0628\u064A\u0631\u0629 \u062A\u0643\u0641\u064A \u0643\u0644 \u0642\u0637\u0639\u0629 \u0645\u0646\u0647\u0627 \u0639\u062F\u0629 \u0623\u0634\u062E\u0627\u0635."
    }
  },
  {
    level: "easy",
    source: "/naydin/",
    topic: "identify",
    correct: 2,
    en: {
      prompt: "The brand sells toothpaste with fruit flavours. Can you name the business?",
      options: ["Shaghouf", "Career 180", "Naydin", "Churrito"],
      detail: "Naydin\u2019s toothpaste comes in fruit flavours. The company says it leaves out artificial colours."
    },
    ar: {
      prompt: "\u062A\u0628\u064A\u0639 \u0627\u0644\u0639\u0644\u0627\u0645\u0629 \u0645\u0639\u062C\u0648\u0646 \u0623\u0633\u0646\u0627\u0646 \u0628\u0646\u0643\u0647\u0627\u062A \u0627\u0644\u0641\u0627\u0643\u0647\u0629. \u0645\u0627 \u0627\u0633\u0645 \u0627\u0644\u0645\u0634\u0631\u0648\u0639\u061F",
      options: ["\u0634\u063A\u0648\u0641", "\u0643\u0627\u0631\u064A\u0631 180", "\u0646\u0627\u064A\u062F\u064A\u0646", "\u062A\u0634\u0648\u0631\u064A\u062A\u0648"],
      detail: "\u062A\u0642\u062F\u0645 \u0646\u0627\u064A\u062F\u064A\u0646 \u0645\u0639\u062C\u0648\u0646 \u0623\u0633\u0646\u0627\u0646 \u0628\u0646\u0643\u0647\u0627\u062A \u0627\u0644\u0641\u0627\u0643\u0647\u0629 \u0648\u062A\u0642\u0648\u0644 \u0625\u0646\u0647 \u062E\u0627\u0644\u064D \u0645\u0646 \u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u0635\u0646\u0627\u0639\u064A\u0629."
    }
  },
  {
    level: "easy",
    source: "/polygon-ev/",
    topic: "pitch",
    correct: 1,
    en: {
      prompt: "What is Polygon EV known for?",
      options: ["Language practice", "Electric vehicle charging", "Remote medical consultations", "Career guidance"],
      detail: "The company provides charging services for electric cars in New Cairo."
    },
    ar: {
      prompt: "\u0645\u0627 \u0627\u0644\u062E\u062F\u0645\u0629 \u0627\u0644\u062A\u064A \u062A\u0648\u0641\u0651\u0631\u0647\u0627 \u0628\u0648\u0644\u064A\u062C\u0648\u0646 \u0625\u064A \u0641\u064A\u061F",
      options: ["\u0645\u0645\u0627\u0631\u0633\u0629 \u0627\u0644\u0644\u063A\u0627\u062A", "\u0634\u062D\u0646 \u0627\u0644\u0633\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629", "\u0627\u0633\u062A\u0634\u0627\u0631\u0627\u062A \u0637\u0628\u064A\u0629 \u0639\u0646 \u0628\u064F\u0639\u062F", "\u0627\u0644\u0625\u0631\u0634\u0627\u062F \u0627\u0644\u0645\u0647\u0646\u064A"],
      detail: "\u062A\u0639\u0645\u0644 \u0627\u0644\u0634\u0631\u0643\u0629 \u0641\u064A \u0645\u062C\u0627\u0644 \u0634\u062D\u0646 \u0627\u0644\u0633\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0628\u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u062C\u062F\u064A\u062F\u0629."
    }
  },
  {
    level: "easy",
    source: "/protile/",
    topic: "identify",
    correct: 1,
    en: {
      prompt: "Scraps of marble and granite go into exterior tiles with an insulating layer. Which team made this pitch?",
      options: ["Pharmabill", "ProTile", "Lamarckii", "Dentolize"],
      detail: "ProTile combines recycled stone with insulation against heat and moisture."
    },
    ar: {
      prompt: "\u0623\u064A \u0641\u0631\u064A\u0642 \u0639\u0631\u0636 \u0628\u0644\u0627\u0637 \u0648\u0627\u062C\u0647\u0627\u062A \u0639\u0627\u0632\u0644\u064B\u0627 \u0645\u0635\u0646\u0648\u0639\u064B\u0627 \u0645\u0646 \u0628\u0642\u0627\u064A\u0627 \u0627\u0644\u0631\u062E\u0627\u0645 \u0648\u0627\u0644\u062C\u0631\u0627\u0646\u064A\u062A\u061F",
      options: ["\u0641\u0627\u0631\u0645\u0627\u0628\u064A\u0644", "\u0628\u0631\u0648\u062A\u0627\u064A\u0644", "\u0644\u0627\u0645\u0627\u0631\u0643\u064A", "\u062F\u0646\u062A\u0648\u0644\u0627\u064A\u0632"],
      detail: "\u062A\u062C\u0645\u0639 \u0628\u0631\u0648\u062A\u0627\u064A\u0644 \u0628\u064A\u0646 \u0645\u062E\u0644\u0641\u0627\u062A \u0627\u0644\u0623\u062D\u062C\u0627\u0631 \u0648\u0637\u0628\u0642\u0629 \u0639\u0627\u0632\u0644\u0629 \u0644\u0644\u062D\u0631\u0627\u0631\u0629 \u0648\u0627\u0644\u0631\u0637\u0648\u0628\u0629."
    }
  },
  {
    level: "easy",
    source: "/e-stebdal/",
    topic: "pitch",
    correct: 1,
    en: {
      prompt: "Which of these does E-stebdal offer?",
      options: ["Churros", "Returns and exchanges", "Rubbish chutes", "Meal tracking"],
      detail: "Customers submit return requests online for Shopify merchants to review."
    },
    ar: {
      prompt: "\u0645\u0627 \u0627\u0644\u0630\u064A \u064A\u062A\u0648\u0644\u0651\u0627\u0647 \u0625\u064A \u0627\u0633\u062A\u0628\u062F\u0627\u0644 \u0644\u0623\u0635\u062D\u0627\u0628 \u0627\u0644\u0645\u062A\u0627\u062C\u0631\u061F",
      options: ["\u062A\u0634\u0648\u0631\u0648\u0632", "\u0627\u0644\u0645\u0631\u062A\u062C\u0639\u0627\u062A \u0648\u0627\u0644\u0627\u0633\u062A\u0628\u062F\u0627\u0644", "\u0623\u0646\u0627\u0628\u064A\u0628 \u0627\u0644\u0642\u0645\u0627\u0645\u0629", "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u0648\u062C\u0628\u0627\u062A"],
      detail: "\u064A\u0631\u0633\u0644 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0637\u0644\u0628\u0627\u062A \u0627\u0644\u0625\u0631\u062C\u0627\u0639 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u064B\u0627 \u0644\u064A\u0631\u0627\u062C\u0639\u0647\u0627 \u0623\u0635\u062D\u0627\u0628 \u0645\u062A\u0627\u062C\u0631 \u0634\u0648\u0628\u064A\u0641\u0627\u064A."
    }
  },
  {
    level: "easy",
    source: "/wady-le3b/",
    topic: "identify",
    correct: 2,
    en: {
      prompt: "An amateur player can book one spot in a match without putting a team together. Which startup fits this description?",
      options: ["Halite Egypt", "El Motaheda", "Wady Le3b", "Naydin"],
      detail: "Wady Le3b sells places in organised amateur football matches in Cairo."
    },
    ar: {
      prompt: "\u0639\u0644\u0649 \u0623\u064A \u0645\u0646\u0635\u0629 \u064A\u0645\u0643\u0646\u0643 \u062D\u062C\u0632 \u0645\u0643\u0627\u0646 \u0641\u064A \u0645\u0628\u0627\u0631\u0627\u0629 \u0644\u0644\u0647\u0648\u0627\u0629 \u0645\u0646 \u062F\u0648\u0646 \u0623\u0646 \u062A\u062C\u0645\u0639 \u0641\u0631\u064A\u0642\u064B\u0627 \u0643\u0627\u0645\u0644\u064B\u0627\u061F",
      options: ["\u0647\u0627\u0644\u064A\u062A \u0625\u064A\u062C\u064A\u0628\u062A", "\u0627\u0644\u0645\u062A\u062D\u062F\u0629", "\u0648\u0627\u062F\u064A \u0644\u0639\u0628", "\u0646\u0627\u064A\u062F\u064A\u0646"],
      detail: "\u064A\u0645\u0643\u0646 \u0644\u0644\u0627\u0639\u0628 \u0623\u0646 \u064A\u062D\u062C\u0632 \u0644\u0646\u0641\u0633\u0647 \u0645\u0643\u0627\u0646\u064B\u0627 \u0641\u064A \u0625\u062D\u062F\u0649 \u0645\u0628\u0627\u0631\u064A\u0627\u062A \u0643\u0631\u0629 \u0627\u0644\u0642\u062F\u0645 \u0644\u0644\u0647\u0648\u0627\u0629 \u0627\u0644\u062A\u064A \u064A\u0639\u0631\u0636\u0647\u0627 \u0648\u0627\u062F\u064A \u0644\u0639\u0628 \u0641\u064A \u0627\u0644\u0642\u0627\u0647\u0631\u0629."
    }
  },
  {
    level: "easy",
    source: "/dtx/",
    topic: "pitch",
    correct: 3,
    en: {
      prompt: "Which of these does DTX offer?",
      options: ["A smart apiary", "Conversational AI", "Ordering medicine", "Digital textile printing"],
      detail: "Customers send in designs to print on natural or synthetic fabrics."
    },
    ar: {
      prompt: "\u0645\u0627 \u0627\u0644\u062E\u062F\u0645\u0629 \u0627\u0644\u062A\u064A \u064A\u0642\u062F\u0651\u0645\u0647\u0627 \u062F\u064A \u062A\u064A \u0625\u0643\u0633\u061F",
      options: ["\u0645\u0646\u062D\u0644 \u0630\u0643\u064A", "\u0645\u062D\u0627\u062F\u062B\u0627\u062A \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A", "\u0637\u0644\u0628 \u0627\u0644\u0623\u062F\u0648\u064A\u0629", "\u0627\u0644\u0637\u0628\u0627\u0639\u0629 \u0627\u0644\u0631\u0642\u0645\u064A\u0629 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0645\u0634\u0629"],
      detail: "\u064A\u0631\u0633\u0644 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u062A\u0635\u0645\u064A\u0645\u0627\u062A\u0647\u0645 \u0644\u0637\u0628\u0627\u0639\u062A\u0647\u0627 \u0639\u0644\u0649 \u0623\u0642\u0645\u0634\u0629 \u0637\u0628\u064A\u0639\u064A\u0629 \u0623\u0648 \u0635\u0646\u0627\u0639\u064A\u0629."
    }
  },
  {
    level: "easy",
    source: "/vooo/",
    topic: "identify",
    correct: 1,
    en: {
      prompt: "Shop owners can call a courier for a single order without hiring delivery staff. Which team made this pitch?",
      options: ["Amanleek", "Vooo", "Lil Kitchen", "Masroofi"],
      detail: "Vooo lets shops arrange delivery one order at a time."
    },
    ar: {
      prompt: "\u0623\u064A \u062A\u0637\u0628\u064A\u0642 \u064A\u062A\u064A\u062D \u0644\u0635\u0627\u062D\u0628 \u0627\u0644\u0645\u062A\u062C\u0631 \u0637\u0644\u0628 \u0645\u0646\u062F\u0648\u0628 \u0644\u0639\u0645\u0644\u064A\u0629 \u062A\u0648\u0635\u064A\u0644 \u0648\u0627\u062D\u062F\u0629\u061F",
      options: ["\u0623\u0645\u0627\u0646\u0644\u064A\u0643", "\u0641\u0648\u0648\u0648", "\u0644\u064A\u0644 \u0643\u064A\u062A\u0634\u0646", "\u0645\u0635\u0631\u0648\u0641\u064A"],
      detail: "\u064A\u062A\u064A\u062D \u062A\u0637\u0628\u064A\u0642 \u0641\u0648\u0648\u0648 \u0644\u0644\u0645\u062A\u062C\u0631 \u0637\u0644\u0628 \u0645\u0646\u062F\u0648\u0628 \u0644\u0643\u0644 \u0639\u0645\u0644\u064A\u0629 \u062A\u0648\u0635\u064A\u0644 \u0639\u0644\u0649 \u062D\u062F\u0629."
    }
  },
  {
    level: "easy",
    source: "/shaghouf/",
    topic: "pitch",
    correct: 1,
    en: {
      prompt: "What is Shaghouf known for?",
      options: ["Facade tiles", "Coding and robotics courses", "Cookie cakes", "Meal tracking"],
      detail: "Schools buy curricula and teaching tools for children aged 3 to 18."
    },
    ar: {
      prompt: "\u0645\u0627\u0630\u0627 \u062A\u0634\u062A\u0631\u064A \u0627\u0644\u0645\u062F\u0627\u0631\u0633 \u0645\u0646 \u0634\u063A\u0648\u0641\u061F",
      options: ["\u0628\u0644\u0627\u0637 \u0644\u0644\u0648\u0627\u062C\u0647\u0627\u062A", "\u062F\u0631\u0648\u0633 \u0627\u0644\u0628\u0631\u0645\u062C\u0629 \u0648\u0627\u0644\u0631\u0648\u0628\u0648\u062A\u0627\u062A", "\u0642\u0637\u0639 \u0643\u0648\u0643\u064A\u0632 \u0643\u0628\u064A\u0631\u0629", "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u0648\u062C\u0628\u0627\u062A"],
      detail: "\u062A\u0634\u062A\u0631\u064A \u0627\u0644\u0645\u062F\u0627\u0631\u0633 \u0645\u0646\u0627\u0647\u062C \u0648\u0623\u062F\u0648\u0627\u062A \u0644\u062A\u0639\u0644\u064A\u0645 \u0627\u0644\u0628\u0631\u0645\u062C\u0629 \u0648\u0627\u0644\u0631\u0648\u0628\u0648\u062A\u0627\u062A \u0644\u0644\u0623\u0637\u0641\u0627\u0644 \u0645\u0646 \u0633\u0646 3 \u0625\u0644\u0649 18 \u0639\u0627\u0645\u064B\u0627."
    }
  },
  {
    level: "easy",
    source: "/willma/",
    topic: "identify",
    correct: 3,
    en: {
      prompt: "A photo of a plate is enough for the app to log a meal, including Egyptian dishes. Which startup fits this description?",
      options: ["Mystery Bag", "Jouzoor", "Kaynuna", "WILLMA"],
      detail: "WILLMA uses AI to track meals from photos of Egyptian dishes."
    },
    ar: {
      prompt: "\u0623\u064A \u062A\u0637\u0628\u064A\u0642 \u064A\u0633\u062C\u0651\u0644 \u0648\u062C\u0628\u062A\u0643 \u0645\u0646 \u0635\u0648\u0631\u0629 \u0627\u0644\u0637\u0628\u0642\u060C \u062D\u062A\u0649 \u0644\u0648 \u0643\u0627\u0646\u062A \u0623\u0643\u0644\u0629 \u0645\u0635\u0631\u064A\u0629\u061F",
      options: ["\u0645\u064A\u0633\u062A\u0631\u064A \u0628\u0627\u062C", "\u062C\u0630\u0648\u0631", "\u0643\u064A\u0646\u0648\u0646\u0629", "\u0648\u064A\u0644\u0645\u0627"],
      detail: "\u064A\u062A\u0639\u0631\u0651\u0641 \u0648\u064A\u0644\u0645\u0627 \u0639\u0644\u0649 \u0627\u0644\u0623\u0643\u0644\u0627\u062A \u0627\u0644\u0645\u0635\u0631\u064A\u0629 \u0645\u0646 \u0635\u0648\u0631 \u0627\u0644\u0623\u0637\u0628\u0627\u0642 \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A \u0648\u064A\u0633\u062C\u0651\u0644\u0647\u0627 \u0641\u064A \u0627\u0644\u062A\u0637\u0628\u064A\u0642."
    }
  },
  {
    level: "easy",
    source: "/plumpy/",
    topic: "pitch",
    correct: 0,
    en: {
      prompt: "What did Plumpy pitch?",
      options: ["Curly hair products", "Language practice", "Handbags and wallets", "Football match bookings"],
      detail: "The range includes shampoo, conditioner and styling creams for curls."
    },
    ar: {
      prompt: "\u0645\u0627\u0630\u0627 \u0642\u062F\u0651\u0645 \u0641\u0631\u064A\u0642 \u0628\u0644\u0645\u0628\u064A \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C\u061F",
      options: ["\u0645\u0646\u062A\u062C\u0627\u062A \u0644\u0644\u0634\u0639\u0631 \u0627\u0644\u0645\u062C\u0639\u062F", "\u0645\u0645\u0627\u0631\u0633\u0629 \u0627\u0644\u0644\u063A\u0627\u062A", "\u062D\u0642\u0627\u0626\u0628 \u064A\u062F \u0648\u0645\u062D\u0627\u0641\u0638", "\u062D\u062C\u0632 \u0623\u0645\u0627\u0643\u0646 \u0641\u064A \u0645\u0628\u0627\u0631\u064A\u0627\u062A \u0643\u0631\u0629 \u0627\u0644\u0642\u062F\u0645"],
      detail: "\u062A\u0636\u0645 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0634\u0627\u0645\u0628\u0648 \u0648\u0628\u0644\u0633\u0645\u064B\u0627 \u0648\u0643\u0631\u064A\u0645\u0627\u062A \u0644\u062A\u0635\u0641\u064A\u0641 \u0627\u0644\u0634\u0639\u0631 \u0627\u0644\u0645\u062C\u0639\u062F."
    }
  },
  {
    level: "easy",
    source: "/elixir/",
    topic: "identify",
    correct: 1,
    en: {
      prompt: "The team extracts oil from spent Arabica grounds for cosmetics manufacturers. Which team made this pitch?",
      options: ["Iron Mist", "Elixir", "Chug Up", "Dentolize"],
      detail: "Elixir uses carbon dioxide to recover oil from used coffee grounds."
    },
    ar: {
      prompt: "\u0623\u064A \u0641\u0631\u064A\u0642 \u064A\u0633\u062A\u062E\u0644\u0635 \u0627\u0644\u0632\u064A\u062A \u0645\u0646 \u0628\u0642\u0627\u064A\u0627 \u0642\u0647\u0648\u0629 \u0627\u0644\u0623\u0631\u0627\u0628\u064A\u0643\u0627 \u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645\u0647 \u0641\u064A \u0645\u0633\u062A\u062D\u0636\u0631\u0627\u062A \u0627\u0644\u062A\u062C\u0645\u064A\u0644\u061F",
      options: ["\u0623\u064A\u0631\u0648\u0646 \u0645\u064A\u0633\u062A", "\u0625\u0644\u064A\u0643\u0633\u064A\u0631", "\u062A\u0634\u0627\u062C \u0623\u0628", "\u062F\u0646\u062A\u0648\u0644\u0627\u064A\u0632"],
      detail: "\u062A\u0633\u062A\u062E\u0644\u0635 \u0625\u0644\u064A\u0643\u0633\u064A\u0631 \u0627\u0644\u0632\u064A\u062A \u0645\u0646 \u062A\u0641\u0644 \u0627\u0644\u0642\u0647\u0648\u0629 \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u062B\u0627\u0646\u064A \u0623\u0643\u0633\u064A\u062F \u0627\u0644\u0643\u0631\u0628\u0648\u0646."
    }
  },
  {
    level: "easy",
    source: "/vondera/",
    topic: "pitch",
    correct: 3,
    en: {
      prompt: "Which of these does Vondera offer?",
      options: ["Surplus food rescue", "Perfumes", "Churros", "Online store software"],
      detail: "Merchants build a storefront, connect payment services and manage orders online."
    },
    ar: {
      prompt: "\u0645\u0627\u0630\u0627 \u064A\u0642\u062F\u0651\u0645 \u0641\u0648\u0646\u062F\u064A\u0631\u0627 \u0644\u0644\u062A\u062C\u0627\u0631\u061F",
      options: ["\u0628\u064A\u0639 \u0641\u0627\u0626\u0636 \u0627\u0644\u0637\u0639\u0627\u0645", "\u0639\u0637\u0648\u0631", "\u062A\u0634\u0648\u0631\u0648\u0632", "\u0628\u0631\u0627\u0645\u062C \u0644\u0625\u0646\u0634\u0627\u0621 \u0645\u062A\u0627\u062C\u0631 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0629"],
      detail: "\u064A\u0646\u0634\u0626 \u0627\u0644\u062A\u0627\u062C\u0631 \u0645\u062A\u062C\u0631\u0647 \u0648\u064A\u0631\u0628\u0637\u0647 \u0628\u062E\u062F\u0645\u0627\u062A \u0627\u0644\u062F\u0641\u0639 \u0648\u064A\u062F\u064A\u0631 \u0627\u0644\u0637\u0644\u0628\u0627\u062A \u0639\u0628\u0631 \u0627\u0644\u0625\u0646\u062A\u0631\u0646\u062A."
    }
  },
  {
    level: "easy",
    source: "/mothernaked/",
    topic: "pitch",
    correct: 1,
    en: {
      prompt: "Which of these does Mothernaked offer?",
      options: ["Digital business cards", "Skin and lip care", "Prepaid cards", "Handbags and wallets"],
      detail: "Nada Khroub founded the beauty brand to sell products for the skin and lips."
    },
    ar: {
      prompt: "\u0645\u0627 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0627\u0644\u062A\u064A \u062A\u0628\u064A\u0639\u0647\u0627 \u0645\u0630\u0631\u0646\u064A\u0643\u062F\u061F",
      options: ["\u0628\u0637\u0627\u0642\u0627\u062A \u0623\u0639\u0645\u0627\u0644 \u0631\u0642\u0645\u064A\u0629", "\u0627\u0644\u0639\u0646\u0627\u064A\u0629 \u0628\u0627\u0644\u0628\u0634\u0631\u0629 \u0648\u0627\u0644\u0634\u0641\u0627\u0647", "\u0628\u0637\u0627\u0642\u0627\u062A \u0645\u062F\u0641\u0648\u0639\u0629 \u0645\u0633\u0628\u0642\u064B\u0627", "\u062D\u0642\u0627\u0626\u0628 \u064A\u062F \u0648\u0645\u062D\u0627\u0641\u0638"],
      detail: "\u0623\u0633\u0633\u062A \u0646\u062F\u0649 \u062E\u0631\u0648\u0628 \u0639\u0644\u0627\u0645\u0629 \u062A\u062C\u0645\u064A\u0644 \u062A\u0642\u062F\u0645 \u0645\u0646\u062A\u062C\u0627\u062A \u0644\u0644\u0628\u0634\u0631\u0629 \u0648\u0627\u0644\u0634\u0641\u0627\u0647."
    }
  },
  {
    level: "easy",
    source: "/scoopy-scooters/",
    topic: "pitch",
    correct: 0,
    en: {
      prompt: "What is Scooby known for?",
      options: ["Electric scooters", "Reused lithium batteries", "Ordering medicine", "Custom-built cars"],
      detail: "Riders pick up a scooter nearby for a short trip around the city."
    },
    ar: {
      prompt: "\u0645\u0627 \u0648\u0633\u064A\u0644\u0629 \u0627\u0644\u062A\u0646\u0642\u0651\u0644 \u0627\u0644\u062A\u064A \u064A\u0648\u0641\u0651\u0631\u0647\u0627 \u0633\u0643\u0648\u0628\u064A\u061F",
      options: ["\u0633\u0643\u0648\u062A\u0631\u0627\u062A \u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629", "\u0628\u0637\u0627\u0631\u064A\u0627\u062A \u0644\u064A\u062B\u064A\u0648\u0645 \u064A\u064F\u0639\u0627\u062F \u0627\u0633\u062A\u062E\u062F\u0627\u0645\u0647\u0627", "\u0637\u0644\u0628 \u0627\u0644\u0623\u062F\u0648\u064A\u0629", "\u0633\u064A\u0627\u0631\u0627\u062A \u062D\u0633\u0628 \u0627\u0644\u0637\u0644\u0628"],
      detail: "\u064A\u0633\u062A\u0642\u0644 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0633\u0643\u0648\u062A\u0631\u064B\u0627 \u0643\u0647\u0631\u0628\u0627\u0626\u064A\u064B\u0627 \u0645\u0646 \u0623\u0642\u0631\u0628 \u0646\u0642\u0637\u0629 \u0644\u0642\u0637\u0639 \u0645\u0633\u0627\u0641\u0629 \u0642\u0635\u064A\u0631\u0629 \u062F\u0627\u062E\u0644 \u0627\u0644\u0645\u062F\u064A\u0646\u0629."
    }
  },
  {
    level: "easy",
    source: "/plus-gear/",
    topic: "identify",
    correct: 3,
    en: {
      prompt: "The vest is designed for people who train at home as well as athletes. Which team made this pitch?",
      options: ["Sympl", "Tutoruu", "Engine", "Plus Gear"],
      detail: "Plus Gear designed a training vest that people can wear during home workouts."
    },
    ar: {
      prompt: "\u0623\u064A \u0641\u0631\u064A\u0642 \u0635\u0645\u0651\u0645 \u0633\u062A\u0631\u0629 \u064A\u0631\u062A\u062F\u064A\u0647\u0627 \u0627\u0644\u0631\u064A\u0627\u0636\u064A\u0648\u0646 \u0648\u0645\u0646 \u064A\u062A\u0645\u0631\u0651\u0646\u0648\u0646 \u0641\u064A \u0627\u0644\u0628\u064A\u062A\u061F",
      options: ["\u0633\u064A\u0645\u0628\u0644", "\u062A\u0648\u062A\u0648\u0631\u0648", "\u0625\u0646\u062C\u064A\u0646", "\u0628\u0644\u0633 \u062C\u064A\u0631"],
      detail: "\u0635\u0645\u0651\u0645 \u0641\u0631\u064A\u0642 \u0628\u0644\u0633 \u062C\u064A\u0631 \u0633\u062A\u0631\u0629 \u064A\u0645\u0643\u0646 \u0627\u0631\u062A\u062F\u0627\u0624\u0647\u0627 \u0623\u062B\u0646\u0627\u0621 \u0627\u0644\u062A\u0645\u0631\u064A\u0646 \u0641\u064A \u0627\u0644\u0645\u0646\u0632\u0644."
    }
  },
  {
    level: "easy",
    source: "/jojos-ranch/",
    topic: "pitch",
    correct: 2,
    en: {
      prompt: "What did Jojo's Ranch pitch?",
      options: ["Prepaid cards", "Wrinkle release spray", "Meat from a cattle ranch", "Career guidance"],
      detail: "The ranch raises its own cattle and sells different cuts of meat."
    },
    ar: {
      prompt: "\u0645\u0627\u0630\u0627 \u0642\u062F\u0651\u0645 \u0641\u0631\u064A\u0642 \u062C\u0648\u062C\u0648\u0632 \u0631\u0627\u0646\u0634 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C\u061F",
      options: ["\u0628\u0637\u0627\u0642\u0627\u062A \u0645\u062F\u0641\u0648\u0639\u0629 \u0645\u0633\u0628\u0642\u064B\u0627", "\u0628\u062E\u0627\u062E \u0644\u0641\u0631\u062F \u0627\u0644\u0645\u0644\u0627\u0628\u0633", "\u0644\u062D\u0648\u0645 \u0645\u0646 \u0645\u0632\u0631\u0639\u0629 \u0645\u0627\u0634\u064A\u0629", "\u0627\u0644\u0625\u0631\u0634\u0627\u062F \u0627\u0644\u0645\u0647\u0646\u064A"],
      detail: "\u062A\u0631\u0628\u064A \u0627\u0644\u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u0645\u0627\u0634\u064A\u0629 \u0648\u062A\u0628\u064A\u0639 \u0644\u062D\u0648\u0645\u0647\u0627 \u0628\u0642\u0637\u0639\u064A\u0627\u062A \u0645\u062E\u062A\u0644\u0641\u0629."
    }
  },
  {
    level: "easy",
    source: "/creative-art/",
    topic: "identify",
    correct: 1,
    en: {
      prompt: "Hany Bahaa\u2019s furniture brand is known for tables that resist water. Can you name the business?",
      options: ["Sparemart", "Creative Art", "YAYA", "Lamarckii"],
      detail: "Creative Art is Hany Bahaa\u2019s furniture brand. Its range includes water-resistant tables."
    },
    ar: {
      prompt: "\u062A\u0634\u062A\u0647\u0631 \u0639\u0644\u0627\u0645\u0629 \u0627\u0644\u0623\u062B\u0627\u062B \u0627\u0644\u062A\u064A \u0623\u0633\u0633\u0647\u0627 \u0647\u0627\u0646\u064A \u0628\u0647\u0627\u0621 \u0628\u0637\u0627\u0648\u0644\u0627\u062A\u0647\u0627 \u0627\u0644\u0645\u0642\u0627\u0648\u0645\u0629 \u0644\u0644\u0645\u0627\u0621. \u0645\u0627 \u0627\u0633\u0645 \u0627\u0644\u0645\u0634\u0631\u0648\u0639\u061F",
      options: ["\u0633\u0628\u064A\u0631 \u0645\u0627\u0631\u062A", "\u0643\u0631\u064A\u064A\u062A\u0641 \u0622\u0631\u062A", "\u064A\u0627\u064A\u0627", "\u0644\u0627\u0645\u0627\u0631\u0643\u064A"],
      detail: "\u0623\u0633\u0633 \u0647\u0627\u0646\u064A \u0628\u0647\u0627\u0621 \u0643\u0631\u064A\u064A\u062A\u0641 \u0622\u0631\u062A \u0644\u0644\u0623\u062B\u0627\u062B\u060C \u0648\u0645\u0646 \u0645\u0646\u062A\u062C\u0627\u062A\u0647\u0627 \u0637\u0627\u0648\u0644\u0627\u062A \u0645\u0642\u0627\u0648\u0645\u0629 \u0644\u0644\u0645\u0627\u0621."
    }
  },
  {
    level: "easy",
    source: "/i-ape/",
    topic: "pitch",
    correct: 1,
    en: {
      prompt: "Which of these does IAPE offer?",
      options: ["Conversational AI", "Custom-built cars", "Scented candles", "Remote medical consultations"],
      detail: "The buyer specifies how the car should be built before production starts."
    },
    ar: {
      prompt: "\u0645\u0627 \u0627\u0644\u0630\u064A \u064A\u0635\u0646\u0639\u0647 \u0641\u0631\u064A\u0642 \u0622\u064A \u0623\u064A\u0628\u061F",
      options: ["\u0645\u062D\u0627\u062F\u062B\u0627\u062A \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A", "\u0633\u064A\u0627\u0631\u0627\u062A \u062D\u0633\u0628 \u0627\u0644\u0637\u0644\u0628", "\u0634\u0645\u0648\u0639 \u0645\u0639\u0637\u0631\u0629", "\u0627\u0633\u062A\u0634\u0627\u0631\u0627\u062A \u0637\u0628\u064A\u0629 \u0639\u0646 \u0628\u064F\u0639\u062F"],
      detail: "\u064A\u062D\u062F\u062F \u0627\u0644\u0645\u0634\u062A\u0631\u064A \u0645\u0648\u0627\u0635\u0641\u0627\u062A \u0633\u064A\u0627\u0631\u062A\u0647 \u0642\u0628\u0644 \u0623\u0646 \u064A\u0628\u062F\u0623 \u0627\u0644\u0641\u0631\u064A\u0642 \u0641\u064A \u062A\u0635\u0646\u064A\u0639\u0647\u0627."
    }
  },
  {
    level: "easy",
    source: "/not-foods/",
    topic: "identify",
    correct: 2,
    en: {
      prompt: "The menu includes meatless burgers and a plant-based version of mozzarella. Can you name the business?",
      options: ["IAPE", "Career 180", "Not Foods", "WILLMA"],
      detail: "Not Foods makes plant-based alternatives to meat and dairy products."
    },
    ar: {
      prompt: "\u0623\u064A \u0639\u0644\u0627\u0645\u0629 \u062A\u0635\u0646\u0639 \u0628\u0631\u062C\u0631 \u0645\u0646 \u062F\u0648\u0646 \u0644\u062D\u0645 \u0648\u0628\u062F\u064A\u0644\u064B\u0627 \u0646\u0628\u0627\u062A\u064A\u064B\u0627 \u0644\u0644\u0645\u0648\u062A\u0632\u0627\u0631\u064A\u0644\u0627\u061F",
      options: ["\u0622\u064A \u0623\u064A\u0628", "\u0643\u0627\u0631\u064A\u0631 180", "\u0646\u0648\u062A \u0641\u0648\u062F\u0632", "\u0648\u064A\u0644\u0645\u0627"],
      detail: "\u062A\u0635\u0646\u0639 \u0646\u0648\u062A \u0641\u0648\u062F\u0632 \u0628\u062F\u0627\u0626\u0644 \u0646\u0628\u0627\u062A\u064A\u0629 \u0644\u0644\u062D\u0648\u0645 \u0648\u0645\u0646\u062A\u062C\u0627\u062A \u0627\u0644\u0623\u0644\u0628\u0627\u0646."
    }
  },
  {
    level: "easy",
    source: "/mobikya/",
    topic: "pitch",
    correct: 0,
    en: {
      prompt: "Which of these does Mobikya offer?",
      options: ["Furniture from waste", "Meat from a cattle ranch", "Toothpaste", "Ordering medicine"],
      detail: "The Cairo studio turns scrap tyres into furniture and decorative pieces."
    },
    ar: {
      prompt: "\u0645\u0627\u0630\u0627 \u064A\u0635\u0646\u0639 \u0627\u0633\u062A\u0648\u062F\u064A\u0648 \u0645\u0648\u0628\u064A\u0643\u064A\u0627\u061F",
      options: ["\u0623\u062B\u0627\u062B \u0645\u0646 \u0627\u0644\u0645\u062E\u0644\u0641\u0627\u062A", "\u0644\u062D\u0648\u0645 \u0645\u0646 \u0645\u0632\u0631\u0639\u0629 \u0645\u0627\u0634\u064A\u0629", "\u0645\u0639\u062C\u0648\u0646 \u0623\u0633\u0646\u0627\u0646", "\u0637\u0644\u0628 \u0627\u0644\u0623\u062F\u0648\u064A\u0629"],
      detail: "\u064A\u062D\u0648\u0651\u0644 \u0627\u0644\u0627\u0633\u062A\u0648\u062F\u064A\u0648 \u0641\u064A \u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0627\u0644\u0625\u0637\u0627\u0631\u0627\u062A \u0627\u0644\u0642\u062F\u064A\u0645\u0629 \u0625\u0644\u0649 \u0623\u062B\u0627\u062B \u0648\u0642\u0637\u0639 \u062F\u064A\u0643\u0648\u0631."
    }
  },
  {
    level: "easy",
    source: "/lelu/",
    topic: "identify",
    correct: 1,
    en: {
      prompt: "The label started with T-shirts inspired by the 1980s and 1990s. Which startup fits this description?",
      options: ["Elixir", "Lelu", "METADOC", "Dark Solution"],
      detail: "Lelu grew from a T-shirt shop into a streetwear label."
    },
    ar: {
      prompt: "\u0623\u064A \u0639\u0644\u0627\u0645\u0629 \u0628\u062F\u0623\u062A \u0628\u062A\u064A\u0634\u064A\u0631\u062A\u0627\u062A \u0645\u0633\u062A\u0648\u062D\u0627\u0629 \u0645\u0646 \u0623\u0632\u064A\u0627\u0621 \u0627\u0644\u062B\u0645\u0627\u0646\u064A\u0646\u064A\u0627\u062A \u0648\u0627\u0644\u062A\u0633\u0639\u064A\u0646\u064A\u0627\u062A\u061F",
      options: ["\u0625\u0644\u064A\u0643\u0633\u064A\u0631", "\u0644\u064A\u0644\u0648", "\u0645\u064A\u062A\u0627\u062F\u0648\u0643", "\u062F\u0627\u0631\u0643 \u0633\u0644\u064A\u0648\u0634\u0646"],
      detail: "\u0628\u062F\u0623\u062A \u0644\u064A\u0644\u0648 \u0628\u0645\u062A\u062C\u0631 \u0644\u0644\u062A\u064A\u0634\u064A\u0631\u062A\u0627\u062A \u062B\u0645 \u062A\u0648\u0633\u0639\u062A \u0641\u064A \u0625\u0646\u062A\u0627\u062C \u0627\u0644\u0645\u0644\u0627\u0628\u0633 \u0627\u0644\u064A\u0648\u0645\u064A\u0629."
    }
  },
  {
    level: "easy",
    source: "/shelter/",
    topic: "pitch",
    correct: 0,
    en: {
      prompt: "What is Shelter known for?",
      options: ["Space-saving furniture", "Salt", "Car spare parts", "AI website creation"],
      detail: "The designs help families fit furniture into small rooms."
    },
    ar: {
      prompt: "\u0645\u0627\u0630\u0627 \u062A\u0635\u0645\u0651\u0645 \u0634\u064A\u0644\u062A\u0631\u061F",
      options: ["\u0623\u062B\u0627\u062B \u0644\u0644\u0645\u0633\u0627\u062D\u0627\u062A \u0627\u0644\u0635\u063A\u064A\u0631\u0629", "\u0627\u0644\u0645\u0644\u062D", "\u0642\u0637\u0639 \u063A\u064A\u0627\u0631 \u0627\u0644\u0633\u064A\u0627\u0631\u0627\u062A", "\u0625\u0646\u0634\u0627\u0621 \u0645\u0648\u0627\u0642\u0639 \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A"],
      detail: "\u062A\u0633\u0627\u0639\u062F \u0627\u0644\u062A\u0635\u0645\u064A\u0645\u0627\u062A \u0627\u0644\u0623\u0633\u0631 \u0639\u0644\u0649 \u062A\u0623\u062B\u064A\u062B \u0627\u0644\u063A\u0631\u0641 \u0627\u0644\u0635\u063A\u064A\u0631\u0629 \u0648\u0627\u0633\u062A\u063A\u0644\u0627\u0644 \u0645\u0633\u0627\u062D\u062A\u0647\u0627."
    }
  },
  {
    level: "easy",
    source: "/pov/",
    topic: "identify",
    correct: 0,
    en: {
      prompt: "The gear is for people who shoot videos and photos on their smartphones. Can you name the business?",
      options: ["POV", "Dentolize", "Mystery Bag", "Dark Solution"],
      detail: "POV makes accessories for people who use a phone as their main camera."
    },
    ar: {
      prompt: "\u0623\u064A \u0645\u0634\u0631\u0648\u0639 \u064A\u0635\u0646\u0639 \u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062A \u0644\u062A\u0635\u0648\u064A\u0631 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0648\u0627\u0644\u062A\u0642\u0627\u0637 \u0627\u0644\u0635\u0648\u0631 \u0628\u0627\u0644\u0647\u0627\u062A\u0641\u061F",
      options: ["\u0628\u064A \u0623\u0648 \u0641\u064A", "\u062F\u0646\u062A\u0648\u0644\u0627\u064A\u0632", "\u0645\u064A\u0633\u062A\u0631\u064A \u0628\u0627\u062C", "\u062F\u0627\u0631\u0643 \u0633\u0644\u064A\u0648\u0634\u0646"],
      detail: "\u062A\u0635\u0646\u0639 \u0628\u064A \u0623\u0648 \u0641\u064A \u0623\u062F\u0648\u0627\u062A \u062A\u0635\u0648\u064A\u0631 \u0644\u0645\u0646 \u064A\u0633\u062A\u062E\u062F\u0645\u0648\u0646 \u0643\u0627\u0645\u064A\u0631\u0627 \u0627\u0644\u0647\u0627\u062A\u0641."
    }
  },
  {
    level: "easy",
    source: "/the-lean-jerky/",
    topic: "pitch",
    correct: 2,
    en: {
      prompt: "What did The Lean Jerky pitch?",
      options: ["Water bottles", "Facade tiles", "Dried meat snacks", "Perfumes"],
      detail: "The Cairo brand makes small batches of jerky."
    },
    ar: {
      prompt: "\u0645\u0627\u0630\u0627 \u0642\u062F\u0651\u0645 \u0641\u0631\u064A\u0642 \u0630\u0627 \u0644\u064A\u0646 \u062C\u064A\u0631\u0643\u064A \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C\u061F",
      options: ["\u0632\u062C\u0627\u062C\u0627\u062A \u0645\u064A\u0627\u0647", "\u0628\u0644\u0627\u0637 \u0644\u0644\u0648\u0627\u062C\u0647\u0627\u062A", "\u0648\u062C\u0628\u0627\u062A \u0645\u0646 \u0627\u0644\u0644\u062D\u0645 \u0627\u0644\u0645\u062C\u0641\u0641", "\u0639\u0637\u0648\u0631"],
      detail: "\u062A\u0646\u062A\u062C \u0627\u0644\u0639\u0644\u0627\u0645\u0629 \u0634\u0631\u0627\u0626\u062D \u0627\u0644\u0644\u062D\u0645 \u0627\u0644\u0645\u062C\u0641\u0641 \u0641\u064A \u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0639\u0644\u0649 \u062F\u0641\u0639\u0627\u062A \u0635\u063A\u064A\u0631\u0629."
    }
  },
  {
    level: "easy",
    source: "/gammbaz/",
    topic: "identify",
    correct: 3,
    en: {
      prompt: "The candles use fragrant oils to perfume a room. Which startup fits this description?",
      options: ["El Motaheda", "Amanleek", "Nile Naturals", "Gammbaz"],
      detail: "Gammbaz makes home fragrances, including candles scented with oils."
    },
    ar: {
      prompt: "\u0623\u064A \u0639\u0644\u0627\u0645\u0629 \u062A\u0628\u064A\u0639 \u0634\u0645\u0648\u0639\u064B\u0627 \u062A\u062D\u062A\u0648\u064A \u0639\u0644\u0649 \u0632\u064A\u0648\u062A \u0639\u0637\u0631\u064A\u0629 \u0644\u062A\u0639\u0637\u064A\u0631 \u0627\u0644\u063A\u0631\u0641\u061F",
      options: ["\u0627\u0644\u0645\u062A\u062D\u062F\u0629", "\u0623\u0645\u0627\u0646\u0644\u064A\u0643", "\u0646\u0627\u064A\u0644 \u0646\u0627\u062A\u0634\u0648\u0631\u0627\u0644\u0632", "\u062C\u0627\u0645\u0628\u0627\u0632"],
      detail: "\u062A\u0635\u0646\u0639 \u062C\u0627\u0645\u0628\u0627\u0632 \u0645\u0639\u0637\u0631\u0627\u062A \u0644\u0644\u0645\u0646\u0627\u0632\u0644\u060C \u0645\u0646\u0647\u0627 \u0634\u0645\u0648\u0639 \u062A\u062D\u062A\u0648\u064A \u0639\u0644\u0649 \u0632\u064A\u0648\u062A \u0639\u0637\u0631\u064A\u0629."
    }
  },
  {
    level: "easy",
    source: "/abs-shipping/",
    topic: "pitch",
    correct: 3,
    en: {
      prompt: "What did ABS pitch?",
      options: ["Meat from a cattle ranch", "Cookie cakes", "Surplus food rescue", "Parcel delivery"],
      detail: "The courier company started in 2001 and handles the last leg of deliveries."
    },
    ar: {
      prompt: "\u0645\u0627\u0630\u0627 \u0642\u062F\u0651\u0645 \u0641\u0631\u064A\u0642 \u0625\u064A\u0647 \u0628\u064A \u0625\u0633 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C\u061F",
      options: ["\u0644\u062D\u0648\u0645 \u0645\u0646 \u0645\u0632\u0631\u0639\u0629 \u0645\u0627\u0634\u064A\u0629", "\u0642\u0637\u0639 \u0643\u0648\u0643\u064A\u0632 \u0643\u0628\u064A\u0631\u0629", "\u0628\u064A\u0639 \u0641\u0627\u0626\u0636 \u0627\u0644\u0637\u0639\u0627\u0645", "\u062A\u0648\u0635\u064A\u0644 \u0627\u0644\u0637\u0631\u0648\u062F"],
      detail: "\u0628\u062F\u0623\u062A \u0634\u0631\u0643\u0629 \u0627\u0644\u0634\u062D\u0646 \u0639\u0627\u0645 2001 \u0648\u062A\u062A\u0648\u0644\u0649 \u062A\u0648\u0635\u064A\u0644 \u0627\u0644\u0637\u0631\u0648\u062F \u0625\u0644\u0649 \u0639\u0646\u0627\u0648\u064A\u0646 \u0627\u0644\u0645\u0633\u062A\u0644\u0645\u064A\u0646."
    }
  },
  {
    level: "easy",
    source: "/naseej/",
    topic: "identify",
    correct: 0,
    en: {
      prompt: "The family business designs and distributes fabrics for the home. Which team made this pitch?",
      options: ["Naseej", "Amanleek", "Career 180", "Mystery Bag"],
      detail: "Naseej is a family business in home textiles. It handles both design and distribution."
    },
    ar: {
      prompt: "\u0623\u064A \u0634\u0631\u0643\u0629 \u0639\u0627\u0626\u0644\u064A\u0629 \u062A\u0635\u0645\u0651\u0645 \u0623\u0642\u0645\u0634\u0629 \u0644\u0644\u0645\u0646\u0627\u0632\u0644 \u0648\u062A\u062A\u0648\u0644\u0651\u0649 \u062A\u0648\u0632\u064A\u0639\u0647\u0627\u061F",
      options: ["\u0646\u0633\u064A\u062C", "\u0623\u0645\u0627\u0646\u0644\u064A\u0643", "\u0643\u0627\u0631\u064A\u0631 180", "\u0645\u064A\u0633\u062A\u0631\u064A \u0628\u0627\u062C"],
      detail: "\u0646\u0633\u064A\u062C \u0634\u0631\u0643\u0629 \u0639\u0627\u0626\u0644\u064A\u0629 \u062A\u0639\u0645\u0644 \u0641\u064A \u062A\u0635\u0645\u064A\u0645 \u0627\u0644\u0645\u0646\u0633\u0648\u062C\u0627\u062A \u0627\u0644\u0645\u0646\u0632\u0644\u064A\u0629 \u0648\u062A\u0648\u0632\u064A\u0639\u0647\u0627."
    }
  },
  {
    level: "easy",
    source: "/horra/",
    topic: "pitch",
    correct: 3,
    en: {
      prompt: "What is Horra known for?",
      options: ["Dried meat snacks", "A smart apiary", "Dental clinic software", "Handbags and wallets"],
      detail: "The brand makes women\u2019s bags and wallets by hand."
    },
    ar: {
      prompt: "\u0645\u0627 \u0627\u0644\u0630\u064A \u062A\u0635\u0646\u0639\u0647 \u062D\u0631\u0629 \u064A\u062F\u0648\u064A\u064B\u0627\u061F",
      options: ["\u0648\u062C\u0628\u0627\u062A \u0645\u0646 \u0627\u0644\u0644\u062D\u0645 \u0627\u0644\u0645\u062C\u0641\u0641", "\u0645\u0646\u062D\u0644 \u0630\u0643\u064A", "\u0628\u0631\u0646\u0627\u0645\u062C \u0644\u0639\u064A\u0627\u062F\u0627\u062A \u0627\u0644\u0623\u0633\u0646\u0627\u0646", "\u062D\u0642\u0627\u0626\u0628 \u064A\u062F \u0648\u0645\u062D\u0627\u0641\u0638"],
      detail: "\u062A\u064F\u0635\u0646\u0639 \u0627\u0644\u062D\u0642\u0627\u0626\u0628 \u0627\u0644\u0646\u0633\u0627\u0626\u064A\u0629 \u0648\u0627\u0644\u0645\u062D\u0627\u0641\u0638 \u064A\u062F\u0648\u064A\u064B\u0627."
    }
  },
  {
    level: "easy",
    source: "/yaya/",
    topic: "identify",
    correct: 2,
    en: {
      prompt: "Yahia Zaky started the milkshake brand in London before bringing it to Egypt. Which startup fits this description?",
      options: ["Sparemart", "POV", "YAYA", "Polygon EV"],
      detail: "Yahia Zaky was 18 when he started YAYA in London."
    },
    ar: {
      prompt: "\u0645\u0627 \u0627\u0633\u0645 \u0645\u0634\u0631\u0648\u0639 \u0627\u0644\u0645\u064A\u0644\u0643 \u0634\u064A\u0643 \u0627\u0644\u0630\u064A \u0628\u062F\u0623\u0647 \u064A\u062D\u064A\u0649 \u0632\u0643\u064A \u0641\u064A \u0644\u0646\u062F\u0646 \u062B\u0645 \u0646\u0642\u0644\u0647 \u0625\u0644\u0649 \u0645\u0635\u0631\u061F",
      options: ["\u0633\u0628\u064A\u0631 \u0645\u0627\u0631\u062A", "\u0628\u064A \u0623\u0648 \u0641\u064A", "\u064A\u0627\u064A\u0627", "\u0628\u0648\u0644\u064A\u062C\u0648\u0646 \u0625\u064A \u0641\u064A"],
      detail: "\u0643\u0627\u0646 \u064A\u062D\u064A\u0649 \u0632\u0643\u064A \u0641\u064A \u0633\u0646 18 \u0639\u0627\u0645\u064B\u0627 \u0639\u0646\u062F\u0645\u0627 \u0628\u062F\u0623 \u064A\u0627\u064A\u0627 \u0641\u064A \u0644\u0646\u062F\u0646."
    }
  },
  {
    level: "easy",
    source: "/nuit-fragrances/",
    topic: "pitch",
    correct: 3,
    en: {
      prompt: "Which of these does Nuit Fragrances offer?",
      options: ["Houseplants", "Insurance comparisons", "Dental clinic software", "Perfumes"],
      detail: "The scents draw inspiration from well-known international perfumes."
    },
    ar: {
      prompt: "\u0645\u0627\u0630\u0627 \u062A\u0646\u062A\u062C \u0646\u0648\u064A \u0641\u0631\u0627\u062C\u0631\u0627\u0646\u0633\u0632\u061F",
      options: ["\u0646\u0628\u0627\u062A\u0627\u062A \u0645\u0646\u0632\u0644\u064A\u0629", "\u0645\u0642\u0627\u0631\u0646\u0629 \u0639\u0631\u0648\u0636 \u0627\u0644\u062A\u0623\u0645\u064A\u0646", "\u0628\u0631\u0646\u0627\u0645\u062C \u0644\u0639\u064A\u0627\u062F\u0627\u062A \u0627\u0644\u0623\u0633\u0646\u0627\u0646", "\u0639\u0637\u0648\u0631"],
      detail: "\u062A\u0633\u062A\u0648\u062D\u064A \u0627\u0644\u0639\u0644\u0627\u0645\u0629 \u0631\u0648\u0627\u0626\u062D\u0647\u0627 \u0645\u0646 \u0639\u0637\u0648\u0631 \u0639\u0627\u0644\u0645\u064A\u0629 \u0645\u0639\u0631\u0648\u0641\u0629."
    }
  },
  {
    level: "easy",
    source: "/dxwand/",
    topic: "identify",
    correct: 0,
    en: {
      prompt: "The software handles Arabic conversations by voice and text. Which team made this pitch?",
      options: ["DXwand", "Wady Le3b", "Gammbaz", "Career 180"],
      detail: "DXwand builds software for automated conversations in Arabic, including call centre work."
    },
    ar: {
      prompt: "\u0623\u064A \u0641\u0631\u064A\u0642 \u0637\u0648\u0651\u0631 \u0628\u0631\u0646\u0627\u0645\u062C\u064B\u0627 \u064A\u062A\u0639\u0627\u0645\u0644 \u0645\u0639 \u0627\u0644\u0645\u062D\u0627\u062F\u062B\u0627\u062A \u0627\u0644\u0635\u0648\u062A\u064A\u0629 \u0648\u0627\u0644\u0646\u0635\u064A\u0629 \u0628\u0627\u0644\u0639\u0631\u0628\u064A\u0629\u061F",
      options: ["\u062F\u064A \u0625\u0643\u0633 \u0648\u0627\u0646\u062F", "\u0648\u0627\u062F\u064A \u0644\u0639\u0628", "\u062C\u0627\u0645\u0628\u0627\u0632", "\u0643\u0627\u0631\u064A\u0631 180"],
      detail: "\u062A\u0637\u0648\u0651\u0631 \u062F\u064A \u0625\u0643\u0633 \u0648\u0627\u0646\u062F \u0628\u0631\u0627\u0645\u062C \u0644\u0644\u0645\u062D\u0627\u062F\u062B\u0627\u062A \u0627\u0644\u0622\u0644\u064A\u0629 \u0628\u0627\u0644\u0639\u0631\u0628\u064A\u0629\u060C \u0645\u0646\u0647\u0627 \u0645\u0627 \u064A\u064F\u0633\u062A\u062E\u062F\u0645 \u0641\u064A \u0645\u0631\u0627\u0643\u0632 \u0627\u0644\u0627\u062A\u0635\u0627\u0644."
    }
  },
  {
    level: "easy",
    source: "/hawy/",
    topic: "pitch",
    correct: 2,
    en: {
      prompt: "What did Hawy pitch?",
      options: ["Ordering medicine", "Perfumes", "Casual T-shirts", "Specialty coffee"],
      detail: "T-shirts are a staple of this youth clothing line."
    },
    ar: {
      prompt: "\u0645\u0627\u0630\u0627 \u0642\u062F\u0651\u0645 \u0641\u0631\u064A\u0642 \u0647\u0627\u0648\u064A \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C\u061F",
      options: ["\u0637\u0644\u0628 \u0627\u0644\u0623\u062F\u0648\u064A\u0629", "\u0639\u0637\u0648\u0631", "\u062A\u064A\u0634\u064A\u0631\u062A\u0627\u062A \u0634\u0628\u0627\u0628\u064A\u0629", "\u0642\u0647\u0648\u0629 \u0645\u062E\u062A\u0635\u0629"],
      detail: "\u062A\u0634\u0643\u0644 \u0627\u0644\u062A\u064A\u0634\u064A\u0631\u062A\u0627\u062A \u062C\u0632\u0621\u064B\u0627 \u0623\u0633\u0627\u0633\u064A\u064B\u0627 \u0645\u0646 \u0645\u062C\u0645\u0648\u0639\u0629 \u0627\u0644\u0645\u0644\u0627\u0628\u0633 \u0627\u0644\u0634\u0628\u0627\u0628\u064A\u0629."
    }
  },
  {
    level: "easy",
    source: "/bubble-store/",
    topic: "identify",
    correct: 1,
    en: {
      prompt: "Customers refill detergent containers at machines inside the shops. Which team made this pitch?",
      options: ["Amanleek", "Bubble Store", "Gammbaz", "Tap"],
      detail: "Bubble Store puts dispensers inside its branches so customers can reuse their containers."
    },
    ar: {
      prompt: "\u0623\u064A \u0645\u062A\u062C\u0631 \u064A\u062A\u064A\u062D \u0644\u0644\u0639\u0645\u0644\u0627\u0621 \u0625\u0639\u0627\u062F\u0629 \u062A\u0639\u0628\u0626\u0629 \u0639\u0628\u0648\u0627\u062A \u0627\u0644\u0645\u0646\u0638\u0641\u0627\u062A \u0641\u064A \u0641\u0631\u0648\u0639\u0647\u061F",
      options: ["\u0623\u0645\u0627\u0646\u0644\u064A\u0643", "\u0628\u0627\u0628\u0644 \u0633\u062A\u0648\u0631", "\u062C\u0627\u0645\u0628\u0627\u0632", "\u062A\u0627\u0628"],
      detail: "\u062A\u0636\u0639 \u0628\u0627\u0628\u0644 \u0633\u062A\u0648\u0631 \u0645\u0627\u0643\u064A\u0646\u0627\u062A \u062A\u0639\u0628\u0626\u0629 \u0641\u064A \u0641\u0631\u0648\u0639\u0647\u0627 \u0644\u064A\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0639\u0645\u064A\u0644 \u0627\u0644\u0639\u0628\u0648\u0629 \u0623\u0643\u062B\u0631 \u0645\u0646 \u0645\u0631\u0629."
    }
  },
  {
    level: "easy",
    source: "/baby-star/",
    topic: "pitch",
    correct: 2,
    en: {
      prompt: "What is Baby Star known for?",
      options: ["Dental clinic software", "University tutoring", "Baby care cleaning products", "A smart apiary"],
      detail: "The range includes cleaners for feeding bottles and baby clothes."
    },
    ar: {
      prompt: "\u0645\u0627 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0627\u0644\u062A\u064A \u062A\u0628\u064A\u0639\u0647\u0627 \u0628\u064A\u0628\u064A \u0633\u062A\u0627\u0631\u061F",
      options: ["\u0628\u0631\u0646\u0627\u0645\u062C \u0644\u0639\u064A\u0627\u062F\u0627\u062A \u0627\u0644\u0623\u0633\u0646\u0627\u0646", "\u062F\u0631\u0648\u0633 \u062C\u0627\u0645\u0639\u064A\u0629", "\u0645\u0646\u0638\u0641\u0627\u062A \u0644\u0645\u0633\u062A\u0644\u0632\u0645\u0627\u062A \u0627\u0644\u0631\u0636\u0639", "\u0645\u0646\u062D\u0644 \u0630\u0643\u064A"],
      detail: "\u062A\u0636\u0645 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0645\u0646\u0638\u0641\u0627\u062A \u0644\u0632\u062C\u0627\u062C\u0627\u062A \u0627\u0644\u0631\u0636\u0627\u0639\u0629 \u0648\u0645\u0644\u0627\u0628\u0633 \u0627\u0644\u0631\u0636\u0639."
    }
  },
  {
    level: "easy",
    source: "/lil-kitchen/",
    topic: "identify",
    correct: 2,
    en: {
      prompt: "Young founders from Fayoum started the fried chicken restaurant as a delivery kitchen. Can you name the business?",
      options: ["Gammbaz", "ProTile", "Lil Kitchen", "POV"],
      detail: "Lil Kitchen began as a delivery kitchen in the fried chicken business."
    },
    ar: {
      prompt: "\u0628\u062F\u0623 \u0634\u0628\u0627\u0628 \u0645\u0646 \u0627\u0644\u0641\u064A\u0648\u0645 \u0645\u0634\u0631\u0648\u0639 \u0627\u0644\u062F\u062C\u0627\u062C \u0627\u0644\u0645\u0642\u0644\u064A \u0628\u0645\u0637\u0628\u062E \u064A\u062C\u0647\u0632 \u0637\u0644\u0628\u0627\u062A \u0627\u0644\u062A\u0648\u0635\u064A\u0644. \u0645\u0627 \u0627\u0633\u0645 \u0627\u0644\u0645\u0634\u0631\u0648\u0639\u061F",
      options: ["\u062C\u0627\u0645\u0628\u0627\u0632", "\u0628\u0631\u0648\u062A\u0627\u064A\u0644", "\u0644\u064A\u0644 \u0643\u064A\u062A\u0634\u0646", "\u0628\u064A \u0623\u0648 \u0641\u064A"],
      detail: "\u0628\u062F\u0623 \u0644\u064A\u0644 \u0643\u064A\u062A\u0634\u0646 \u0628\u0645\u0637\u0628\u062E \u064A\u062C\u0647\u0651\u0632 \u0637\u0644\u0628\u0627\u062A \u0627\u0644\u062F\u062C\u0627\u062C \u0627\u0644\u0645\u0642\u0644\u064A \u0644\u0644\u062A\u0648\u0635\u064A\u0644."
    }
  },
  {
    level: "easy",
    source: "/the-nines/",
    topic: "pitch",
    correct: 0,
    en: {
      prompt: "What did The Nines pitch?",
      options: ["Suitcase covers", "Phone camera accessories", "Reused lithium batteries", "Meat from a cattle ranch"],
      detail: "The covers fit over luggage so travellers can personalise their bags."
    },
    ar: {
      prompt: "\u0645\u0627\u0630\u0627 \u0642\u062F\u0651\u0645 \u0641\u0631\u064A\u0642 \u0630\u0627 \u0646\u0627\u064A\u0646\u0632 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C\u061F",
      options: ["\u0623\u063A\u0637\u064A\u0629 \u062D\u0642\u0627\u0626\u0628 \u0627\u0644\u0633\u0641\u0631", "\u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062A \u0644\u0644\u062A\u0635\u0648\u064A\u0631 \u0628\u0627\u0644\u0647\u0627\u062A\u0641", "\u0628\u0637\u0627\u0631\u064A\u0627\u062A \u0644\u064A\u062B\u064A\u0648\u0645 \u064A\u064F\u0639\u0627\u062F \u0627\u0633\u062A\u062E\u062F\u0627\u0645\u0647\u0627", "\u0644\u062D\u0648\u0645 \u0645\u0646 \u0645\u0632\u0631\u0639\u0629 \u0645\u0627\u0634\u064A\u0629"],
      detail: "\u064A\u0636\u0639 \u0627\u0644\u0645\u0633\u0627\u0641\u0631 \u0627\u0644\u063A\u0637\u0627\u0621 \u0639\u0644\u0649 \u062D\u0642\u064A\u0628\u062A\u0647 \u062D\u062A\u0649 \u064A\u0633\u0647\u0644 \u062A\u0645\u064A\u064A\u0632\u0647\u0627."
    }
  },
  {
    level: "easy",
    source: "/gorilla-fits/",
    topic: "pitch",
    correct: 3,
    en: {
      prompt: "Which of these does Gorilla Fits offer?",
      options: ["Coding and robotics courses", "Churros", "Motorcycle brake pads", "Sportswear"],
      detail: "Mohamed Hamad founded the local label to make clothes for sports."
    },
    ar: {
      prompt: "\u0645\u0627 \u0627\u0644\u0630\u064A \u062A\u0646\u062A\u062C\u0647 \u062C\u0648\u0631\u064A\u0644\u0627 \u0641\u064A\u062A\u0633\u061F",
      options: ["\u062F\u0631\u0648\u0633 \u0627\u0644\u0628\u0631\u0645\u062C\u0629 \u0648\u0627\u0644\u0631\u0648\u0628\u0648\u062A\u0627\u062A", "\u062A\u0634\u0648\u0631\u0648\u0632", "\u062A\u064A\u0644 \u0641\u0631\u0627\u0645\u0644 \u0627\u0644\u062F\u0631\u0627\u062C\u0627\u062A \u0627\u0644\u0646\u0627\u0631\u064A\u0629", "\u0645\u0644\u0627\u0628\u0633 \u0631\u064A\u0627\u0636\u064A\u0629"],
      detail: "\u0623\u0633\u0633 \u0645\u062D\u0645\u062F \u062D\u0645\u062F \u0639\u0644\u0627\u0645\u0629 \u0645\u062D\u0644\u064A\u0629 \u0644\u0625\u0646\u062A\u0627\u062C \u0627\u0644\u0645\u0644\u0627\u0628\u0633 \u0627\u0644\u0631\u064A\u0627\u0636\u064A\u0629."
    }
  },
  {
    level: "easy",
    source: "/stunning/",
    topic: "pitch",
    correct: 1,
    en: {
      prompt: "Which of these does Stunning offer?",
      options: ["Wrinkle release spray", "AI website creation", "Facade tiles", "Language practice"],
      detail: "Users can describe a site aloud or in writing and the platform builds it."
    },
    ar: {
      prompt: "\u0645\u0627 \u0627\u0644\u0630\u064A \u062A\u062A\u064A\u062D\u0647 \u0644\u0643 \u0645\u0646\u0635\u0629 \u0633\u062A\u0627\u0646\u064A\u0646\u062C\u061F",
      options: ["\u0628\u062E\u0627\u062E \u0644\u0641\u0631\u062F \u0627\u0644\u0645\u0644\u0627\u0628\u0633", "\u0625\u0646\u0634\u0627\u0621 \u0645\u0648\u0627\u0642\u0639 \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A", "\u0628\u0644\u0627\u0637 \u0644\u0644\u0648\u0627\u062C\u0647\u0627\u062A", "\u0645\u0645\u0627\u0631\u0633\u0629 \u0627\u0644\u0644\u063A\u0627\u062A"],
      detail: "\u064A\u0635\u0641 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0645\u0648\u0642\u0639 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u0628\u0635\u0648\u062A\u0647 \u0623\u0648 \u0643\u062A\u0627\u0628\u0629\u064B \u0641\u062A\u064F\u0646\u0634\u0626\u0647 \u0627\u0644\u0645\u0646\u0635\u0629."
    }
  },
  {
    level: "medium",
    source: "/choroida/",
    topic: "pitch",
    correct: 3,
    en: {
      prompt: "Which part of the eye does Choroida photograph?",
      options: ["Cornea", "Lens", "Iris", "Retina"],
      detail: "The device takes pictures of the retina at the back of the eye for examination."
    },
    ar: {
      prompt: "\u0623\u064A \u062C\u0632\u0621 \u0645\u0646 \u0627\u0644\u0639\u064A\u0646 \u064A\u0635\u0648\u0651\u0631\u0647 \u062C\u0647\u0627\u0632 \u0643\u0648\u0631\u0648\u064A\u062F\u0627\u061F",
      options: ["\u0627\u0644\u0642\u0631\u0646\u064A\u0629", "\u0627\u0644\u0639\u062F\u0633\u0629", "\u0627\u0644\u0642\u0632\u062D\u064A\u0629", "\u0627\u0644\u0634\u0628\u0643\u064A\u0629"],
      detail: "\u064A\u0644\u062A\u0642\u0637 \u0627\u0644\u062C\u0647\u0627\u0632 \u0635\u0648\u0631\u064B\u0627 \u0644\u0644\u0634\u0628\u0643\u064A\u0629 \u0641\u064A \u0645\u0624\u062E\u0631\u0629 \u0627\u0644\u0639\u064A\u0646 \u0644\u0641\u062D\u0635\u0647\u0627."
    }
  },
  {
    level: "medium",
    source: "/peacock-designs/",
    topic: "pitch",
    correct: 2,
    en: {
      prompt: "What does Peacock Designs salvage to make furniture?",
      options: ["Old tyres", "Cotton scraps", "Palm fronds", "Glass bottles"],
      detail: "The designers turn discarded palm leaves and stalks into furniture and household goods."
    },
    ar: {
      prompt: "\u0645\u0627 \u0627\u0644\u0645\u0627\u062F\u0629 \u0627\u0644\u062A\u064A \u062A\u0639\u064A\u062F \u0628\u064A\u0643\u0648\u0643 \u062F\u064A\u0632\u0627\u064A\u0646\u0632 \u0627\u0633\u062A\u062E\u062F\u0627\u0645\u0647\u0627 \u0644\u0635\u0646\u0639 \u0627\u0644\u0623\u062B\u0627\u062B\u061F",
      options: ["\u0625\u0637\u0627\u0631\u0627\u062A \u0642\u062F\u064A\u0645\u0629", "\u0642\u0635\u0627\u0635\u0627\u062A \u0642\u0645\u0627\u0634 \u0642\u0637\u0646\u064A", "\u062C\u0631\u064A\u062F \u0627\u0644\u0646\u062E\u064A\u0644", "\u0639\u0628\u0648\u0627\u062A \u0632\u062C\u0627\u062C\u064A\u0629"],
      detail: "\u064A\u062D\u0648\u0651\u0644 \u0627\u0644\u0645\u0635\u0645\u0645\u0648\u0646 \u062C\u0631\u064A\u062F \u0627\u0644\u0646\u062E\u064A\u0644 \u0648\u0633\u0639\u0641\u0647 \u0625\u0644\u0649 \u0623\u062B\u0627\u062B \u0648\u0623\u062F\u0648\u0627\u062A \u0645\u0646\u0632\u0644\u064A\u0629."
    }
  },
  {
    level: "medium",
    source: "/can-bank/",
    topic: "pitch",
    correct: 3,
    en: {
      prompt: "What can you feed into a Can Bank machine?",
      options: ["Old phones", "Worn clothes", "Used cooking oil", "Empty plastic bottles"],
      detail: "The machines collect empty plastic bottles and aluminium cans for recycling."
    },
    ar: {
      prompt: "\u0645\u0627\u0630\u0627 \u064A\u0645\u0643\u0646\u0643 \u0623\u0646 \u062A\u0636\u0639 \u0641\u064A \u0645\u0627\u0643\u064A\u0646\u0629 \u0643\u0627\u0646 \u0628\u0646\u0643\u061F",
      options: ["\u0647\u0648\u0627\u062A\u0641 \u0642\u062F\u064A\u0645\u0629", "\u0645\u0644\u0627\u0628\u0633 \u0628\u0627\u0644\u064A\u0629", "\u0632\u064A\u062A \u0637\u0639\u0627\u0645 \u0645\u0633\u062A\u0639\u0645\u0644", "\u0632\u062C\u0627\u062C\u0627\u062A \u0628\u0644\u0627\u0633\u062A\u064A\u0643\u064A\u0629 \u0641\u0627\u0631\u063A\u0629"],
      detail: "\u062A\u0633\u062A\u0642\u0628\u0644 \u0627\u0644\u0645\u0627\u0643\u064A\u0646\u0627\u062A \u0627\u0644\u0632\u062C\u0627\u062C\u0627\u062A \u0627\u0644\u0628\u0644\u0627\u0633\u062A\u064A\u0643\u064A\u0629 \u0627\u0644\u0641\u0627\u0631\u063A\u0629 \u0648\u0639\u0644\u0628 \u0627\u0644\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0644\u0625\u0639\u0627\u062F\u0629 \u062A\u062F\u0648\u064A\u0631\u0647\u0627."
    }
  },
  {
    level: "medium",
    source: "/dr-joy/",
    topic: "pitch",
    correct: 3,
    en: {
      prompt: "Who developed the recipe for Dr. Joy\u2019s sweets?",
      options: ["Restaurant chefs", "Personal trainers", "Pharmacists", "Dentists"],
      detail: "Dentists formulated the sweets using real fruit."
    },
    ar: {
      prompt: "\u0645\u0646 \u0648\u0636\u0639 \u062A\u0631\u0643\u064A\u0628\u0629 \u062D\u0644\u0648\u064A\u0627\u062A \u062F\u0643\u062A\u0648\u0631 \u062C\u0648\u064A\u061F",
      options: ["\u0637\u0647\u0627\u0629 \u0645\u0637\u0627\u0639\u0645", "\u0645\u062F\u0631\u0628\u0648\u0646 \u0631\u064A\u0627\u0636\u064A\u0648\u0646", "\u0635\u064A\u0627\u062F\u0644\u0629", "\u0623\u0637\u0628\u0627\u0621 \u0623\u0633\u0646\u0627\u0646"],
      detail: "\u0648\u0636\u0639 \u0623\u0637\u0628\u0627\u0621 \u0623\u0633\u0646\u0627\u0646 \u062A\u0631\u0643\u064A\u0628\u0629 \u0627\u0644\u062D\u0644\u0648\u064A\u0627\u062A \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0627\u0644\u0641\u0627\u0643\u0647\u0629 \u0627\u0644\u0637\u0628\u064A\u0639\u064A\u0629."
    }
  },
  {
    level: "medium",
    source: "/soccer-hub/",
    topic: "pitch",
    correct: 3,
    en: {
      prompt: "Who created the football game at Soccer Hub?",
      options: ["Karim Taha", "Hossam Sami", "Ahmed Hafez", "Mohamed Said"],
      detail: "Founder Mohamed Said designed a game that simulates a football match."
    },
    ar: {
      prompt: "\u0645\u0646 \u0627\u0628\u062A\u0643\u0631 \u0644\u0639\u0628\u0629 \u0643\u0631\u0629 \u0627\u0644\u0642\u062F\u0645 \u0641\u064A \u0633\u0648\u0643\u0631 \u0647\u0628\u061F",
      options: ["\u0643\u0631\u064A\u0645 \u0637\u0647", "\u062D\u0633\u0627\u0645 \u0633\u0627\u0645\u064A", "\u0623\u062D\u0645\u062F \u062D\u0627\u0641\u0638", "\u0645\u062D\u0645\u062F \u0633\u0639\u064A\u062F"],
      detail: "\u0635\u0645\u0651\u0645 \u0645\u0624\u0633\u0633 \u0627\u0644\u0645\u0634\u0631\u0648\u0639 \u0645\u062D\u0645\u062F \u0633\u0639\u064A\u062F \u0644\u0639\u0628\u0629 \u062A\u062D\u0627\u0643\u064A \u0645\u0628\u0627\u0631\u0627\u0629 \u0643\u0631\u0629 \u0642\u062F\u0645."
    }
  },
  {
    level: "medium",
    source: "/creative-wrap/",
    topic: "pitch",
    correct: 2,
    en: {
      prompt: "How does Creative Wrap change the look of kitchen cupboards?",
      options: ["Sanding the wood", "Installing new cabinets", "Covering existing surfaces", "Replacing the doors"],
      detail: "The team applies a covering to surfaces already in place, including doors and cupboards."
    },
    ar: {
      prompt: "\u0643\u064A\u0641 \u062A\u063A\u064A\u0651\u0631 \u0643\u0631\u064A\u062A\u064A\u0641 \u0631\u0627\u0628 \u0634\u0643\u0644 \u062E\u0632\u0627\u0626\u0646 \u0627\u0644\u0645\u0637\u0628\u062E\u061F",
      options: ["\u0635\u0646\u0641\u0631\u0629 \u0627\u0644\u062E\u0634\u0628", "\u062A\u0631\u0643\u064A\u0628 \u062E\u0632\u0627\u0626\u0646 \u062C\u062F\u064A\u062F\u0629", "\u062A\u063A\u0644\u064A\u0641 \u0627\u0644\u0623\u0633\u0637\u062D \u0627\u0644\u062D\u0627\u0644\u064A\u0629", "\u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u0623\u0628\u0648\u0627\u0628"],
      detail: "\u064A\u0643\u0633\u0648 \u0627\u0644\u0641\u0631\u064A\u0642 \u0627\u0644\u0623\u0633\u0637\u062D \u0627\u0644\u0645\u0648\u062C\u0648\u062F\u0629 \u0628\u0637\u0628\u0642\u0629 \u062C\u062F\u064A\u062F\u0629\u060C \u0628\u0645\u0627 \u0641\u064A\u0647\u0627 \u0623\u0633\u0637\u062D \u0627\u0644\u0623\u0628\u0648\u0627\u0628 \u0648\u0627\u0644\u062E\u0632\u0627\u0626\u0646."
    }
  },
  {
    level: "medium",
    source: "/flouxo/",
    topic: "pitch",
    correct: 0,
    en: {
      prompt: "What do Flouxo compressors unload from trucks?",
      options: ["Bulk cement", "Drinking water", "Grain", "Crude oil"],
      detail: "The factory makes compressors for trucks carrying loose cement."
    },
    ar: {
      prompt: "\u0645\u0627 \u0627\u0644\u0645\u0627\u062F\u0629 \u0627\u0644\u062A\u064A \u062A\u0633\u0627\u0639\u062F \u0636\u0648\u0627\u063A\u0637 \u0641\u0644\u0648\u0643\u0633\u0648 \u0639\u0644\u0649 \u062A\u0641\u0631\u064A\u063A\u0647\u0627 \u0645\u0646 \u0627\u0644\u0634\u0627\u062D\u0646\u0627\u062A\u061F",
      options: ["\u0627\u0644\u0623\u0633\u0645\u0646\u062A \u0627\u0644\u0633\u0627\u0626\u0628", "\u0645\u064A\u0627\u0647 \u0627\u0644\u0634\u0631\u0628", "\u0627\u0644\u062D\u0628\u0648\u0628", "\u0627\u0644\u0646\u0641\u0637 \u0627\u0644\u062E\u0627\u0645"],
      detail: "\u064A\u0635\u0646\u0639 \u0641\u0631\u064A\u0642 \u0641\u0644\u0648\u0643\u0633\u0648 \u0636\u0648\u0627\u063A\u0637 \u0644\u0634\u0627\u062D\u0646\u0627\u062A \u062A\u0646\u0642\u0644 \u0627\u0644\u0623\u0633\u0645\u0646\u062A \u0633\u0627\u0626\u0628\u064B\u0627 \u0645\u0646 \u062F\u0648\u0646 \u0623\u0643\u064A\u0627\u0633."
    }
  },
  {
    level: "medium",
    source: "/egike/",
    topic: "pitch",
    correct: 2,
    en: {
      prompt: "What type of vehicle does EGIKE manufacture locally?",
      options: ["Diesel trucks", "Electric vans", "Electric bicycles", "Hybrid buses"],
      detail: "The team designs and builds smart electric bikes in Egypt."
    },
    ar: {
      prompt: "\u0645\u0627 \u0627\u0644\u0645\u0631\u0643\u0628\u0629 \u0627\u0644\u062A\u064A \u062A\u0635\u0646\u0639\u0647\u0627 \u0625\u064A\u062C\u0627\u064A\u0643 \u0645\u062D\u0644\u064A\u064B\u0627\u061F",
      options: ["\u0634\u0627\u062D\u0646\u0627\u062A \u062F\u064A\u0632\u0644", "\u0633\u064A\u0627\u0631\u0627\u062A \u0646\u0642\u0644 \u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629", "\u062F\u0631\u0627\u062C\u0627\u062A \u0647\u0648\u0627\u0626\u064A\u0629 \u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629", "\u062D\u0627\u0641\u0644\u0627\u062A \u0647\u062C\u064A\u0646\u0629"],
      detail: "\u064A\u0635\u0645\u0651\u0645 \u0627\u0644\u0641\u0631\u064A\u0642 \u062F\u0631\u0627\u062C\u0627\u062A \u0647\u0648\u0627\u0626\u064A\u0629 \u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629 \u0630\u0643\u064A\u0629 \u0648\u064A\u0635\u0646\u0639\u0647\u0627 \u0641\u064A \u0645\u0635\u0631."
    }
  },
  {
    level: "medium",
    source: "/damj/",
    topic: "pitch",
    correct: 3,
    en: {
      prompt: "How does Damj present website text to deaf readers?",
      options: ["Voice notes", "Audio descriptions", "Braille print", "Sign language letters"],
      detail: "The tool converts words on a web page into letters in sign language."
    },
    ar: {
      prompt: "\u0643\u064A\u0641 \u064A\u0639\u0631\u0636 \u062F\u0627\u0645\u062C \u0646\u0635\u0648\u0635 \u0627\u0644\u0645\u0648\u0627\u0642\u0639 \u0644\u0644\u0642\u0631\u0627\u0621 \u0627\u0644\u0635\u0645\u061F",
      options: ["\u0631\u0633\u0627\u0626\u0644 \u0635\u0648\u062A\u064A\u0629", "\u0648\u0635\u0641 \u0635\u0648\u062A\u064A", "\u0637\u0628\u0627\u0639\u0629 \u0628\u0637\u0631\u064A\u0642\u0629 \u0628\u0631\u0627\u064A\u0644", "\u062D\u0631\u0648\u0641 \u0628\u0644\u063A\u0629 \u0627\u0644\u0625\u0634\u0627\u0631\u0629"],
      detail: "\u062A\u062D\u0648\u0651\u0644 \u0627\u0644\u0623\u062F\u0627\u0629 \u0627\u0644\u0643\u0644\u0645\u0627\u062A \u0639\u0644\u0649 \u0635\u0641\u062D\u0629 \u0627\u0644\u0648\u064A\u0628 \u0625\u0644\u0649 \u062D\u0631\u0648\u0641 \u0628\u0644\u063A\u0629 \u0627\u0644\u0625\u0634\u0627\u0631\u0629."
    }
  },
  {
    level: "medium",
    source: "/upfuse/",
    topic: "pitch",
    correct: 0,
    en: {
      prompt: "Which waste material does UP FUSE reuse alongside plastic bags?",
      options: ["Car tyres", "Rice straw", "Coffee grounds", "Broken marble"],
      detail: "The studio works with tyres as well as plastic bags and bottles."
    },
    ar: {
      prompt: "\u0623\u064A \u0645\u062E\u0644\u0641\u0627\u062A \u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0623\u0628 \u0641\u064A\u0648\u0632 \u0625\u0644\u0649 \u062C\u0627\u0646\u0628 \u0627\u0644\u0623\u0643\u064A\u0627\u0633 \u0627\u0644\u0628\u0644\u0627\u0633\u062A\u064A\u0643\u064A\u0629\u061F",
      options: ["\u0625\u0637\u0627\u0631\u0627\u062A \u0627\u0644\u0633\u064A\u0627\u0631\u0627\u062A", "\u0642\u0634 \u0627\u0644\u0623\u0631\u0632", "\u062A\u0641\u0644 \u0627\u0644\u0642\u0647\u0648\u0629", "\u0643\u0633\u0631 \u0627\u0644\u0631\u062E\u0627\u0645"],
      detail: "\u064A\u0639\u064A\u062F \u0627\u0644\u0627\u0633\u062A\u0648\u062F\u064A\u0648 \u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0625\u0637\u0627\u0631\u0627\u062A \u0627\u0644\u0633\u064A\u0627\u0631\u0627\u062A \u0648\u0627\u0644\u0632\u062C\u0627\u062C\u0627\u062A \u0648\u0627\u0644\u0623\u0643\u064A\u0627\u0633 \u0627\u0644\u0628\u0644\u0627\u0633\u062A\u064A\u0643\u064A\u0629."
    }
  },
  {
    level: "medium",
    source: "/frupops/",
    topic: "pitch",
    correct: 3,
    en: {
      prompt: "Which city is home to the frozen fruit brand Frupops?",
      options: ["Mansoura", "Ismailia", "Tanta", "Alexandria"],
      detail: "The Alexandria brand started in 2023 and uses Egyptian fruit."
    },
    ar: {
      prompt: "\u0641\u064A \u0623\u064A \u0645\u062F\u064A\u0646\u0629 \u064A\u0642\u0639 \u0645\u0642\u0631 \u0641\u0631\u0648\u0628\u0648\u0628\u0633 \u0644\u0644\u0641\u0627\u0643\u0647\u0629 \u0627\u0644\u0645\u062C\u0645\u062F\u0629\u061F",
      options: ["\u0627\u0644\u0645\u0646\u0635\u0648\u0631\u0629", "\u0627\u0644\u0625\u0633\u0645\u0627\u0639\u064A\u0644\u064A\u0629", "\u0637\u0646\u0637\u0627", "\u0627\u0644\u0625\u0633\u0643\u0646\u062F\u0631\u064A\u0629"],
      detail: "\u0627\u0646\u0637\u0644\u0642\u062A \u0627\u0644\u0639\u0644\u0627\u0645\u0629 \u0641\u064A \u0627\u0644\u0625\u0633\u0643\u0646\u062F\u0631\u064A\u0629 \u0639\u0627\u0645 2023 \u0648\u062A\u0633\u062A\u062E\u062F\u0645 \u0641\u0648\u0627\u0643\u0647 \u0645\u0635\u0631\u064A\u0629."
    }
  },
  {
    level: "medium",
    source: "/autopulse/",
    topic: "pitch",
    correct: 0,
    en: {
      prompt: "What did the AutoPulse founders compare their car device to?",
      options: ["A smartwatch", "A camera", "A radio", "A compass"],
      detail: "They called it a smartwatch for cars because it tracks the car\u2019s condition and flags possible faults."
    },
    ar: {
      prompt: "\u0628\u0645\u0627\u0630\u0627 \u0634\u0628\u0651\u0647 \u0645\u0624\u0633\u0633\u0627 \u0623\u0648\u062A\u0648 \u0628\u0627\u0644\u0633 \u0627\u0644\u062C\u0647\u0627\u0632 \u0627\u0644\u0630\u064A \u0637\u0648\u0651\u0631\u0627\u0647 \u0644\u0644\u0633\u064A\u0627\u0631\u0627\u062A\u061F",
      options: ["\u0633\u0627\u0639\u0629 \u0630\u0643\u064A\u0629", "\u0643\u0627\u0645\u064A\u0631\u0627", "\u0645\u0630\u064A\u0627\u0639", "\u0628\u0648\u0635\u0644\u0629"],
      detail: "\u0648\u0635\u0641\u0627\u0647 \u0628\u0623\u0646\u0647 \u0633\u0627\u0639\u0629 \u0630\u0643\u064A\u0629 \u0644\u0644\u0633\u064A\u0627\u0631\u0629 \u0644\u0623\u0646\u0647 \u064A\u062A\u0627\u0628\u0639 \u062D\u0627\u0644\u062A\u0647\u0627 \u0648\u064A\u0646\u0628\u0651\u0647 \u0627\u0644\u0633\u0627\u0626\u0642 \u0625\u0644\u0649 \u0627\u0644\u0623\u0639\u0637\u0627\u0644 \u0627\u0644\u0645\u062D\u062A\u0645\u0644\u0629."
    }
  },
  {
    level: "hard",
    source: "/grif/",
    topic: "valuation",
    correct: 0,
    en: {
      prompt: "Grif asked for EGP 900,000 for 10%. What post-money valuation does that imply?",
      options: ["EGP 9,000,000", "EGP 4,000,000", "EGP 7,000,000", "EGP 8,000,000"],
      detail: "Divide EGP 900,000 by 0.1 to get EGP 9,000,000 for 100% of the company."
    },
    ar: {
      prompt: "\u0637\u0644\u0628 \u0641\u0631\u064A\u0642 \u062C\u0631\u064A\u0641 900,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 10%. \u0643\u0645 \u064A\u0635\u0628\u062D \u062A\u0642\u064A\u064A\u0645 \u0627\u0644\u0634\u0631\u0643\u0629 \u0628\u0639\u062F \u0627\u0644\u0627\u0633\u062A\u062B\u0645\u0627\u0631\u061F",
      options: ["9,000,000 \u062C\u0646\u064A\u0647", "4,000,000 \u062C\u0646\u064A\u0647", "7,000,000 \u062C\u0646\u064A\u0647", "8,000,000 \u062C\u0646\u064A\u0647"],
      detail: "\u0628\u0642\u0633\u0645\u0629 900,000 \u062C\u0646\u064A\u0647 \u0639\u0644\u0649 0.1 \u0646\u062D\u0635\u0644 \u0639\u0644\u0649 \u0642\u064A\u0645\u0629 \u0627\u0644\u0634\u0631\u0643\u0629 \u0643\u0627\u0645\u0644\u0629\u060C \u0648\u0647\u064A 9,000,000 \u062C\u0646\u064A\u0647."
    }
  },
  {
    level: "hard",
    source: "/tilestic/",
    topic: "valuation",
    correct: 3,
    en: {
      prompt: "Tilestic asked for EGP 600,000 for 10%. What was the implied pre-money valuation?",
      options: ["EGP 6,000,000", "EGP 9,000,000", "EGP 8,000,000", "EGP 5,400,000"],
      detail: "The ask implies EGP 6,000,000 after investment. Subtract EGP 600,000 to get EGP 5,400,000 before investment."
    },
    ar: {
      prompt: "\u0637\u0644\u0628 \u0641\u0631\u064A\u0642 \u062A\u0627\u064A\u0644\u0633\u062A\u0643 600,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 10%. \u0643\u0645 \u064A\u0628\u0644\u063A \u062A\u0642\u064A\u064A\u0645 \u0627\u0644\u0634\u0631\u0643\u0629 \u0642\u0628\u0644 \u062F\u062E\u0648\u0644 \u0627\u0644\u0627\u0633\u062A\u062B\u0645\u0627\u0631\u061F",
      options: ["6,000,000 \u062C\u0646\u064A\u0647", "9,000,000 \u062C\u0646\u064A\u0647", "8,000,000 \u062C\u0646\u064A\u0647", "5,400,000 \u062C\u0646\u064A\u0647"],
      detail: "\u064A\u0639\u0646\u064A \u0627\u0644\u0637\u0644\u0628 \u0623\u0646 \u0642\u064A\u0645\u0629 \u0627\u0644\u0634\u0631\u0643\u0629 \u0628\u0639\u062F \u0627\u0644\u0627\u0633\u062A\u062B\u0645\u0627\u0631 6,000,000 \u062C\u0646\u064A\u0647. \u0646\u0637\u0631\u062D \u0645\u0628\u0644\u063A \u0627\u0644\u0627\u0633\u062A\u062B\u0645\u0627\u0631\u060C \u0641\u064A\u062A\u0628\u0642\u0649 5,400,000 \u062C\u0646\u064A\u0647 \u0642\u0628\u0644 \u0627\u0644\u0627\u0633\u062A\u062B\u0645\u0627\u0631."
    }
  },
  {
    level: "hard",
    source: "/cosmos-bionics/",
    topic: "valuation",
    correct: 0,
    en: {
      prompt: "Cosmos Bionics sought EGP 3,000,000 at a post-money valuation of EGP 30,000,000. What stake was on offer?",
      options: ["10%", "30%", "2%", "5%"],
      detail: "The ask of EGP 3,000,000 represents 10% of EGP 30,000,000."
    },
    ar: {
      prompt: "\u0637\u0644\u0628 \u0641\u0631\u064A\u0642 \u0643\u0648\u0632\u0645\u0648\u0633 \u0628\u0627\u064A\u0648\u0646\u064A\u0643\u0633 3,000,000 \u062C\u0646\u064A\u0647 \u0639\u0644\u0649 \u0623\u0633\u0627\u0633 \u062A\u0642\u064A\u064A\u0645 30,000,000 \u062C\u0646\u064A\u0647 \u0628\u0639\u062F \u0627\u0644\u0627\u0633\u062A\u062B\u0645\u0627\u0631. \u0645\u0627 \u0627\u0644\u062D\u0635\u0629 \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629\u061F",
      options: ["10%", "30%", "2%", "5%"],
      detail: "\u064A\u0645\u062B\u0644 \u0627\u0644\u0645\u0628\u0644\u063A \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u060C \u0648\u0647\u0648 3,000,000 \u062C\u0646\u064A\u0647\u060C \u0646\u0633\u0628\u0629 10% \u0645\u0646 \u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u062A\u0642\u064A\u064A\u0645 \u0627\u0644\u0628\u0627\u0644\u063A 30,000,000 \u062C\u0646\u064A\u0647."
    }
  },
  {
    level: "hard",
    source: "/rawmart/",
    topic: "valuation",
    correct: 0,
    en: {
      prompt: "Rawmart asked for EGP 15,000,000 for 10%. What post-money valuation does that imply?",
      options: ["EGP 150,000,000", "EGP 80,000,000", "EGP 75,000,000", "EGP 90,000,000"],
      detail: "Divide EGP 15,000,000 by 0.1 to get EGP 150,000,000 for 100% of the company."
    },
    ar: {
      prompt: "\u0637\u0644\u0628 \u0641\u0631\u064A\u0642 \u0631\u0648\u0645\u0627\u0631\u062A 15,000,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 10%. \u0643\u0645 \u064A\u0635\u0628\u062D \u062A\u0642\u064A\u064A\u0645 \u0627\u0644\u0634\u0631\u0643\u0629 \u0628\u0639\u062F \u0627\u0644\u0627\u0633\u062A\u062B\u0645\u0627\u0631\u061F",
      options: ["150,000,000 \u062C\u0646\u064A\u0647", "80,000,000 \u062C\u0646\u064A\u0647", "75,000,000 \u062C\u0646\u064A\u0647", "90,000,000 \u062C\u0646\u064A\u0647"],
      detail: "\u0628\u0642\u0633\u0645\u0629 15,000,000 \u062C\u0646\u064A\u0647 \u0639\u0644\u0649 0.1 \u0646\u062D\u0635\u0644 \u0639\u0644\u0649 \u0642\u064A\u0645\u0629 \u0627\u0644\u0634\u0631\u0643\u0629 \u0643\u0627\u0645\u0644\u0629\u060C \u0648\u0647\u064A 150,000,000 \u062C\u0646\u064A\u0647."
    }
  },
  {
    level: "hard",
    source: "/weddngo/",
    topic: "valuation",
    correct: 1,
    en: {
      prompt: "Weddngo asked for EGP 12,000,000 for 20%. What was the implied pre-money valuation?",
      options: ["EGP 60,000,000", "EGP 48,000,000", "EGP 20,000,000", "EGP 35,000,000"],
      detail: "The ask implies EGP 60,000,000 after investment. Subtract EGP 12,000,000 to get EGP 48,000,000 before investment."
    },
    ar: {
      prompt: "\u0637\u0644\u0628 \u0641\u0631\u064A\u0642 \u0648\u064A\u062F\u0646\u062C\u0648 12,000,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 20%. \u0643\u0645 \u064A\u0628\u0644\u063A \u062A\u0642\u064A\u064A\u0645 \u0627\u0644\u0634\u0631\u0643\u0629 \u0642\u0628\u0644 \u062F\u062E\u0648\u0644 \u0627\u0644\u0627\u0633\u062A\u062B\u0645\u0627\u0631\u061F",
      options: ["60,000,000 \u062C\u0646\u064A\u0647", "48,000,000 \u062C\u0646\u064A\u0647", "20,000,000 \u062C\u0646\u064A\u0647", "35,000,000 \u062C\u0646\u064A\u0647"],
      detail: "\u064A\u0639\u0646\u064A \u0627\u0644\u0637\u0644\u0628 \u0623\u0646 \u0642\u064A\u0645\u0629 \u0627\u0644\u0634\u0631\u0643\u0629 \u0628\u0639\u062F \u0627\u0644\u0627\u0633\u062A\u062B\u0645\u0627\u0631 60,000,000 \u062C\u0646\u064A\u0647. \u0646\u0637\u0631\u062D \u0645\u0628\u0644\u063A \u0627\u0644\u0627\u0633\u062A\u062B\u0645\u0627\u0631\u060C \u0641\u064A\u062A\u0628\u0642\u0649 48,000,000 \u062C\u0646\u064A\u0647 \u0642\u0628\u0644 \u0627\u0644\u0627\u0633\u062A\u062B\u0645\u0627\u0631."
    }
  },
  {
    level: "hard",
    source: "/hoods/",
    topic: "valuation",
    correct: 2,
    en: {
      prompt: "Hoods sought EGP 5,000,000 at a post-money valuation of EGP 100,000,000. What stake was on offer?",
      options: ["10%", "15%", "5%", "20%"],
      detail: "The ask of EGP 5,000,000 represents 5% of EGP 100,000,000."
    },
    ar: {
      prompt: "\u0637\u0644\u0628 \u0641\u0631\u064A\u0642 \u0647\u0648\u062F\u0632 5,000,000 \u062C\u0646\u064A\u0647 \u0639\u0644\u0649 \u0623\u0633\u0627\u0633 \u062A\u0642\u064A\u064A\u0645 100,000,000 \u062C\u0646\u064A\u0647 \u0628\u0639\u062F \u0627\u0644\u0627\u0633\u062A\u062B\u0645\u0627\u0631. \u0645\u0627 \u0627\u0644\u062D\u0635\u0629 \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629\u061F",
      options: ["10%", "15%", "5%", "20%"],
      detail: "\u064A\u0645\u062B\u0644 \u0627\u0644\u0645\u0628\u0644\u063A \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u060C \u0648\u0647\u0648 5,000,000 \u062C\u0646\u064A\u0647\u060C \u0646\u0633\u0628\u0629 5% \u0645\u0646 \u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u062A\u0642\u064A\u064A\u0645 \u0627\u0644\u0628\u0627\u0644\u063A 100,000,000 \u062C\u0646\u064A\u0647."
    }
  },
  {
    level: "hard",
    source: "/bayt-el-saad/",
    topic: "valuation",
    correct: 0,
    en: {
      prompt: "Bayt El Saad asked for EGP 6,000,000 for 25%. What post-money valuation does that imply?",
      options: ["EGP 24,000,000", "EGP 40,000,000", "EGP 12,000,000", "EGP 35,000,000"],
      detail: "Divide EGP 6,000,000 by 0.25 to get EGP 24,000,000 for 100% of the company."
    },
    ar: {
      prompt: "\u0637\u0644\u0628 \u0641\u0631\u064A\u0642 \u0628\u064A\u062A \u0627\u0644\u0633\u0639\u062F 6,000,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 25%. \u0643\u0645 \u064A\u0635\u0628\u062D \u062A\u0642\u064A\u064A\u0645 \u0627\u0644\u0634\u0631\u0643\u0629 \u0628\u0639\u062F \u0627\u0644\u0627\u0633\u062A\u062B\u0645\u0627\u0631\u061F",
      options: ["24,000,000 \u062C\u0646\u064A\u0647", "40,000,000 \u062C\u0646\u064A\u0647", "12,000,000 \u062C\u0646\u064A\u0647", "35,000,000 \u062C\u0646\u064A\u0647"],
      detail: "\u0628\u0642\u0633\u0645\u0629 6,000,000 \u062C\u0646\u064A\u0647 \u0639\u0644\u0649 0.25 \u0646\u062D\u0635\u0644 \u0639\u0644\u0649 \u0642\u064A\u0645\u0629 \u0627\u0644\u0634\u0631\u0643\u0629 \u0643\u0627\u0645\u0644\u0629\u060C \u0648\u0647\u064A 24,000,000 \u062C\u0646\u064A\u0647."
    }
  },
  {
    level: "hard",
    source: "/yalla-hagz/",
    topic: "valuation",
    correct: 3,
    en: {
      prompt: "Yalla Hagz asked for EGP 1,000,000 for 10%. What was the implied pre-money valuation?",
      options: ["EGP 6,000,000", "EGP 12,000,000", "EGP 5,000,000", "EGP 9,000,000"],
      detail: "The ask implies EGP 10,000,000 after investment. Subtract EGP 1,000,000 to get EGP 9,000,000 before investment."
    },
    ar: {
      prompt: "\u0637\u0644\u0628 \u0641\u0631\u064A\u0642 \u064A\u0644\u0627 \u062D\u0627\u062C\u0632 1,000,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 10%. \u0643\u0645 \u064A\u0628\u0644\u063A \u062A\u0642\u064A\u064A\u0645 \u0627\u0644\u0634\u0631\u0643\u0629 \u0642\u0628\u0644 \u062F\u062E\u0648\u0644 \u0627\u0644\u0627\u0633\u062A\u062B\u0645\u0627\u0631\u061F",
      options: ["6,000,000 \u062C\u0646\u064A\u0647", "12,000,000 \u062C\u0646\u064A\u0647", "5,000,000 \u062C\u0646\u064A\u0647", "9,000,000 \u062C\u0646\u064A\u0647"],
      detail: "\u064A\u0639\u0646\u064A \u0627\u0644\u0637\u0644\u0628 \u0623\u0646 \u0642\u064A\u0645\u0629 \u0627\u0644\u0634\u0631\u0643\u0629 \u0628\u0639\u062F \u0627\u0644\u0627\u0633\u062A\u062B\u0645\u0627\u0631 10,000,000 \u062C\u0646\u064A\u0647. \u0646\u0637\u0631\u062D \u0645\u0628\u0644\u063A \u0627\u0644\u0627\u0633\u062A\u062B\u0645\u0627\u0631\u060C \u0641\u064A\u062A\u0628\u0642\u0649 9,000,000 \u062C\u0646\u064A\u0647 \u0642\u0628\u0644 \u0627\u0644\u0627\u0633\u062A\u062B\u0645\u0627\u0631."
    }
  },
  {
    level: "hard",
    source: "/pencilight/",
    topic: "valuation",
    correct: 2,
    en: {
      prompt: "Pencilight sought EGP 2,000,000 at a post-money valuation of EGP 20,000,000. What stake was on offer?",
      options: ["5%", "30%", "10%", "15%"],
      detail: "The ask of EGP 2,000,000 represents 10% of EGP 20,000,000."
    },
    ar: {
      prompt: "\u0637\u0644\u0628 \u0641\u0631\u064A\u0642 \u0628\u0646\u0633\u0644\u0627\u064A\u062A 2,000,000 \u062C\u0646\u064A\u0647 \u0639\u0644\u0649 \u0623\u0633\u0627\u0633 \u062A\u0642\u064A\u064A\u0645 20,000,000 \u062C\u0646\u064A\u0647 \u0628\u0639\u062F \u0627\u0644\u0627\u0633\u062A\u062B\u0645\u0627\u0631. \u0645\u0627 \u0627\u0644\u062D\u0635\u0629 \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629\u061F",
      options: ["5%", "30%", "10%", "15%"],
      detail: "\u064A\u0645\u062B\u0644 \u0627\u0644\u0645\u0628\u0644\u063A \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u060C \u0648\u0647\u0648 2,000,000 \u062C\u0646\u064A\u0647\u060C \u0646\u0633\u0628\u0629 10% \u0645\u0646 \u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u062A\u0642\u064A\u064A\u0645 \u0627\u0644\u0628\u0627\u0644\u063A 20,000,000 \u062C\u0646\u064A\u0647."
    }
  },
  {
    level: "hard",
    source: "/olympic-sports/",
    topic: "valuation",
    correct: 3,
    en: {
      prompt: "Olympic Sports asked for EGP 36,000,000 for 20%. What post-money valuation does that imply?",
      options: ["EGP 80,000,000", "EGP 350,000,000", "EGP 225,000,000", "EGP 180,000,000"],
      detail: "Divide EGP 36,000,000 by 0.2 to get EGP 180,000,000 for 100% of the company."
    },
    ar: {
      prompt: "\u0637\u0644\u0628 \u0641\u0631\u064A\u0642 \u0623\u0648\u0644\u064A\u0645\u0628\u064A\u0643 \u0633\u0628\u0648\u0631\u062A\u0633 36,000,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 20%. \u0643\u0645 \u064A\u0635\u0628\u062D \u062A\u0642\u064A\u064A\u0645 \u0627\u0644\u0634\u0631\u0643\u0629 \u0628\u0639\u062F \u0627\u0644\u0627\u0633\u062A\u062B\u0645\u0627\u0631\u061F",
      options: ["80,000,000 \u062C\u0646\u064A\u0647", "350,000,000 \u062C\u0646\u064A\u0647", "225,000,000 \u062C\u0646\u064A\u0647", "180,000,000 \u062C\u0646\u064A\u0647"],
      detail: "\u0628\u0642\u0633\u0645\u0629 36,000,000 \u062C\u0646\u064A\u0647 \u0639\u0644\u0649 0.2 \u0646\u062D\u0635\u0644 \u0639\u0644\u0649 \u0642\u064A\u0645\u0629 \u0627\u0644\u0634\u0631\u0643\u0629 \u0643\u0627\u0645\u0644\u0629\u060C \u0648\u0647\u064A 180,000,000 \u062C\u0646\u064A\u0647."
    }
  },
  {
    level: "hard",
    source: "/aqar-exit/",
    topic: "valuation",
    correct: 0,
    en: {
      prompt: "Aqar Exit asked for EGP 10,000,000 for 5%. What was the implied pre-money valuation?",
      options: ["EGP 190,000,000", "EGP 90,000,000", "EGP 350,000,000", "EGP 200,000,000"],
      detail: "The ask implies EGP 200,000,000 after investment. Subtract EGP 10,000,000 to get EGP 190,000,000 before investment."
    },
    ar: {
      prompt: "\u0637\u0644\u0628 \u0641\u0631\u064A\u0642 \u0639\u0642\u0627\u0631 \u0625\u0643\u0632\u062A 10,000,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 5%. \u0643\u0645 \u064A\u0628\u0644\u063A \u062A\u0642\u064A\u064A\u0645 \u0627\u0644\u0634\u0631\u0643\u0629 \u0642\u0628\u0644 \u062F\u062E\u0648\u0644 \u0627\u0644\u0627\u0633\u062A\u062B\u0645\u0627\u0631\u061F",
      options: ["190,000,000 \u062C\u0646\u064A\u0647", "90,000,000 \u062C\u0646\u064A\u0647", "350,000,000 \u062C\u0646\u064A\u0647", "200,000,000 \u062C\u0646\u064A\u0647"],
      detail: "\u064A\u0639\u0646\u064A \u0627\u0644\u0637\u0644\u0628 \u0623\u0646 \u0642\u064A\u0645\u0629 \u0627\u0644\u0634\u0631\u0643\u0629 \u0628\u0639\u062F \u0627\u0644\u0627\u0633\u062A\u062B\u0645\u0627\u0631 200,000,000 \u062C\u0646\u064A\u0647. \u0646\u0637\u0631\u062D \u0645\u0628\u0644\u063A \u0627\u0644\u0627\u0633\u062A\u062B\u0645\u0627\u0631\u060C \u0641\u064A\u062A\u0628\u0642\u0649 190,000,000 \u062C\u0646\u064A\u0647 \u0642\u0628\u0644 \u0627\u0644\u0627\u0633\u062A\u062B\u0645\u0627\u0631."
    }
  },
  {
    level: "hard",
    source: "/welltra/",
    topic: "valuation",
    correct: 3,
    en: {
      prompt: "Welltra sought EGP 25,000,000 at a post-money valuation of EGP 500,000,000. What stake was on offer?",
      options: ["15%", "10%", "30%", "5%"],
      detail: "The ask of EGP 25,000,000 represents 5% of EGP 500,000,000."
    },
    ar: {
      prompt: "\u0637\u0644\u0628 \u0641\u0631\u064A\u0642 \u0648\u064A\u0644\u062A\u0631\u0627 25,000,000 \u062C\u0646\u064A\u0647 \u0639\u0644\u0649 \u0623\u0633\u0627\u0633 \u062A\u0642\u064A\u064A\u0645 500,000,000 \u062C\u0646\u064A\u0647 \u0628\u0639\u062F \u0627\u0644\u0627\u0633\u062A\u062B\u0645\u0627\u0631. \u0645\u0627 \u0627\u0644\u062D\u0635\u0629 \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629\u061F",
      options: ["15%", "10%", "30%", "5%"],
      detail: "\u064A\u0645\u062B\u0644 \u0627\u0644\u0645\u0628\u0644\u063A \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u060C \u0648\u0647\u0648 25,000,000 \u062C\u0646\u064A\u0647\u060C \u0646\u0633\u0628\u0629 5% \u0645\u0646 \u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u062A\u0642\u064A\u064A\u0645 \u0627\u0644\u0628\u0627\u0644\u063A 500,000,000 \u062C\u0646\u064A\u0647."
    }
  },
  {
    level: "hard",
    source: "/agrcology/",
    topic: "negotiation",
    correct: 1,
    en: {
      prompt: "Agrcology offered 25% at first. By how many percentage points did the stake rise in the deal?",
      options: ["15", "25", "5", "20"],
      detail: "The agreed stake was 50%, up 25 percentage points from 25%."
    },
    ar: {
      prompt: "\u0639\u0631\u0636 \u0641\u0631\u064A\u0642 \u0623\u062C\u0631\u0643\u0648\u0644\u0648\u062C\u064A 25% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629 \u0641\u064A \u0627\u0644\u0628\u062F\u0627\u064A\u0629. \u0628\u0643\u0645 \u0646\u0642\u0637\u0629 \u0645\u0626\u0648\u064A\u0629 \u0632\u0627\u062F\u062A \u062D\u0635\u0629 \u0627\u0644\u0645\u0633\u062A\u062B\u0645\u0631\u064A\u0646 \u0639\u0646\u062F \u0627\u0644\u0627\u062A\u0641\u0627\u0642\u061F",
      options: ["15", "25", "5", "20"],
      detail: "\u0627\u0631\u062A\u0641\u0639\u062A \u0627\u0644\u062D\u0635\u0629 \u0645\u0646 25% \u0625\u0644\u0649 50%\u060C \u0628\u0641\u0627\u0631\u0642 25 \u0646\u0642\u0637\u0629 \u0645\u0626\u0648\u064A\u0629."
    }
  },
  {
    level: "hard",
    source: "/fairclo/",
    topic: "negotiation",
    correct: 2,
    en: {
      prompt: "The stake in Virclo rose by 25 percentage points to 30%. What was the opening offer?",
      options: ["25%", "15%", "5%", "20%"],
      detail: "The agreed stake was 30%, up 25 percentage points from 5%."
    },
    ar: {
      prompt: "\u0627\u0631\u062A\u0641\u0639\u062A \u062D\u0635\u0629 \u0627\u0644\u0645\u0633\u062A\u062B\u0645\u0631\u064A\u0646 \u0641\u064A \u0641\u064A\u0631\u0643\u0644\u0648 \u0628\u0645\u0642\u062F\u0627\u0631 25 \u0646\u0642\u0637\u0629 \u0645\u0626\u0648\u064A\u0629 \u0644\u062A\u0635\u0644 \u0625\u0644\u0649 30%. \u0643\u0645 \u0643\u0627\u0646\u062A \u0641\u064A \u0627\u0644\u0628\u062F\u0627\u064A\u0629\u061F",
      options: ["25%", "15%", "5%", "20%"],
      detail: "\u0627\u0631\u062A\u0641\u0639\u062A \u0627\u0644\u062D\u0635\u0629 \u0645\u0646 5% \u0625\u0644\u0649 30%\u060C \u0628\u0641\u0627\u0631\u0642 25 \u0646\u0642\u0637\u0629 \u0645\u0626\u0648\u064A\u0629."
    }
  },
  {
    level: "hard",
    source: "/mandoobak-smart/",
    topic: "negotiation",
    correct: 1,
    en: {
      prompt: "Mandoobak Smart offered 15% at first. By how many percentage points did the stake rise in the deal?",
      options: ["12", "20", "30", "25"],
      detail: "The agreed stake was 35%, up 20 percentage points from 15%."
    },
    ar: {
      prompt: "\u0639\u0631\u0636 \u0641\u0631\u064A\u0642 \u0645\u0646\u062F\u0648\u0628\u0643 \u0633\u0645\u0627\u0631\u062A 15% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629 \u0641\u064A \u0627\u0644\u0628\u062F\u0627\u064A\u0629. \u0643\u0645 \u0646\u0642\u0637\u0629 \u0645\u0626\u0648\u064A\u0629 \u0632\u0627\u062F\u062A \u0627\u0644\u062D\u0635\u0629 \u0641\u064A \u0627\u0644\u0627\u062A\u0641\u0627\u0642\u061F",
      options: ["12", "20", "30", "25"],
      detail: "\u0627\u0631\u062A\u0641\u0639\u062A \u0627\u0644\u062D\u0635\u0629 \u0645\u0646 15% \u0625\u0644\u0649 35%\u060C \u0628\u0641\u0627\u0631\u0642 20 \u0646\u0642\u0637\u0629 \u0645\u0626\u0648\u064A\u0629."
    }
  },
  {
    level: "hard",
    source: "/kids-kit/",
    topic: "negotiation",
    correct: 3,
    en: {
      prompt: "The stake in Kids Kit rose by 25 percentage points to 40%. What was the opening offer?",
      options: ["5%", "25%", "30%", "15%"],
      detail: "The agreed stake was 40%, up 25 percentage points from 15%."
    },
    ar: {
      prompt: "\u0627\u0631\u062A\u0641\u0639\u062A \u062D\u0635\u0629 \u0627\u0644\u0645\u0633\u062A\u062B\u0645\u0631\u064A\u0646 \u0641\u064A \u0643\u064A\u062F\u0632 \u0643\u064A\u062A \u0628\u0645\u0642\u062F\u0627\u0631 25 \u0646\u0642\u0637\u0629 \u0645\u0626\u0648\u064A\u0629 \u0644\u062A\u0635\u0644 \u0625\u0644\u0649 40%. \u0643\u0645 \u0643\u0627\u0646\u062A \u0641\u064A \u0627\u0644\u0628\u062F\u0627\u064A\u0629\u061F",
      options: ["5%", "25%", "30%", "15%"],
      detail: "\u0627\u0631\u062A\u0641\u0639\u062A \u0627\u0644\u062D\u0635\u0629 \u0645\u0646 15% \u0625\u0644\u0649 40%\u060C \u0628\u0641\u0627\u0631\u0642 25 \u0646\u0642\u0637\u0629 \u0645\u0626\u0648\u064A\u0629."
    }
  },
  {
    level: "hard",
    source: "/labtronic/",
    topic: "negotiation",
    correct: 3,
    en: {
      prompt: "LabTronic offered 10% at first. By how many percentage points did the stake rise in the deal?",
      options: ["10", "35", "5", "25"],
      detail: "The agreed stake was 35%, up 25 percentage points from 10%."
    },
    ar: {
      prompt: "\u0639\u0631\u0636 \u0641\u0631\u064A\u0642 \u0644\u0627\u0628\u062A\u0631\u0648\u0646\u064A\u0643 10% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629 \u0641\u064A \u0627\u0644\u0628\u062F\u0627\u064A\u0629. \u0643\u0645 \u0646\u0642\u0637\u0629 \u0645\u0626\u0648\u064A\u0629 \u0632\u0627\u062F\u062A \u0627\u0644\u062D\u0635\u0629 \u0641\u064A \u0627\u062A\u0641\u0627\u0642 \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C\u061F",
      options: ["10", "35", "5", "25"],
      detail: "\u0627\u0631\u062A\u0641\u0639\u062A \u0627\u0644\u062D\u0635\u0629 \u0645\u0646 10% \u0625\u0644\u0649 35%\u060C \u0628\u0641\u0627\u0631\u0642 25 \u0646\u0642\u0637\u0629 \u0645\u0626\u0648\u064A\u0629."
    }
  },
  {
    level: "hard",
    source: "/fatties/",
    topic: "negotiation",
    correct: 0,
    en: {
      prompt: "The stake in Fatties rose by 10 percentage points to 20%. What was the opening offer?",
      options: ["10%", "5%", "15%", "25%"],
      detail: "The agreed stake was 20%, up 10 percentage points from 10%."
    },
    ar: {
      prompt: "\u0627\u0631\u062A\u0641\u0639\u062A \u062D\u0635\u0629 \u0627\u0644\u0645\u0633\u062A\u062B\u0645\u0631\u064A\u0646 \u0641\u064A \u0641\u0627\u062A\u064A\u0633 \u0628\u0645\u0642\u062F\u0627\u0631 10 \u0646\u0642\u0627\u0637 \u0645\u0626\u0648\u064A\u0629 \u0644\u062A\u0635\u0644 \u0625\u0644\u0649 20%. \u0643\u0645 \u0643\u0627\u0646\u062A \u0641\u064A \u0627\u0644\u0628\u062F\u0627\u064A\u0629\u061F",
      options: ["10%", "5%", "15%", "25%"],
      detail: "\u0627\u0631\u062A\u0641\u0639\u062A \u0627\u0644\u062D\u0635\u0629 \u0645\u0646 10% \u0625\u0644\u0649 20%\u060C \u0628\u0641\u0627\u0631\u0642 10 \u0646\u0642\u0627\u0637 \u0645\u0626\u0648\u064A\u0629."
    }
  },
  {
    level: "hard",
    source: "/duaya/",
    topic: "negotiation",
    correct: 1,
    en: {
      prompt: "Duaya offered 15% at first. By how many percentage points did the stake rise in the deal?",
      options: ["35", "12", "30", "20"],
      detail: "The agreed stake was 27%, up 12 percentage points from 15%."
    },
    ar: {
      prompt: "\u0639\u0631\u0636 \u0641\u0631\u064A\u0642 \u062F\u0648\u0627\u064A\u0629 15% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629 \u0641\u064A \u0627\u0644\u0628\u062F\u0627\u064A\u0629. \u0643\u0645 \u0646\u0642\u0637\u0629 \u0645\u0626\u0648\u064A\u0629 \u0632\u0627\u062F\u062A \u0627\u0644\u062D\u0635\u0629 \u0641\u064A \u0627\u0644\u0627\u062A\u0641\u0627\u0642 \u0639\u0644\u0649 \u0627\u0644\u0647\u0648\u0627\u0621\u061F",
      options: ["35", "12", "30", "20"],
      detail: "\u0627\u0631\u062A\u0641\u0639\u062A \u0627\u0644\u062D\u0635\u0629 \u0645\u0646 15% \u0625\u0644\u0649 27%\u060C \u0628\u0641\u0627\u0631\u0642 12 \u0646\u0642\u0637\u0629 \u0645\u0626\u0648\u064A\u0629."
    }
  },
  {
    level: "hard",
    source: "/revio/",
    topic: "negotiation",
    correct: 1,
    en: {
      prompt: "The stake in Revio rose by 10 percentage points to 25%. What was the opening offer?",
      options: ["20%", "15%", "25%", "30%"],
      detail: "The agreed stake was 25%, up 10 percentage points from 15%."
    },
    ar: {
      prompt: "\u0627\u0631\u062A\u0641\u0639\u062A \u062D\u0635\u0629 \u0627\u0644\u0645\u0633\u062A\u062B\u0645\u0631\u064A\u0646 \u0641\u064A \u0631\u064A\u0641\u064A\u0648 \u0628\u0645\u0642\u062F\u0627\u0631 10 \u0646\u0642\u0627\u0637 \u0645\u0626\u0648\u064A\u0629 \u0644\u062A\u0635\u0644 \u0625\u0644\u0649 25%. \u0643\u0645 \u0643\u0627\u0646\u062A \u0641\u064A \u0627\u0644\u0628\u062F\u0627\u064A\u0629\u061F",
      options: ["20%", "15%", "25%", "30%"],
      detail: "\u0627\u0631\u062A\u0641\u0639\u062A \u0627\u0644\u062D\u0635\u0629 \u0645\u0646 15% \u0625\u0644\u0649 25%\u060C \u0628\u0641\u0627\u0631\u0642 10 \u0646\u0642\u0627\u0637 \u0645\u0626\u0648\u064A\u0629."
    }
  },
  {
    level: "hard",
    source: "/countrys/",
    topic: "investor",
    correct: 0,
    en: {
      prompt: "Which two sharks made the on-air deal with Country's?",
      options: ["Ahmed El Sewedy and Ayman Abbas", "Ahmed Tarek Khalil and Ayman Abbas", "Ahmed El Sewedy and Hilda Louca", "Ayman Abbas and Mohamed Farouk"],
      detail: "Ahmed El Sewedy and Ayman Abbas agreed on air to invest EGP 700,000 for 50% of Country's."
    },
    ar: {
      prompt: "\u0645\u0639 \u0623\u064A\u0651 \u0645\u0633\u062A\u062B\u0645\u0631\u064A\u0646 \u0627\u062A\u0641\u0642 \u0641\u0631\u064A\u0642 \u0643\u0627\u0646\u062A\u0631\u064A\u0632 \u0639\u0644\u0649 \u0627\u0644\u0647\u0648\u0627\u0621\u061F",
      options: ["\u0623\u062D\u0645\u062F \u0627\u0644\u0633\u0648\u064A\u062F\u064A \u0648\u0623\u064A\u0645\u0646 \u0639\u0628\u0627\u0633", "\u0623\u062D\u0645\u062F \u0637\u0627\u0631\u0642 \u062E\u0644\u064A\u0644 \u0648\u0623\u064A\u0645\u0646 \u0639\u0628\u0627\u0633", "\u0623\u062D\u0645\u062F \u0627\u0644\u0633\u0648\u064A\u062F\u064A \u0648\u0647\u064A\u0644\u062F\u0627 \u0644\u0648\u0642\u0627", "\u0623\u064A\u0645\u0646 \u0639\u0628\u0627\u0633 \u0648\u0645\u062D\u0645\u062F \u0641\u0627\u0631\u0648\u0642"],
      detail: "\u0627\u062A\u0641\u0642 \u0641\u0631\u064A\u0642 \u0643\u0627\u0646\u062A\u0631\u064A\u0632 \u0645\u0639 \u0623\u062D\u0645\u062F \u0627\u0644\u0633\u0648\u064A\u062F\u064A \u0648\u0623\u064A\u0645\u0646 \u0639\u0628\u0627\u0633 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C \u0639\u0644\u0649 700,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 50% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629."
    }
  },
  {
    level: "hard",
    source: "/dajin/",
    topic: "investor",
    correct: 1,
    en: {
      prompt: "Who joined Ayman Abbas in the deal with Dajin?",
      options: ["Abdallah Sallam", "Mohamed Farouk", "Ahmed El Sewedy", "Hilda Louca"],
      detail: "Ayman Abbas and Mohamed Farouk agreed on air to invest EGP 5,000,000 for 50% of Dajin."
    },
    ar: {
      prompt: "\u0645\u0646 \u0634\u0627\u0631\u0643 \u0623\u064A\u0645\u0646 \u0639\u0628\u0627\u0633 \u0641\u064A \u0627\u0644\u0627\u0633\u062A\u062B\u0645\u0627\u0631 \u0627\u0644\u0630\u064A \u0627\u062A\u0641\u0642 \u0639\u0644\u064A\u0647 \u0645\u0639 \u0641\u0631\u064A\u0642 \u062F\u0627\u062C\u0646 \u0639\u0644\u0649 \u0627\u0644\u0647\u0648\u0627\u0621\u061F",
      options: ["\u0639\u0628\u062F \u0627\u0644\u0644\u0647 \u0633\u0644\u0627\u0645", "\u0645\u062D\u0645\u062F \u0641\u0627\u0631\u0648\u0642", "\u0623\u062D\u0645\u062F \u0627\u0644\u0633\u0648\u064A\u062F\u064A", "\u0647\u064A\u0644\u062F\u0627 \u0644\u0648\u0642\u0627"],
      detail: "\u0627\u062A\u0641\u0642 \u0641\u0631\u064A\u0642 \u062F\u0627\u062C\u0646 \u0645\u0639 \u0623\u064A\u0645\u0646 \u0639\u0628\u0627\u0633 \u0648\u0645\u062D\u0645\u062F \u0641\u0627\u0631\u0648\u0642 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C \u0639\u0644\u0649 5,000,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 50% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629."
    }
  },
  {
    level: "hard",
    source: "/tam-leather/",
    topic: "investor",
    correct: 0,
    en: {
      prompt: "Which two sharks made the on-air deal with Tam Leather?",
      options: ["Ahmed El Sewedy and Hilda Louca", "Ayman Abbas and Mohamed Ismail Mansour", "Hala El-Kasem and Mohamed Farouk", "Ayman Abbas and Mohamed Farouk"],
      detail: "Ahmed El Sewedy and Hilda Louca agreed on air to invest EGP 500,000 for 50% of Tam Leather."
    },
    ar: {
      prompt: "\u0645\u0639 \u0623\u064A\u0651 \u0645\u0633\u062A\u062B\u0645\u0631\u064A\u0646 \u0627\u062A\u0641\u0642 \u0641\u0631\u064A\u0642 \u062A\u0627\u0645 \u0644\u064A\u0630\u0631 \u0639\u0644\u0649 \u0627\u0644\u0647\u0648\u0627\u0621\u061F",
      options: ["\u0623\u062D\u0645\u062F \u0627\u0644\u0633\u0648\u064A\u062F\u064A \u0648\u0647\u064A\u0644\u062F\u0627 \u0644\u0648\u0642\u0627", "\u0623\u064A\u0645\u0646 \u0639\u0628\u0627\u0633 \u0648\u0645\u062D\u0645\u062F \u0625\u0633\u0645\u0627\u0639\u064A\u0644 \u0645\u0646\u0635\u0648\u0631", "\u0647\u0627\u0644\u0629 \u062E\u0627\u0644\u062F \u0627\u0644\u0642\u0627\u0633\u0645 \u0648\u0645\u062D\u0645\u062F \u0641\u0627\u0631\u0648\u0642", "\u0623\u064A\u0645\u0646 \u0639\u0628\u0627\u0633 \u0648\u0645\u062D\u0645\u062F \u0641\u0627\u0631\u0648\u0642"],
      detail: "\u0627\u062A\u0641\u0642 \u0641\u0631\u064A\u0642 \u062A\u0627\u0645 \u0644\u064A\u0630\u0631 \u0645\u0639 \u0623\u062D\u0645\u062F \u0627\u0644\u0633\u0648\u064A\u062F\u064A \u0648\u0647\u064A\u0644\u062F\u0627 \u0644\u0648\u0642\u0627 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C \u0639\u0644\u0649 500,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 50% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629."
    }
  },
  {
    level: "hard",
    source: "/super-abla/",
    topic: "investor",
    correct: 2,
    en: {
      prompt: "Who joined Ayman Abbas in the deal with Super Abla?",
      options: ["Mohamed Ismail Mansour", "Abdallah Sallam", "Ahmed Tarek Khalil", "Ahmed El Sewedy"],
      detail: "Ahmed Tarek Khalil and Ayman Abbas agreed on air to invest EGP 1,500,000 for 30% of Super Abla."
    },
    ar: {
      prompt: "\u0645\u0646 \u0643\u0627\u0646 \u0645\u0639 \u0623\u064A\u0645\u0646 \u0639\u0628\u0627\u0633 \u0641\u064A \u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u0630\u064A \u0627\u062A\u0641\u0642 \u0639\u0644\u064A\u0647 \u0645\u0639 \u0641\u0631\u064A\u0642 \u0633\u0648\u0628\u0631 \u0623\u0628\u0644\u0629\u061F",
      options: ["\u0645\u062D\u0645\u062F \u0625\u0633\u0645\u0627\u0639\u064A\u0644 \u0645\u0646\u0635\u0648\u0631", "\u0639\u0628\u062F \u0627\u0644\u0644\u0647 \u0633\u0644\u0627\u0645", "\u0623\u062D\u0645\u062F \u0637\u0627\u0631\u0642 \u062E\u0644\u064A\u0644", "\u0623\u062D\u0645\u062F \u0627\u0644\u0633\u0648\u064A\u062F\u064A"],
      detail: "\u0627\u062A\u0641\u0642 \u0641\u0631\u064A\u0642 \u0633\u0648\u0628\u0631 \u0623\u0628\u0644\u0629 \u0645\u0639 \u0623\u062D\u0645\u062F \u0637\u0627\u0631\u0642 \u062E\u0644\u064A\u0644 \u0648\u0623\u064A\u0645\u0646 \u0639\u0628\u0627\u0633 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C \u0639\u0644\u0649 1,500,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 30% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629."
    }
  },
  {
    level: "hard",
    source: "/rnkl/",
    topic: "investor",
    correct: 3,
    en: {
      prompt: "Which two sharks made the on-air deal with Rnkl?",
      options: ["Hala El-Kasem and Mohamed Farouk", "Ahmed El Sewedy and Hilda Louca", "Ayman Abbas and Mohamed Ismail Mansour", "Ahmed El Sewedy and Ayman Abbas"],
      detail: "Ahmed El Sewedy and Ayman Abbas agreed on air to invest EGP 1,200,000 for 40% of Rnkl."
    },
    ar: {
      prompt: "\u0645\u0639 \u0623\u064A\u0651 \u0645\u0633\u062A\u062B\u0645\u0631\u064A\u0646 \u0627\u062A\u0641\u0642 \u0641\u0631\u064A\u0642 \u0631\u0646\u0643\u0644 \u0639\u0644\u0649 \u0627\u0644\u0647\u0648\u0627\u0621\u061F",
      options: ["\u0647\u0627\u0644\u0629 \u062E\u0627\u0644\u062F \u0627\u0644\u0642\u0627\u0633\u0645 \u0648\u0645\u062D\u0645\u062F \u0641\u0627\u0631\u0648\u0642", "\u0623\u062D\u0645\u062F \u0627\u0644\u0633\u0648\u064A\u062F\u064A \u0648\u0647\u064A\u0644\u062F\u0627 \u0644\u0648\u0642\u0627", "\u0623\u064A\u0645\u0646 \u0639\u0628\u0627\u0633 \u0648\u0645\u062D\u0645\u062F \u0625\u0633\u0645\u0627\u0639\u064A\u0644 \u0645\u0646\u0635\u0648\u0631", "\u0623\u062D\u0645\u062F \u0627\u0644\u0633\u0648\u064A\u062F\u064A \u0648\u0623\u064A\u0645\u0646 \u0639\u0628\u0627\u0633"],
      detail: "\u0627\u062A\u0641\u0642 \u0641\u0631\u064A\u0642 \u0631\u0646\u0643\u0644 \u0645\u0639 \u0623\u062D\u0645\u062F \u0627\u0644\u0633\u0648\u064A\u062F\u064A \u0648\u0623\u064A\u0645\u0646 \u0639\u0628\u0627\u0633 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C \u0639\u0644\u0649 1,200,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 40% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629."
    }
  },
  {
    level: "hard",
    source: "/euphoria-denims/",
    topic: "investor",
    correct: 3,
    en: {
      prompt: "Who joined Ayman Abbas in the deal with Euphoria Denims?",
      options: ["Abdallah Sallam", "Ahmed Tarek Khalil", "Ahmed El Sewedy", "Mohamed Ismail Mansour"],
      detail: "Ayman Abbas and Mohamed Ismail Mansour agreed on air to invest EGP 3,000,000 for 40% of Euphoria Denims."
    },
    ar: {
      prompt: "\u0645\u0646 \u0634\u0627\u0631\u0643 \u0623\u064A\u0645\u0646 \u0639\u0628\u0627\u0633 \u0641\u064A \u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u0645\u062A\u0641\u0642 \u0639\u0644\u064A\u0647 \u0645\u0639 \u0641\u0631\u064A\u0642 \u064A\u0648\u0641\u0648\u0631\u064A\u0627 \u062F\u0646\u064A\u0645\u0632\u061F",
      options: ["\u0639\u0628\u062F \u0627\u0644\u0644\u0647 \u0633\u0644\u0627\u0645", "\u0623\u062D\u0645\u062F \u0637\u0627\u0631\u0642 \u062E\u0644\u064A\u0644", "\u0623\u062D\u0645\u062F \u0627\u0644\u0633\u0648\u064A\u062F\u064A", "\u0645\u062D\u0645\u062F \u0625\u0633\u0645\u0627\u0639\u064A\u0644 \u0645\u0646\u0635\u0648\u0631"],
      detail: "\u0627\u062A\u0641\u0642 \u0641\u0631\u064A\u0642 \u064A\u0648\u0641\u0648\u0631\u064A\u0627 \u062F\u0646\u064A\u0645\u0632 \u0645\u0639 \u0623\u064A\u0645\u0646 \u0639\u0628\u0627\u0633 \u0648\u0645\u062D\u0645\u062F \u0625\u0633\u0645\u0627\u0639\u064A\u0644 \u0645\u0646\u0635\u0648\u0631 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C \u0639\u0644\u0649 3,000,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 40% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629."
    }
  },
  {
    level: "hard",
    source: "/aftah-topic/",
    topic: "investor",
    correct: 1,
    en: {
      prompt: "Which two sharks made the on-air deal with Aftah Topic?",
      options: ["Hala El-Kasem and Mohamed Farouk", "Abdallah Sallam and Mohamed Farouk", "Ahmed Tarek Khalil and Ayman Abbas", "Ayman Abbas and Mohamed Ismail Mansour"],
      detail: "Abdallah Sallam and Mohamed Farouk agreed on air to invest EGP 2,000,000 for 25% of Aftah Topic. The stake drops to 20% if the team meets its targets. The terms also include a 2% usage fee."
    },
    ar: {
      prompt: "\u0645\u0639 \u0623\u064A\u0651 \u0645\u0633\u062A\u062B\u0645\u0631\u064A\u0646 \u0627\u062A\u0641\u0642 \u0641\u0631\u064A\u0642 \u0627\u0641\u062A\u062D \u062A\u0648\u0628\u0643 \u0639\u0644\u0649 \u0627\u0644\u0647\u0648\u0627\u0621\u061F",
      options: ["\u0647\u0627\u0644\u0629 \u062E\u0627\u0644\u062F \u0627\u0644\u0642\u0627\u0633\u0645 \u0648\u0645\u062D\u0645\u062F \u0641\u0627\u0631\u0648\u0642", "\u0639\u0628\u062F \u0627\u0644\u0644\u0647 \u0633\u0644\u0627\u0645 \u0648\u0645\u062D\u0645\u062F \u0641\u0627\u0631\u0648\u0642", "\u0623\u062D\u0645\u062F \u0637\u0627\u0631\u0642 \u062E\u0644\u064A\u0644 \u0648\u0623\u064A\u0645\u0646 \u0639\u0628\u0627\u0633", "\u0623\u064A\u0645\u0646 \u0639\u0628\u0627\u0633 \u0648\u0645\u062D\u0645\u062F \u0625\u0633\u0645\u0627\u0639\u064A\u0644 \u0645\u0646\u0635\u0648\u0631"],
      detail: "\u0627\u062A\u0641\u0642 \u0641\u0631\u064A\u0642 \u0627\u0641\u062A\u062D \u062A\u0648\u0628\u0643 \u0645\u0639 \u0639\u0628\u062F \u0627\u0644\u0644\u0647 \u0633\u0644\u0627\u0645 \u0648\u0645\u062D\u0645\u062F \u0641\u0627\u0631\u0648\u0642 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C \u0639\u0644\u0649 2,000,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 25% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629. \u0648\u062A\u0646\u062E\u0641\u0636 \u0627\u0644\u062D\u0635\u0629 \u0625\u0644\u0649 20% \u0625\u0630\u0627 \u062D\u0642\u0642 \u0627\u0644\u0641\u0631\u064A\u0642 \u0627\u0644\u0623\u0647\u062F\u0627\u0641 \u0627\u0644\u0645\u062A\u0641\u0642 \u0639\u0644\u064A\u0647\u0627. \u0648\u064A\u0634\u0645\u0644 \u0627\u0644\u0627\u062A\u0641\u0627\u0642 \u0623\u064A\u0636\u064B\u0627 \u0631\u0633\u0648\u0645 \u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0628\u0646\u0633\u0628\u0629 2%."
    }
  },
  {
    level: "hard",
    source: "/godly-pride/",
    topic: "investor",
    correct: 3,
    en: {
      prompt: "Who joined Mohamed Farouk in the deal with Godly Pride?",
      options: ["Hilda Louca", "Ahmed Tarek Khalil", "Ahmed El Sewedy", "Hala El-Kasem"],
      detail: "Hala El-Kasem and Mohamed Farouk agreed on air to invest EGP 3,000,000 for 25% of Godly Pride."
    },
    ar: {
      prompt: "\u0645\u0646 \u0634\u0627\u0631\u0643 \u0645\u062D\u0645\u062F \u0641\u0627\u0631\u0648\u0642 \u0641\u064A \u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u0630\u064A \u0648\u0627\u0641\u0642 \u0639\u0644\u064A\u0647 \u0641\u0631\u064A\u0642 \u062C\u0648\u062F\u0644\u064A \u0628\u0631\u0627\u064A\u062F\u061F",
      options: ["\u0647\u064A\u0644\u062F\u0627 \u0644\u0648\u0642\u0627", "\u0623\u062D\u0645\u062F \u0637\u0627\u0631\u0642 \u062E\u0644\u064A\u0644", "\u0623\u062D\u0645\u062F \u0627\u0644\u0633\u0648\u064A\u062F\u064A", "\u0647\u0627\u0644\u0629 \u062E\u0627\u0644\u062F \u0627\u0644\u0642\u0627\u0633\u0645"],
      detail: "\u0627\u062A\u0641\u0642 \u0641\u0631\u064A\u0642 \u062C\u0648\u062F\u0644\u064A \u0628\u0631\u0627\u064A\u062F \u0645\u0639 \u0647\u0627\u0644\u0629 \u062E\u0627\u0644\u062F \u0627\u0644\u0642\u0627\u0633\u0645 \u0648\u0645\u062D\u0645\u062F \u0641\u0627\u0631\u0648\u0642 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C \u0639\u0644\u0649 3,000,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 25% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629."
    }
  },
  {
    level: "hard",
    source: "/relaxant/",
    topic: "difference",
    correct: 1,
    en: {
      prompt: "Relaxscent asked for EGP 500,000. How much higher was the on-air deal amount?",
      options: ["EGP 150,000", "EGP 100,000", "EGP 50,000", "EGP 200,000"],
      detail: "The agreed amount was EGP 600,000. Subtract the opening ask of EGP 500,000 to get EGP 100,000."
    },
    ar: {
      prompt: "\u0637\u0644\u0628 \u0641\u0631\u064A\u0642 \u0631\u064A\u0644\u0627\u0643\u0633\u0646\u062A 500,000 \u062C\u0646\u064A\u0647. \u0643\u0645 \u0632\u0627\u062F \u0645\u0628\u0644\u063A \u0627\u0644\u0627\u062A\u0641\u0627\u0642 \u0639\u0644\u0649 \u0627\u0644\u0647\u0648\u0627\u0621 \u0639\u0646 \u0627\u0644\u0645\u0628\u0644\u063A \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u061F",
      options: ["150,000 \u062C\u0646\u064A\u0647", "100,000 \u062C\u0646\u064A\u0647", "50,000 \u062C\u0646\u064A\u0647", "200,000 \u062C\u0646\u064A\u0647"],
      detail: "\u0627\u062A\u0641\u0642 \u0627\u0644\u0637\u0631\u0641\u0627\u0646 \u0639\u0644\u0649 600,000 \u062C\u0646\u064A\u0647\u060C \u0628\u0632\u064A\u0627\u062F\u0629 100,000 \u062C\u0646\u064A\u0647 \u0639\u0644\u0649 \u0627\u0644\u0637\u0644\u0628 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u0628\u0627\u0644\u063A 500,000 \u062C\u0646\u064A\u0647."
    }
  },
  {
    level: "hard",
    source: "/bar-and-jar/",
    topic: "difference",
    correct: 3,
    en: {
      prompt: "Bar & Jar asked for EGP 1,700,000. How much higher was the on-air deal amount?",
      options: ["EGP 4,000,000", "EGP 2,000,000", "EGP 1,500,000", "EGP 1,800,000"],
      detail: "The agreed amount was EGP 3,500,000. Subtract the opening ask of EGP 1,700,000 to get EGP 1,800,000."
    },
    ar: {
      prompt: "\u0637\u0644\u0628 \u0641\u0631\u064A\u0642 \u0628\u0627\u0631 \u0623\u0646\u062F \u062C\u0627\u0631 1,700,000 \u062C\u0646\u064A\u0647. \u0643\u0645 \u0632\u0627\u062F \u0645\u0628\u0644\u063A \u0627\u0644\u0627\u062A\u0641\u0627\u0642 \u0639\u0644\u0649 \u0627\u0644\u0647\u0648\u0627\u0621 \u0639\u0646 \u0627\u0644\u0645\u0628\u0644\u063A \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u061F",
      options: ["4,000,000 \u062C\u0646\u064A\u0647", "2,000,000 \u062C\u0646\u064A\u0647", "1,500,000 \u062C\u0646\u064A\u0647", "1,800,000 \u062C\u0646\u064A\u0647"],
      detail: "\u0627\u062A\u0641\u0642 \u0627\u0644\u0637\u0631\u0641\u0627\u0646 \u0639\u0644\u0649 3,500,000 \u062C\u0646\u064A\u0647\u060C \u0628\u0632\u064A\u0627\u062F\u0629 1,800,000 \u062C\u0646\u064A\u0647 \u0639\u0644\u0649 \u0627\u0644\u0637\u0644\u0628 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u0628\u0627\u0644\u063A 1,700,000 \u062C\u0646\u064A\u0647."
    }
  },
  {
    level: "hard",
    source: "/era-care/",
    topic: "difference",
    correct: 2,
    en: {
      prompt: "Era Care asked for EGP 9,000,000. How much higher was the on-air deal amount?",
      options: ["EGP 700,000", "EGP 500,000", "EGP 1,000,000", "EGP 600,000"],
      detail: "The agreed amount was EGP 10,000,000. Subtract the opening ask of EGP 9,000,000 to get EGP 1,000,000."
    },
    ar: {
      prompt: "\u0637\u0644\u0628 \u0641\u0631\u064A\u0642 \u0625\u064A\u0631\u0627 \u0643\u064A\u0631 9,000,000 \u062C\u0646\u064A\u0647. \u0643\u0645 \u0632\u0627\u062F \u0645\u0628\u0644\u063A \u0627\u0644\u0627\u062A\u0641\u0627\u0642 \u0639\u0644\u0649 \u0627\u0644\u0647\u0648\u0627\u0621 \u0639\u0646 \u0627\u0644\u0645\u0628\u0644\u063A \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u061F",
      options: ["700,000 \u062C\u0646\u064A\u0647", "500,000 \u062C\u0646\u064A\u0647", "1,000,000 \u062C\u0646\u064A\u0647", "600,000 \u062C\u0646\u064A\u0647"],
      detail: "\u0627\u062A\u0641\u0642 \u0627\u0644\u0637\u0631\u0641\u0627\u0646 \u0639\u0644\u0649 10,000,000 \u062C\u0646\u064A\u0647\u060C \u0628\u0632\u064A\u0627\u062F\u0629 1,000,000 \u062C\u0646\u064A\u0647 \u0639\u0644\u0649 \u0627\u0644\u0637\u0644\u0628 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u0628\u0627\u0644\u063A 9,000,000 \u062C\u0646\u064A\u0647."
    }
  },
  {
    level: "hard",
    source: "/curlit/",
    topic: "difference",
    correct: 2,
    en: {
      prompt: "Curlit asked for EGP 2,000,000. How much higher was the on-air deal amount?",
      options: ["EGP 1,500,000", "EGP 5,000,000", "EGP 3,000,000", "EGP 2,000,000"],
      detail: "The agreed amount was EGP 5,000,000. Subtract the opening ask of EGP 2,000,000 to get EGP 3,000,000."
    },
    ar: {
      prompt: "\u0637\u0644\u0628 \u0641\u0631\u064A\u0642 \u0643\u064A\u0631\u0644\u064A\u062A 2,000,000 \u062C\u0646\u064A\u0647. \u0643\u0645 \u0632\u0627\u062F \u0645\u0628\u0644\u063A \u0627\u0644\u0627\u062A\u0641\u0627\u0642 \u0639\u0644\u0649 \u0627\u0644\u0647\u0648\u0627\u0621 \u0639\u0646 \u0627\u0644\u0645\u0628\u0644\u063A \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u061F",
      options: ["1,500,000 \u062C\u0646\u064A\u0647", "5,000,000 \u062C\u0646\u064A\u0647", "3,000,000 \u062C\u0646\u064A\u0647", "2,000,000 \u062C\u0646\u064A\u0647"],
      detail: "\u0627\u062A\u0641\u0642 \u0627\u0644\u0637\u0631\u0641\u0627\u0646 \u0639\u0644\u0649 5,000,000 \u062C\u0646\u064A\u0647\u060C \u0628\u0632\u064A\u0627\u062F\u0629 3,000,000 \u062C\u0646\u064A\u0647 \u0639\u0644\u0649 \u0627\u0644\u0637\u0644\u0628 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u0628\u0627\u0644\u063A 2,000,000 \u062C\u0646\u064A\u0647."
    }
  },
  {
    level: "hard",
    source: "/loop/",
    topic: "difference",
    correct: 0,
    en: {
      prompt: "Loop asked for EGP 6,000,000. How much higher was the on-air deal amount?",
      options: ["EGP 4,000,000", "EGP 2,000,000", "EGP 3,500,000", "EGP 8,000,000"],
      detail: "The agreed amount was EGP 10,000,000. Subtract the opening ask of EGP 6,000,000 to get EGP 4,000,000."
    },
    ar: {
      prompt: "\u0637\u0644\u0628 \u0641\u0631\u064A\u0642 \u0644\u0648\u0628 6,000,000 \u062C\u0646\u064A\u0647. \u0643\u0645 \u0632\u0627\u062F \u0645\u0628\u0644\u063A \u0627\u0644\u0627\u062A\u0641\u0627\u0642 \u0639\u0644\u0649 \u0627\u0644\u0647\u0648\u0627\u0621 \u0639\u0646 \u0627\u0644\u0645\u0628\u0644\u063A \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u061F",
      options: ["4,000,000 \u062C\u0646\u064A\u0647", "2,000,000 \u062C\u0646\u064A\u0647", "3,500,000 \u062C\u0646\u064A\u0647", "8,000,000 \u062C\u0646\u064A\u0647"],
      detail: "\u0627\u062A\u0641\u0642 \u0627\u0644\u0637\u0631\u0641\u0627\u0646 \u0639\u0644\u0649 10,000,000 \u062C\u0646\u064A\u0647\u060C \u0628\u0632\u064A\u0627\u062F\u0629 4,000,000 \u062C\u0646\u064A\u0647 \u0639\u0644\u0649 \u0627\u0644\u0637\u0644\u0628 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u0628\u0627\u0644\u063A 6,000,000 \u062C\u0646\u064A\u0647."
    }
  },
  {
    level: "hard",
    source: "/connecto/",
    topic: "difference",
    correct: 2,
    en: {
      prompt: "Connecto asked for EGP 5,000,000. How much higher was the on-air deal amount?",
      options: ["EGP 800,000", "EGP 700,000", "EGP 1,000,000", "EGP 900,000"],
      detail: "The agreed amount was EGP 6,000,000. Subtract the opening ask of EGP 5,000,000 to get EGP 1,000,000."
    },
    ar: {
      prompt: "\u0637\u0644\u0628 \u0641\u0631\u064A\u0642 \u0643\u0648\u0646\u0643\u062A\u0648 5,000,000 \u062C\u0646\u064A\u0647. \u0643\u0645 \u0632\u0627\u062F \u0645\u0628\u0644\u063A \u0627\u0644\u0627\u062A\u0641\u0627\u0642 \u0639\u0644\u0649 \u0627\u0644\u0647\u0648\u0627\u0621 \u0639\u0646 \u0627\u0644\u0645\u0628\u0644\u063A \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u061F",
      options: ["800,000 \u062C\u0646\u064A\u0647", "700,000 \u062C\u0646\u064A\u0647", "1,000,000 \u062C\u0646\u064A\u0647", "900,000 \u062C\u0646\u064A\u0647"],
      detail: "\u0627\u062A\u0641\u0642 \u0627\u0644\u0637\u0631\u0641\u0627\u0646 \u0639\u0644\u0649 6,000,000 \u062C\u0646\u064A\u0647\u060C \u0628\u0632\u064A\u0627\u062F\u0629 1,000,000 \u062C\u0646\u064A\u0647 \u0639\u0644\u0649 \u0627\u0644\u0637\u0644\u0628 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u0628\u0627\u0644\u063A 5,000,000 \u062C\u0646\u064A\u0647."
    }
  },
  {
    level: "hard",
    source: "/scentora/",
    topic: "difference",
    correct: 0,
    en: {
      prompt: "Scentora asked for EGP 400,000. How much higher was the on-air deal amount?",
      options: ["EGP 100,000", "EGP 200,000", "EGP 150,000", "EGP 50,000"],
      detail: "The agreed amount was EGP 500,000. Subtract the opening ask of EGP 400,000 to get EGP 100,000."
    },
    ar: {
      prompt: "\u0637\u0644\u0628 \u0641\u0631\u064A\u0642 \u0633\u0646\u062A\u0648\u0631\u0627 400,000 \u062C\u0646\u064A\u0647. \u0643\u0645 \u0632\u0627\u062F \u0645\u0628\u0644\u063A \u0627\u0644\u0627\u062A\u0641\u0627\u0642 \u0639\u0644\u0649 \u0627\u0644\u0647\u0648\u0627\u0621 \u0639\u0646 \u0627\u0644\u0645\u0628\u0644\u063A \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u061F",
      options: ["100,000 \u062C\u0646\u064A\u0647", "200,000 \u062C\u0646\u064A\u0647", "150,000 \u062C\u0646\u064A\u0647", "50,000 \u062C\u0646\u064A\u0647"],
      detail: "\u0627\u062A\u0641\u0642 \u0627\u0644\u0637\u0631\u0641\u0627\u0646 \u0639\u0644\u0649 500,000 \u062C\u0646\u064A\u0647\u060C \u0628\u0632\u064A\u0627\u062F\u0629 100,000 \u062C\u0646\u064A\u0647 \u0639\u0644\u0649 \u0627\u0644\u0637\u0644\u0628 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u0628\u0627\u0644\u063A 400,000 \u062C\u0646\u064A\u0647."
    }
  },
  {
    level: "hard",
    source: "/pickles/",
    topic: "difference",
    correct: 2,
    en: {
      prompt: "Pickles asked for EGP 1,000,000. How much higher was the on-air deal amount?",
      options: ["EGP 900,000", "EGP 300,000", "EGP 600,000", "EGP 1,000,000"],
      detail: "The agreed amount was EGP 1,600,000. Subtract the opening ask of EGP 1,000,000 to get EGP 600,000."
    },
    ar: {
      prompt: "\u0637\u0644\u0628 \u0641\u0631\u064A\u0642 \u0628\u064A\u0643\u0644\u0632 1,000,000 \u062C\u0646\u064A\u0647. \u0643\u0645 \u0632\u0627\u062F \u0645\u0628\u0644\u063A \u0627\u0644\u0627\u062A\u0641\u0627\u0642 \u0639\u0644\u0649 \u0627\u0644\u0647\u0648\u0627\u0621 \u0639\u0646 \u0627\u0644\u0645\u0628\u0644\u063A \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u061F",
      options: ["900,000 \u062C\u0646\u064A\u0647", "300,000 \u062C\u0646\u064A\u0647", "600,000 \u062C\u0646\u064A\u0647", "1,000,000 \u062C\u0646\u064A\u0647"],
      detail: "\u0627\u062A\u0641\u0642 \u0627\u0644\u0637\u0631\u0641\u0627\u0646 \u0639\u0644\u0649 1,600,000 \u062C\u0646\u064A\u0647\u060C \u0628\u0632\u064A\u0627\u062F\u0629 600,000 \u062C\u0646\u064A\u0647 \u0639\u0644\u0649 \u0627\u0644\u0637\u0644\u0628 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u0628\u0627\u0644\u063A 1,000,000 \u062C\u0646\u064A\u0647."
    }
  },
  {
    level: "medium",
    source: "/mawared/",
    topic: "investor",
    correct: 2,
    en: {
      prompt: "Who agreed to invest in MaWard on the show?",
      options: ["Abdallah Sallam", "Ahmed El Sewedy", "Ayman Abbas", "Mohamed Ismail Mansour"],
      detail: "Ayman Abbas agreed on air to invest EGP 2,500,000 for 51% of MaWard."
    },
    ar: {
      prompt: "\u0645\u064E\u0646 \u0627\u0644\u0645\u0633\u062A\u062B\u0645\u0631 \u0627\u0644\u0630\u064A \u0627\u062A\u0641\u0642 \u0645\u0639\u0647 \u0641\u0631\u064A\u0642 \u0645\u0627\u0648\u0631\u062F \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C\u061F",
      options: ["\u0639\u0628\u062F \u0627\u0644\u0644\u0647 \u0633\u0644\u0627\u0645", "\u0623\u062D\u0645\u062F \u0627\u0644\u0633\u0648\u064A\u062F\u064A", "\u0623\u064A\u0645\u0646 \u0639\u0628\u0627\u0633", "\u0645\u062D\u0645\u062F \u0625\u0633\u0645\u0627\u0639\u064A\u0644 \u0645\u0646\u0635\u0648\u0631"],
      detail: "\u0627\u062A\u0641\u0642 \u0641\u0631\u064A\u0642 \u0645\u0627\u0648\u0631\u062F \u0645\u0639 \u0623\u064A\u0645\u0646 \u0639\u0628\u0627\u0633 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C \u0639\u0644\u0649 2,500,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 51% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629."
    }
  },
  {
    level: "medium",
    source: "/serket/",
    topic: "investor",
    correct: 0,
    en: {
      prompt: "Whose offer did Serket accept on air?",
      options: ["Abdallah Sallam", "Ahmed El Sewedy", "Ahmed Tarek Khalil", "Dina Ghabbour"],
      detail: "Abdallah Sallam agreed on air to invest EGP 1,000,000 for 30% of Serket."
    },
    ar: {
      prompt: "\u0645\u064E\u0646 \u0635\u0627\u062D\u0628 \u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u0630\u064A \u0642\u0628\u0644\u0647 \u0641\u0631\u064A\u0642 \u0633\u064A\u0631\u0643\u062A \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C\u061F",
      options: ["\u0639\u0628\u062F \u0627\u0644\u0644\u0647 \u0633\u0644\u0627\u0645", "\u0623\u062D\u0645\u062F \u0627\u0644\u0633\u0648\u064A\u062F\u064A", "\u0623\u062D\u0645\u062F \u0637\u0627\u0631\u0642 \u062E\u0644\u064A\u0644", "\u062F\u064A\u0646\u0627 \u063A\u0628\u0648\u0631"],
      detail: "\u0627\u062A\u0641\u0642 \u0641\u0631\u064A\u0642 \u0633\u064A\u0631\u0643\u062A \u0645\u0639 \u0639\u0628\u062F \u0627\u0644\u0644\u0647 \u0633\u0644\u0627\u0645 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C \u0639\u0644\u0649 1,000,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 30% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629."
    }
  },
  {
    level: "medium",
    source: "/calmy/",
    topic: "investor",
    correct: 1,
    en: {
      prompt: "Whose offer did Calmy accept on air?",
      options: ["Abdallah Sallam", "Mohamed Ismail Mansour", "Dina Ghabbour", "Ahmed El Sewedy"],
      detail: "Mohamed Ismail Mansour agreed on air to invest EGP 2,000,000 for 25% of Calmy."
    },
    ar: {
      prompt: "\u0645\u064E\u0646 \u0635\u0627\u062D\u0628 \u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u0630\u064A \u0642\u0628\u0644\u0647 \u0641\u0631\u064A\u0642 \u0643\u0627\u0644\u0645\u064A \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C\u061F",
      options: ["\u0639\u0628\u062F \u0627\u0644\u0644\u0647 \u0633\u0644\u0627\u0645", "\u0645\u062D\u0645\u062F \u0625\u0633\u0645\u0627\u0639\u064A\u0644 \u0645\u0646\u0635\u0648\u0631", "\u062F\u064A\u0646\u0627 \u063A\u0628\u0648\u0631", "\u0623\u062D\u0645\u062F \u0627\u0644\u0633\u0648\u064A\u062F\u064A"],
      detail: "\u0627\u062A\u0641\u0642 \u0641\u0631\u064A\u0642 \u0643\u0627\u0644\u0645\u064A \u0645\u0639 \u0645\u062D\u0645\u062F \u0625\u0633\u0645\u0627\u0639\u064A\u0644 \u0645\u0646\u0635\u0648\u0631 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C \u0639\u0644\u0649 2,000,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 25% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629."
    }
  },
  {
    level: "medium",
    source: "/tomatiki/",
    topic: "investor",
    correct: 3,
    en: {
      prompt: "Whose offer did Tomatiki accept on air?",
      options: ["Mohamed Farouk", "Mohamed Ismail Mansour", "Ayman Abbas", "Ahmed El Sewedy"],
      detail: "Ahmed El Sewedy agreed on air to invest EGP 2,000,000 for 50% of Tomatiki."
    },
    ar: {
      prompt: "\u0645\u064E\u0646 \u0635\u0627\u062D\u0628 \u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u0630\u064A \u0642\u0628\u0644\u0647 \u0641\u0631\u064A\u0642 \u062A\u0648\u0645\u0627\u062A\u064A\u0643\u064A \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C\u061F",
      options: ["\u0645\u062D\u0645\u062F \u0641\u0627\u0631\u0648\u0642", "\u0645\u062D\u0645\u062F \u0625\u0633\u0645\u0627\u0639\u064A\u0644 \u0645\u0646\u0635\u0648\u0631", "\u0623\u064A\u0645\u0646 \u0639\u0628\u0627\u0633", "\u0623\u062D\u0645\u062F \u0627\u0644\u0633\u0648\u064A\u062F\u064A"],
      detail: "\u0627\u062A\u0641\u0642 \u0641\u0631\u064A\u0642 \u062A\u0648\u0645\u0627\u062A\u064A\u0643\u064A \u0645\u0639 \u0623\u062D\u0645\u062F \u0627\u0644\u0633\u0648\u064A\u062F\u064A \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C \u0639\u0644\u0649 2,000,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 50% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629."
    }
  },
  {
    level: "medium",
    source: "/shaghalny/",
    topic: "investor",
    correct: 1,
    en: {
      prompt: "Whose offer did Shaghalny accept on air?",
      options: ["Abdallah Sallam", "Ayman Abbas", "Dina Ghabbour", "Mohamed Ismail Mansour"],
      detail: "Ayman Abbas agreed on air to invest EGP 5,000,000 for 35% of Shaghalny."
    },
    ar: {
      prompt: "\u0645\u064E\u0646 \u0635\u0627\u062D\u0628 \u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u0630\u064A \u0642\u0628\u0644\u0647 \u0641\u0631\u064A\u0642 \u0634\u063A\u0644\u0646\u064A \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C\u061F",
      options: ["\u0639\u0628\u062F \u0627\u0644\u0644\u0647 \u0633\u0644\u0627\u0645", "\u0623\u064A\u0645\u0646 \u0639\u0628\u0627\u0633", "\u062F\u064A\u0646\u0627 \u063A\u0628\u0648\u0631", "\u0645\u062D\u0645\u062F \u0625\u0633\u0645\u0627\u0639\u064A\u0644 \u0645\u0646\u0635\u0648\u0631"],
      detail: "\u0627\u062A\u0641\u0642 \u0641\u0631\u064A\u0642 \u0634\u063A\u0644\u0646\u064A \u0645\u0639 \u0623\u064A\u0645\u0646 \u0639\u0628\u0627\u0633 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C \u0639\u0644\u0649 5,000,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 35% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629."
    }
  },
  {
    level: "medium",
    source: "/supply-list/",
    topic: "investor",
    correct: 3,
    en: {
      prompt: "Who agreed to invest in Supply List on the show?",
      options: ["Ahmed Tarek Khalil", "Ahmed El Sewedy", "Abdallah Sallam", "Mohamed Farouk"],
      detail: "Mohamed Farouk agreed on air to invest EGP 4,000,000 for 51% of Supply List."
    },
    ar: {
      prompt: "\u0645\u064E\u0646 \u0627\u0644\u0645\u0633\u062A\u062B\u0645\u0631 \u0627\u0644\u0630\u064A \u0627\u062A\u0641\u0642 \u0645\u0639\u0647 \u0641\u0631\u064A\u0642 \u0633\u0628\u0644\u0627\u064A \u0644\u064A\u0633\u062A \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C\u061F",
      options: ["\u0623\u062D\u0645\u062F \u0637\u0627\u0631\u0642 \u062E\u0644\u064A\u0644", "\u0623\u062D\u0645\u062F \u0627\u0644\u0633\u0648\u064A\u062F\u064A", "\u0639\u0628\u062F \u0627\u0644\u0644\u0647 \u0633\u0644\u0627\u0645", "\u0645\u062D\u0645\u062F \u0641\u0627\u0631\u0648\u0642"],
      detail: "\u0627\u062A\u0641\u0642 \u0641\u0631\u064A\u0642 \u0633\u0628\u0644\u0627\u064A \u0644\u064A\u0633\u062A \u0645\u0639 \u0645\u062D\u0645\u062F \u0641\u0627\u0631\u0648\u0642 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C \u0639\u0644\u0649 4,000,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 51% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629."
    }
  },
  {
    level: "medium",
    source: "/country-house/",
    topic: "investor",
    correct: 1,
    en: {
      prompt: "Who agreed to invest in Country House on the show?",
      options: ["Dina Ghabbour", "Ahmed Tarek Khalil", "Ayman Abbas", "Abdallah Sallam"],
      detail: "Ahmed Tarek Khalil agreed on air to invest EGP 1,500,000 for 50% of Country House."
    },
    ar: {
      prompt: "\u0645\u064E\u0646 \u0627\u0644\u0645\u0633\u062A\u062B\u0645\u0631 \u0627\u0644\u0630\u064A \u0627\u062A\u0641\u0642 \u0645\u0639\u0647 \u0641\u0631\u064A\u0642 \u0643\u0648\u0646\u062A\u0631\u064A \u0647\u0627\u0648\u0633 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C\u061F",
      options: ["\u062F\u064A\u0646\u0627 \u063A\u0628\u0648\u0631", "\u0623\u062D\u0645\u062F \u0637\u0627\u0631\u0642 \u062E\u0644\u064A\u0644", "\u0623\u064A\u0645\u0646 \u0639\u0628\u0627\u0633", "\u0639\u0628\u062F \u0627\u0644\u0644\u0647 \u0633\u0644\u0627\u0645"],
      detail: "\u0627\u062A\u0641\u0642 \u0641\u0631\u064A\u0642 \u0643\u0648\u0646\u062A\u0631\u064A \u0647\u0627\u0648\u0633 \u0645\u0639 \u0623\u062D\u0645\u062F \u0637\u0627\u0631\u0642 \u062E\u0644\u064A\u0644 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C \u0639\u0644\u0649 1,500,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 50% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629."
    }
  },
  {
    level: "medium",
    source: "/the-potcast/",
    topic: "investor",
    correct: 0,
    en: {
      prompt: "Who agreed to invest in The Potcast Productions on the show?",
      options: ["Dina Ghabbour", "Mohamed Farouk", "Mohamed Ismail Mansour", "Ayman Abbas"],
      detail: "Dina Ghabbour agreed on air to invest EGP 6,000,000 for 20% of The Potcast Productions."
    },
    ar: {
      prompt: "\u0645\u064E\u0646 \u0627\u0644\u0645\u0633\u062A\u062B\u0645\u0631 \u0627\u0644\u0630\u064A \u0627\u062A\u0641\u0642 \u0645\u0639\u0647 \u0641\u0631\u064A\u0642 \u0630\u0627 \u0628\u0648\u062A\u0643\u0627\u0633\u062A \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C\u061F",
      options: ["\u062F\u064A\u0646\u0627 \u063A\u0628\u0648\u0631", "\u0645\u062D\u0645\u062F \u0641\u0627\u0631\u0648\u0642", "\u0645\u062D\u0645\u062F \u0625\u0633\u0645\u0627\u0639\u064A\u0644 \u0645\u0646\u0635\u0648\u0631", "\u0623\u064A\u0645\u0646 \u0639\u0628\u0627\u0633"],
      detail: "\u0627\u062A\u0641\u0642 \u0641\u0631\u064A\u0642 \u0630\u0627 \u0628\u0648\u062A\u0643\u0627\u0633\u062A \u0645\u0639 \u062F\u064A\u0646\u0627 \u063A\u0628\u0648\u0631 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C \u0639\u0644\u0649 6,000,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 20% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629."
    }
  },
  {
    level: "medium",
    source: "/masafa/",
    topic: "investor",
    correct: 2,
    en: {
      prompt: "Whose offer did Masafa accept on air?",
      options: ["Mohamed Farouk", "Ahmed El Sewedy", "Ayman Abbas", "Ahmed Tarek Khalil"],
      detail: "Ayman Abbas agreed on air to invest EGP 5,000,000 for 50% of Masafa."
    },
    ar: {
      prompt: "\u0645\u064E\u0646 \u0635\u0627\u062D\u0628 \u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u0630\u064A \u0642\u0628\u0644\u0647 \u0641\u0631\u064A\u0642 \u0645\u0633\u0627\u0641\u0629 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C\u061F",
      options: ["\u0645\u062D\u0645\u062F \u0641\u0627\u0631\u0648\u0642", "\u0623\u062D\u0645\u062F \u0627\u0644\u0633\u0648\u064A\u062F\u064A", "\u0623\u064A\u0645\u0646 \u0639\u0628\u0627\u0633", "\u0623\u062D\u0645\u062F \u0637\u0627\u0631\u0642 \u062E\u0644\u064A\u0644"],
      detail: "\u0627\u062A\u0641\u0642 \u0641\u0631\u064A\u0642 \u0645\u0633\u0627\u0641\u0629 \u0645\u0639 \u0623\u064A\u0645\u0646 \u0639\u0628\u0627\u0633 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C \u0639\u0644\u0649 5,000,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 50% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629."
    }
  },
  {
    level: "medium",
    source: "/carpetivity/",
    topic: "investor",
    correct: 0,
    en: {
      prompt: "Whose offer did Carpetivity accept on air?",
      options: ["Dina Ghabbour", "Ahmed Tarek Khalil", "Ayman Abbas", "Mohamed Ismail Mansour"],
      detail: "Dina Ghabbour agreed on air to invest EGP 2,000,000 for 35% of Carpetivity."
    },
    ar: {
      prompt: "\u0645\u064E\u0646 \u0635\u0627\u062D\u0628 \u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u0630\u064A \u0642\u0628\u0644\u0647 \u0641\u0631\u064A\u0642 \u0643\u0627\u0631\u0628\u064A\u062A\u064A\u0641\u064A\u062A\u064A \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C\u061F",
      options: ["\u062F\u064A\u0646\u0627 \u063A\u0628\u0648\u0631", "\u0623\u062D\u0645\u062F \u0637\u0627\u0631\u0642 \u062E\u0644\u064A\u0644", "\u0623\u064A\u0645\u0646 \u0639\u0628\u0627\u0633", "\u0645\u062D\u0645\u062F \u0625\u0633\u0645\u0627\u0639\u064A\u0644 \u0645\u0646\u0635\u0648\u0631"],
      detail: "\u0627\u062A\u0641\u0642 \u0641\u0631\u064A\u0642 \u0643\u0627\u0631\u0628\u064A\u062A\u064A\u0641\u064A\u062A\u064A \u0645\u0639 \u062F\u064A\u0646\u0627 \u063A\u0628\u0648\u0631 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C \u0639\u0644\u0649 2,000,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 35% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629."
    }
  },
  {
    level: "medium",
    source: "/ostrich-land/",
    topic: "investor",
    correct: 0,
    en: {
      prompt: "Who agreed to invest in Ostrich Land on the show?",
      options: ["Ahmed Tarek Khalil", "Ahmed El Sewedy", "Ayman Abbas", "Dina Ghabbour"],
      detail: "Ahmed Tarek Khalil agreed on air to invest EGP 9,000,000 for 45% of Ostrich Land."
    },
    ar: {
      prompt: "\u0645\u064E\u0646 \u0627\u0644\u0645\u0633\u062A\u062B\u0645\u0631 \u0627\u0644\u0630\u064A \u0627\u062A\u0641\u0642 \u0645\u0639\u0647 \u0641\u0631\u064A\u0642 \u0623\u0648\u0633\u062A\u0631\u064A\u062A\u0634 \u0644\u0627\u0646\u062F \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C\u061F",
      options: ["\u0623\u062D\u0645\u062F \u0637\u0627\u0631\u0642 \u062E\u0644\u064A\u0644", "\u0623\u062D\u0645\u062F \u0627\u0644\u0633\u0648\u064A\u062F\u064A", "\u0623\u064A\u0645\u0646 \u0639\u0628\u0627\u0633", "\u062F\u064A\u0646\u0627 \u063A\u0628\u0648\u0631"],
      detail: "\u0627\u062A\u0641\u0642 \u0641\u0631\u064A\u0642 \u0623\u0648\u0633\u062A\u0631\u064A\u062A\u0634 \u0644\u0627\u0646\u062F \u0645\u0639 \u0623\u062D\u0645\u062F \u0637\u0627\u0631\u0642 \u062E\u0644\u064A\u0644 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C \u0639\u0644\u0649 9,000,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 45% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629."
    }
  },
  {
    level: "medium",
    source: "/monsters-table/",
    topic: "investor",
    correct: 0,
    en: {
      prompt: "Who agreed to invest in Monster's Table on the show?",
      options: ["Abdallah Sallam", "Ayman Abbas", "Mohamed Ismail Mansour", "Ahmed Tarek Khalil"],
      detail: "Abdallah Sallam agreed on air to invest EGP 3,000,000 for 30% of Monster's Table."
    },
    ar: {
      prompt: "\u0645\u064E\u0646 \u0627\u0644\u0645\u0633\u062A\u062B\u0645\u0631 \u0627\u0644\u0630\u064A \u0627\u062A\u0641\u0642 \u0645\u0639\u0647 \u0641\u0631\u064A\u0642 \u0645\u0648\u0646\u0633\u062A\u0631\u0632 \u062A\u064A\u0628\u0644 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C\u061F",
      options: ["\u0639\u0628\u062F \u0627\u0644\u0644\u0647 \u0633\u0644\u0627\u0645", "\u0623\u064A\u0645\u0646 \u0639\u0628\u0627\u0633", "\u0645\u062D\u0645\u062F \u0625\u0633\u0645\u0627\u0639\u064A\u0644 \u0645\u0646\u0635\u0648\u0631", "\u0623\u062D\u0645\u062F \u0637\u0627\u0631\u0642 \u062E\u0644\u064A\u0644"],
      detail: "\u0627\u062A\u0641\u0642 \u0641\u0631\u064A\u0642 \u0645\u0648\u0646\u0633\u062A\u0631\u0632 \u062A\u064A\u0628\u0644 \u0645\u0639 \u0639\u0628\u062F \u0627\u0644\u0644\u0647 \u0633\u0644\u0627\u0645 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C \u0639\u0644\u0649 3,000,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 30% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629."
    }
  },
  {
    level: "medium",
    source: "/runners-delivery/",
    topic: "investor",
    correct: 3,
    en: {
      prompt: "Whose offer did Runners accept on air?",
      options: ["Ayman Abbas", "Mohamed Farouk", "Ahmed El Sewedy", "Abdallah Sallam"],
      detail: "Abdallah Sallam agreed on air to invest EGP 500,000 for 20% of Runners."
    },
    ar: {
      prompt: "\u0645\u064E\u0646 \u0635\u0627\u062D\u0628 \u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u0630\u064A \u0642\u0628\u0644\u0647 \u0641\u0631\u064A\u0642 \u0631\u0627\u0646\u0631\u0632 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C\u061F",
      options: ["\u0623\u064A\u0645\u0646 \u0639\u0628\u0627\u0633", "\u0645\u062D\u0645\u062F \u0641\u0627\u0631\u0648\u0642", "\u0623\u062D\u0645\u062F \u0627\u0644\u0633\u0648\u064A\u062F\u064A", "\u0639\u0628\u062F \u0627\u0644\u0644\u0647 \u0633\u0644\u0627\u0645"],
      detail: "\u0627\u062A\u0641\u0642 \u0641\u0631\u064A\u0642 \u0631\u0627\u0646\u0631\u0632 \u0645\u0639 \u0639\u0628\u062F \u0627\u0644\u0644\u0647 \u0633\u0644\u0627\u0645 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C \u0639\u0644\u0649 500,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 20% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629."
    }
  },
  {
    level: "medium",
    source: "/havana-socks/",
    topic: "investor",
    correct: 0,
    en: {
      prompt: "Whose offer did HAVANA accept on air?",
      options: ["Ayman Abbas", "Ahmed El Sewedy", "Mohamed Ismail Mansour", "Mohamed Farouk"],
      detail: "Ayman Abbas agreed on air to invest EGP 5,000,000 for 25% of HAVANA."
    },
    ar: {
      prompt: "\u0645\u064E\u0646 \u0635\u0627\u062D\u0628 \u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u0630\u064A \u0642\u0628\u0644\u0647 \u0641\u0631\u064A\u0642 \u0647\u0627\u0641\u0627\u0646\u0627 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C\u061F",
      options: ["\u0623\u064A\u0645\u0646 \u0639\u0628\u0627\u0633", "\u0623\u062D\u0645\u062F \u0627\u0644\u0633\u0648\u064A\u062F\u064A", "\u0645\u062D\u0645\u062F \u0625\u0633\u0645\u0627\u0639\u064A\u0644 \u0645\u0646\u0635\u0648\u0631", "\u0645\u062D\u0645\u062F \u0641\u0627\u0631\u0648\u0642"],
      detail: "\u0627\u062A\u0641\u0642 \u0641\u0631\u064A\u0642 \u0647\u0627\u0641\u0627\u0646\u0627 \u0645\u0639 \u0623\u064A\u0645\u0646 \u0639\u0628\u0627\u0633 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C \u0639\u0644\u0649 5,000,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 25% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629."
    }
  },
  {
    level: "medium",
    source: "/bouga/",
    topic: "investor",
    correct: 0,
    en: {
      prompt: "Whose offer did Bouga accept on air?",
      options: ["Mohamed Farouk", "Dina Ghabbour", "Mohamed Ismail Mansour", "Abdallah Sallam"],
      detail: "Mohamed Farouk agreed on air to invest EGP 500,000 for 15% of Bouga."
    },
    ar: {
      prompt: "\u0645\u064E\u0646 \u0635\u0627\u062D\u0628 \u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u0630\u064A \u0642\u0628\u0644\u0647 \u0641\u0631\u064A\u0642 \u0628\u0648\u062C\u0627 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C\u061F",
      options: ["\u0645\u062D\u0645\u062F \u0641\u0627\u0631\u0648\u0642", "\u062F\u064A\u0646\u0627 \u063A\u0628\u0648\u0631", "\u0645\u062D\u0645\u062F \u0625\u0633\u0645\u0627\u0639\u064A\u0644 \u0645\u0646\u0635\u0648\u0631", "\u0639\u0628\u062F \u0627\u0644\u0644\u0647 \u0633\u0644\u0627\u0645"],
      detail: "\u0627\u062A\u0641\u0642 \u0641\u0631\u064A\u0642 \u0628\u0648\u062C\u0627 \u0645\u0639 \u0645\u062D\u0645\u062F \u0641\u0627\u0631\u0648\u0642 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C \u0639\u0644\u0649 500,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 15% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629."
    }
  },
  {
    level: "medium",
    source: "/hawk/",
    topic: "investor",
    correct: 1,
    en: {
      prompt: "Whose offer did Hawk accept on air?",
      options: ["Abdallah Sallam", "Ahmed Tarek Khalil", "Mohamed Farouk", "Ayman Abbas"],
      detail: "Ahmed Tarek Khalil agreed on air to invest EGP 15,000,000 for 50% of Hawk."
    },
    ar: {
      prompt: "\u0645\u064E\u0646 \u0635\u0627\u062D\u0628 \u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u0630\u064A \u0642\u0628\u0644\u0647 \u0641\u0631\u064A\u0642 \u0647\u0648\u0643 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C\u061F",
      options: ["\u0639\u0628\u062F \u0627\u0644\u0644\u0647 \u0633\u0644\u0627\u0645", "\u0623\u062D\u0645\u062F \u0637\u0627\u0631\u0642 \u062E\u0644\u064A\u0644", "\u0645\u062D\u0645\u062F \u0641\u0627\u0631\u0648\u0642", "\u0623\u064A\u0645\u0646 \u0639\u0628\u0627\u0633"],
      detail: "\u0627\u062A\u0641\u0642 \u0641\u0631\u064A\u0642 \u0647\u0648\u0643 \u0645\u0639 \u0623\u062D\u0645\u062F \u0637\u0627\u0631\u0642 \u062E\u0644\u064A\u0644 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C \u0639\u0644\u0649 15,000,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 50% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629."
    }
  },
  {
    level: "medium",
    source: "/asfoura/",
    topic: "deal",
    correct: 2,
    en: {
      prompt: "What stake was agreed on air for EGP 2,500,000 in Asfoura?",
      options: ["45%", "15%", "30%", "60%"],
      detail: "The agreement in Season 1, Episode 11 put the investors\u2019 combined stake at 30% for EGP 2,500,000."
    },
    ar: {
      prompt: "\u0627\u062A\u0641\u0642 \u0641\u0631\u064A\u0642 \u0639\u0635\u0641\u0648\u0631\u0629 \u0645\u0639 \u0627\u0644\u0645\u0633\u062A\u062B\u0645\u0631\u064A\u0646 \u0639\u0644\u0649 2,500,000 \u062C\u0646\u064A\u0647. \u0643\u0645 \u0628\u0644\u063A\u062A \u062D\u0635\u062A\u0647\u0645\u061F",
      options: ["45%", "15%", "30%", "60%"],
      detail: "\u0628\u0644\u063A \u0625\u062C\u0645\u0627\u0644\u064A \u062D\u0635\u0629 \u0627\u0644\u0645\u0633\u062A\u062B\u0645\u0631\u064A\u0646 30% \u0645\u0642\u0627\u0628\u0644 2,500,000 \u062C\u0646\u064A\u0647 \u0641\u064A \u0627\u0644\u062D\u0644\u0642\u0629 11 \u0645\u0646 \u0627\u0644\u0645\u0648\u0633\u0645 1."
    }
  },
  {
    level: "medium",
    source: "/blooms-egypt/",
    topic: "deal",
    correct: 3,
    en: {
      prompt: "How much did the sharks agree to put into Blooms Egypt for 50%?",
      options: ["EGP 6,000,000", "EGP 18,000,000", "EGP 10,000,000", "EGP 8,000,000"],
      detail: "The agreement in Season 2, Episode 1 put the investors\u2019 combined stake at 50% for EGP 8,000,000."
    },
    ar: {
      prompt: "\u0645\u0627 \u0627\u0644\u0645\u0628\u0644\u063A \u0627\u0644\u0630\u064A \u0627\u062A\u0641\u0642 \u0627\u0644\u0645\u0633\u062A\u062B\u0645\u0631\u0648\u0646 \u0639\u0644\u0649 \u0627\u0633\u062A\u062B\u0645\u0627\u0631\u0647 \u0641\u064A \u0628\u0644\u0648\u0645\u0632 \u0625\u064A\u062C\u064A\u0628\u062A \u0645\u0642\u0627\u0628\u0644 50% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629\u061F",
      options: ["6,000,000 \u062C\u0646\u064A\u0647", "18,000,000 \u062C\u0646\u064A\u0647", "10,000,000 \u062C\u0646\u064A\u0647", "8,000,000 \u062C\u0646\u064A\u0647"],
      detail: "\u0641\u064A \u0627\u0644\u062D\u0644\u0642\u0629 1 \u0645\u0646 \u0627\u0644\u0645\u0648\u0633\u0645 2\u060C \u0627\u062A\u0641\u0642 \u0627\u0644\u0637\u0631\u0641\u0627\u0646 \u0639\u0644\u0649 8,000,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 50% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629."
    }
  },
  {
    level: "medium",
    source: "/simplex/",
    topic: "deal",
    correct: 3,
    en: {
      prompt: "The Simplex deal was worth EGP 50,000,000 on air. What stake did the two sides agree on?",
      options: ["10%", "25%", "30%", "27.5%"],
      detail: "The agreement in Season 2, Episode 5 put the investors\u2019 combined stake at 27.5% for EGP 50,000,000."
    },
    ar: {
      prompt: "\u0627\u062A\u0641\u0642 \u0641\u0631\u064A\u0642 \u0633\u064A\u0645\u0628\u0644\u0643\u0633 \u0645\u0639 \u0627\u0644\u0645\u0633\u062A\u062B\u0645\u0631\u064A\u0646 \u0639\u0644\u0649 50,000,000 \u062C\u0646\u064A\u0647. \u0645\u0627 \u062D\u0635\u062A\u0647\u0645 \u0641\u064A \u0627\u0644\u0634\u0631\u0643\u0629\u061F",
      options: ["10%", "25%", "30%", "27.5%"],
      detail: "\u0634\u0647\u062F\u062A \u0627\u0644\u062D\u0644\u0642\u0629 5 \u0645\u0646 \u0627\u0644\u0645\u0648\u0633\u0645 2 \u0627\u062A\u0641\u0627\u0642\u064B\u0627 \u0639\u0644\u0649 \u062D\u0635\u0629 \u0625\u062C\u0645\u0627\u0644\u064A\u0629 \u0642\u062F\u0631\u0647\u0627 27.5% \u0645\u0642\u0627\u0628\u0644 50,000,000 \u062C\u0646\u064A\u0647."
    }
  },
  {
    level: "medium",
    source: "/agricash/",
    topic: "deal",
    correct: 1,
    en: {
      prompt: "What stake was agreed on air for EGP 15,000,000 in Agri Cash?",
      options: ["45%", "40%", "51%", "20%"],
      detail: "The agreement in Season 2, Episode 8 put the investors\u2019 combined stake at 40% for EGP 15,000,000."
    },
    ar: {
      prompt: "\u0645\u0627 \u062D\u0635\u0629 \u0627\u0644\u0645\u0633\u062A\u062B\u0645\u0631\u064A\u0646 \u0641\u064A \u0623\u062C\u0631\u064A \u0643\u0627\u0634 \u0645\u0642\u0627\u0628\u0644 15,000,000 \u062C\u0646\u064A\u0647 \u0648\u0641\u0642 \u0627\u0644\u0627\u062A\u0641\u0627\u0642 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C\u061F",
      options: ["45%", "40%", "51%", "20%"],
      detail: "\u0628\u0644\u063A \u0625\u062C\u0645\u0627\u0644\u064A \u062D\u0635\u0629 \u0627\u0644\u0645\u0633\u062A\u062B\u0645\u0631\u064A\u0646 40% \u0645\u0642\u0627\u0628\u0644 15,000,000 \u062C\u0646\u064A\u0647 \u0641\u064A \u0627\u0644\u062D\u0644\u0642\u0629 8 \u0645\u0646 \u0627\u0644\u0645\u0648\u0633\u0645 2."
    }
  },
  {
    level: "medium",
    source: "/the-maker/",
    topic: "deal",
    correct: 0,
    en: {
      prompt: "What investment did The Maker agree to on air for 35%?",
      options: ["EGP 25,000,000", "EGP 40,000,000", "EGP 15,000,000", "EGP 10,000,000"],
      detail: "The agreement in Season 2, Episode 18 put the investor\u2019s stake at 35% for EGP 25,000,000."
    },
    ar: {
      prompt: "\u0645\u0627 \u0627\u0644\u0645\u0628\u0644\u063A \u0627\u0644\u0630\u064A \u0627\u062A\u0641\u0642 \u0639\u0644\u064A\u0647 \u0641\u0631\u064A\u0642 \u0630\u0627 \u0645\u064A\u0643\u0631 \u0645\u0642\u0627\u0628\u0644 35% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629\u061F",
      options: ["25,000,000 \u062C\u0646\u064A\u0647", "40,000,000 \u062C\u0646\u064A\u0647", "15,000,000 \u062C\u0646\u064A\u0647", "10,000,000 \u062C\u0646\u064A\u0647"],
      detail: "\u0641\u064A \u0627\u0644\u062D\u0644\u0642\u0629 18 \u0645\u0646 \u0627\u0644\u0645\u0648\u0633\u0645 2\u060C \u0627\u062A\u0641\u0642 \u0627\u0644\u0637\u0631\u0641\u0627\u0646 \u0639\u0644\u0649 25,000,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 35% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629."
    }
  },
  {
    level: "medium",
    source: "/the-box/",
    topic: "deal",
    correct: 1,
    en: {
      prompt: "The The Box deal was worth EGP 1,000,000 on air. What stake did the two sides agree on?",
      options: ["25%", "35%", "15%", "30%"],
      detail: "The agreement in Season 2, Episode 19 put the investors\u2019 combined stake at 35% for EGP 1,000,000."
    },
    ar: {
      prompt: "\u0627\u062A\u0641\u0642 \u0641\u0631\u064A\u0642 \u0627\u0644\u0628\u0648\u0643\u0633 \u0645\u0639 \u0627\u0644\u0645\u0633\u062A\u062B\u0645\u0631\u064A\u0646 \u0639\u0644\u0649 1,000,000 \u062C\u0646\u064A\u0647. \u0645\u0627 \u062D\u0635\u062A\u0647\u0645 \u0641\u064A \u0627\u0644\u0634\u0631\u0643\u0629\u061F",
      options: ["25%", "35%", "15%", "30%"],
      detail: "\u0634\u0647\u062F\u062A \u0627\u0644\u062D\u0644\u0642\u0629 19 \u0645\u0646 \u0627\u0644\u0645\u0648\u0633\u0645 2 \u0627\u062A\u0641\u0627\u0642\u064B\u0627 \u0639\u0644\u0649 \u062D\u0635\u0629 \u0625\u062C\u0645\u0627\u0644\u064A\u0629 \u0642\u062F\u0631\u0647\u0627 35% \u0645\u0642\u0627\u0628\u0644 1,000,000 \u062C\u0646\u064A\u0647."
    }
  },
  {
    level: "medium",
    source: "/target-egypt/",
    topic: "deal",
    correct: 1,
    en: {
      prompt: "What stake was agreed on air for EGP 8,500,000 in Targetech?",
      options: ["45%", "50%", "10%", "25%"],
      detail: "The agreement in Season 3, Episode 6 put the investors\u2019 combined stake at 50% for EGP 8,500,000."
    },
    ar: {
      prompt: "\u0627\u062A\u0641\u0642 \u0641\u0631\u064A\u0642 \u062A\u0627\u0631\u062C\u062A\u064A\u0643 \u0645\u0639 \u0627\u0644\u0645\u0633\u062A\u062B\u0645\u0631\u064A\u0646 \u0639\u0644\u0649 8,500,000 \u062C\u0646\u064A\u0647. \u0645\u0627 \u062D\u0635\u062A\u0647\u0645 \u0641\u064A \u0627\u0644\u0634\u0631\u0643\u0629\u061F",
      options: ["45%", "50%", "10%", "25%"],
      detail: "\u0628\u0644\u063A \u0625\u062C\u0645\u0627\u0644\u064A \u062D\u0635\u0629 \u0627\u0644\u0645\u0633\u062A\u062B\u0645\u0631\u064A\u0646 50% \u0645\u0642\u0627\u0628\u0644 8,500,000 \u062C\u0646\u064A\u0647 \u0641\u064A \u0627\u0644\u062D\u0644\u0642\u0629 6 \u0645\u0646 \u0627\u0644\u0645\u0648\u0633\u0645 3."
    }
  },
  {
    level: "medium",
    source: "/roufys/",
    topic: "deal",
    correct: 3,
    en: {
      prompt: "How much did the sharks agree to put into Roufy's for 50%?",
      options: ["EGP 8,000,000", "EGP 20,000,000", "EGP 15,000,000", "EGP 14,000,000"],
      detail: "The agreement in Season 3, Episode 15 put the investors\u2019 combined stake at 50% for EGP 14,000,000."
    },
    ar: {
      prompt: "\u0645\u0627 \u0627\u0644\u0645\u0628\u0644\u063A \u0627\u0644\u0630\u064A \u0627\u062A\u0641\u0642 \u0639\u0644\u064A\u0647 \u0627\u0644\u0645\u0633\u062A\u062B\u0645\u0631\u0648\u0646 \u0645\u0642\u0627\u0628\u0644 50% \u0645\u0646 \u0631\u0648\u0641\u064A\u0632\u061F",
      options: ["8,000,000 \u062C\u0646\u064A\u0647", "20,000,000 \u062C\u0646\u064A\u0647", "15,000,000 \u062C\u0646\u064A\u0647", "14,000,000 \u062C\u0646\u064A\u0647"],
      detail: "\u0641\u064A \u0627\u0644\u062D\u0644\u0642\u0629 15 \u0645\u0646 \u0627\u0644\u0645\u0648\u0633\u0645 3\u060C \u0627\u062A\u0641\u0642 \u0627\u0644\u0637\u0631\u0641\u0627\u0646 \u0639\u0644\u0649 14,000,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 50% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629."
    }
  },
  {
    level: "medium",
    source: "/basq/",
    topic: "deal",
    correct: 3,
    en: {
      prompt: "The BASQ deal was worth EGP 3,000,000 on air. What stake did the two sides agree on?",
      options: ["15%", "50%", "10%", "25%"],
      detail: "The agreement in Season 3, Episode 20 put the investors\u2019 combined stake at 25% for EGP 3,000,000."
    },
    ar: {
      prompt: "\u0627\u062A\u0641\u0642 \u0641\u0631\u064A\u0642 \u0628\u0627\u0633\u0643 \u0645\u0639 \u0627\u0644\u0645\u0633\u062A\u062B\u0645\u0631\u064A\u0646 \u0639\u0644\u0649 3,000,000 \u062C\u0646\u064A\u0647 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C. \u0645\u0627 \u062D\u0635\u062A\u0647\u0645\u061F",
      options: ["15%", "50%", "10%", "25%"],
      detail: "\u0634\u0647\u062F\u062A \u0627\u0644\u062D\u0644\u0642\u0629 20 \u0645\u0646 \u0627\u0644\u0645\u0648\u0633\u0645 3 \u0627\u062A\u0641\u0627\u0642\u064B\u0627 \u0639\u0644\u0649 \u062D\u0635\u0629 \u0625\u062C\u0645\u0627\u0644\u064A\u0629 \u0642\u062F\u0631\u0647\u0627 25% \u0645\u0642\u0627\u0628\u0644 3,000,000 \u062C\u0646\u064A\u0647."
    }
  },
  {
    level: "medium",
    source: "/sphinx-safety/",
    topic: "deal",
    correct: 0,
    en: {
      prompt: "What stake was agreed on air for EGP 10,000,000 in Sphinx?",
      options: ["35%", "15%", "20%", "40%"],
      detail: "The agreement in Season 4, Episode 15 put the investors\u2019 combined stake at 35% for EGP 10,000,000."
    },
    ar: {
      prompt: "\u0645\u0627 \u062D\u0635\u0629 \u0627\u0644\u0645\u0633\u062A\u062B\u0645\u0631\u064A\u0646 \u0641\u064A \u0633\u0641\u0646\u0643\u0633 \u0645\u0642\u0627\u0628\u0644 10,000,000 \u062C\u0646\u064A\u0647 \u0648\u0641\u0642 \u0627\u0644\u0627\u062A\u0641\u0627\u0642 \u0641\u064A \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C\u061F",
      options: ["35%", "15%", "20%", "40%"],
      detail: "\u0628\u0644\u063A \u0625\u062C\u0645\u0627\u0644\u064A \u062D\u0635\u0629 \u0627\u0644\u0645\u0633\u062A\u062B\u0645\u0631\u064A\u0646 35% \u0645\u0642\u0627\u0628\u0644 10,000,000 \u062C\u0646\u064A\u0647 \u0641\u064A \u0627\u0644\u062D\u0644\u0642\u0629 15 \u0645\u0646 \u0627\u0644\u0645\u0648\u0633\u0645 4."
    }
  },
  {
    level: "medium",
    source: "/go-fresh/",
    topic: "deal",
    correct: 3,
    en: {
      prompt: "How much was offered for 15% in the Go Fresh agreement?",
      options: ["EGP 2,000,000", "EGP 1,500,000", "EGP 700,000", "EGP 1,000,000"],
      detail: "The agreement in Season 5, Episode 6 put the investor\u2019s stake at 15% for EGP 1,000,000."
    },
    ar: {
      prompt: "\u0645\u0627 \u0627\u0644\u0645\u0628\u0644\u063A \u0627\u0644\u0630\u064A \u0627\u062A\u0641\u0642 \u0639\u0644\u064A\u0647 \u0641\u0631\u064A\u0642 \u062C\u0648 \u0641\u0631\u064A\u0634 \u0645\u0642\u0627\u0628\u0644 15% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629\u061F",
      options: ["2,000,000 \u062C\u0646\u064A\u0647", "1,500,000 \u062C\u0646\u064A\u0647", "700,000 \u062C\u0646\u064A\u0647", "1,000,000 \u062C\u0646\u064A\u0647"],
      detail: "\u0641\u064A \u0627\u0644\u062D\u0644\u0642\u0629 6 \u0645\u0646 \u0627\u0644\u0645\u0648\u0633\u0645 5\u060C \u0627\u062A\u0641\u0642 \u0627\u0644\u0637\u0631\u0641\u0627\u0646 \u0639\u0644\u0649 1,000,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 15% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629."
    }
  },
  {
    level: "medium",
    source: "/santi-peccatori/",
    topic: "deal",
    correct: 2,
    en: {
      prompt: "The Santi Peccatori deal was worth EGP 10,000,000 on air. What stake did the two sides agree on?",
      options: ["45%", "50%", "40%", "15%"],
      detail: "The agreement in Season 5, Episode 10 put the investors\u2019 combined stake at 40% for EGP 10,000,000."
    },
    ar: {
      prompt: "\u0627\u062A\u0641\u0642 \u0641\u0631\u064A\u0642 \u0633\u0627\u0646\u062A\u064A \u0628\u064A\u0643\u0627\u062A\u0648\u0631\u064A \u0645\u0639 \u0627\u0644\u0645\u0633\u062A\u062B\u0645\u0631\u064A\u0646 \u0639\u0644\u0649 10,000,000 \u062C\u0646\u064A\u0647. \u0645\u0627 \u062D\u0635\u062A\u0647\u0645 \u0641\u064A \u0627\u0644\u0634\u0631\u0643\u0629\u061F",
      options: ["45%", "50%", "40%", "15%"],
      detail: "\u0634\u0647\u062F\u062A \u0627\u0644\u062D\u0644\u0642\u0629 10 \u0645\u0646 \u0627\u0644\u0645\u0648\u0633\u0645 5 \u0627\u062A\u0641\u0627\u0642\u064B\u0627 \u0639\u0644\u0649 \u062D\u0635\u0629 \u0625\u062C\u0645\u0627\u0644\u064A\u0629 \u0642\u062F\u0631\u0647\u0627 40% \u0645\u0642\u0627\u0628\u0644 10,000,000 \u062C\u0646\u064A\u0647."
    }
  },
  {
    level: "medium",
    source: "/y-studio/",
    topic: "ask",
    correct: 2,
    en: {
      prompt: "How much did Y Studios initially ask for in exchange for 10%?",
      options: ["EGP 2,500,000", "EGP 700,000", "EGP 1,500,000", "EGP 2,000,000"],
      detail: "Y Studios opened with a request for EGP 1,500,000 for 10%. The on-air agreement was for 15%."
    },
    ar: {
      prompt: "\u0643\u0645 \u0637\u0644\u0628 \u0641\u0631\u064A\u0642 \u0648\u0627\u064A \u0633\u062A\u0648\u062F\u064A\u0648\u0632 \u0641\u064A \u0627\u0644\u0628\u062F\u0627\u064A\u0629 \u0645\u0642\u0627\u0628\u0644 10% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629\u061F",
      options: ["2,500,000 \u062C\u0646\u064A\u0647", "700,000 \u062C\u0646\u064A\u0647", "1,500,000 \u062C\u0646\u064A\u0647", "2,000,000 \u062C\u0646\u064A\u0647"],
      detail: "\u0637\u0644\u0628 \u0641\u0631\u064A\u0642 \u0648\u0627\u064A \u0633\u062A\u0648\u062F\u064A\u0648\u0632 \u0641\u064A \u0628\u062F\u0627\u064A\u0629 \u0627\u0644\u0639\u0631\u0636 1,500,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 10% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629. \u0648\u0628\u0644\u063A\u062A \u0627\u0644\u062D\u0635\u0629 \u0641\u064A \u0627\u0644\u0627\u062A\u0641\u0627\u0642 \u0639\u0644\u0649 \u0627\u0644\u0647\u0648\u0627\u0621 15%."
    }
  },
  {
    level: "medium",
    source: "/tap-tag/",
    topic: "ask",
    correct: 0,
    en: {
      prompt: "Tap Tag asked for EGP 370,000. What stake did the team offer at the start?",
      options: ["15%", "25%", "30%", "10%"],
      detail: "Tap Tag opened with a request for EGP 370,000 for 15%."
    },
    ar: {
      prompt: "\u0645\u0627 \u0627\u0644\u062D\u0635\u0629 \u0627\u0644\u062A\u064A \u0639\u0631\u0636\u0647\u0627 \u0641\u0631\u064A\u0642 \u062A\u0627\u0628 \u062A\u0627\u062C \u0641\u064A \u0627\u0644\u0628\u062F\u0627\u064A\u0629 \u0645\u0642\u0627\u0628\u0644 370,000 \u062C\u0646\u064A\u0647\u061F",
      options: ["15%", "25%", "30%", "10%"],
      detail: "\u0637\u0644\u0628 \u0641\u0631\u064A\u0642 \u062A\u0627\u0628 \u062A\u0627\u062C \u0641\u064A \u0628\u062F\u0627\u064A\u0629 \u0627\u0644\u0639\u0631\u0636 370,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 15% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629."
    }
  },
  {
    level: "medium",
    source: "/sporty-pro/",
    topic: "ask",
    correct: 0,
    en: {
      prompt: "How much did Sporty Pro initially ask for in exchange for 7.5%?",
      options: ["EGP 3,500,000", "EGP 2,500,000", "EGP 4,000,000", "EGP 2,000,000"],
      detail: "Sporty Pro opened with a request for EGP 3,500,000 for 7.5%. The on-air agreement was for 40%."
    },
    ar: {
      prompt: "\u0643\u0645 \u0637\u0644\u0628 \u0641\u0631\u064A\u0642 \u0633\u0628\u0648\u0631\u062A\u064A \u0628\u0631\u0648 \u0641\u064A \u0627\u0644\u0628\u062F\u0627\u064A\u0629 \u0645\u0642\u0627\u0628\u0644 7.5% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629\u061F",
      options: ["3,500,000 \u062C\u0646\u064A\u0647", "2,500,000 \u062C\u0646\u064A\u0647", "4,000,000 \u062C\u0646\u064A\u0647", "2,000,000 \u062C\u0646\u064A\u0647"],
      detail: "\u0637\u0644\u0628 \u0641\u0631\u064A\u0642 \u0633\u0628\u0648\u0631\u062A\u064A \u0628\u0631\u0648 \u0641\u064A \u0628\u062F\u0627\u064A\u0629 \u0627\u0644\u0639\u0631\u0636 3,500,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 7.5% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629. \u0648\u0628\u0644\u063A\u062A \u0627\u0644\u062D\u0635\u0629 \u0641\u064A \u0627\u0644\u0627\u062A\u0641\u0627\u0642 \u0639\u0644\u0649 \u0627\u0644\u0647\u0648\u0627\u0621 40%."
    }
  },
  {
    level: "medium",
    source: "/zee-shoes/",
    topic: "ask",
    correct: 0,
    en: {
      prompt: "How much did ZEE initially ask for in exchange for 15%?",
      options: ["EGP 15,000,000", "EGP 30,000,000", "EGP 18,000,000", "EGP 12,000,000"],
      detail: "ZEE opened with a request for EGP 15,000,000 for 15%. The on-air agreement was for 25%."
    },
    ar: {
      prompt: "\u0643\u0645 \u0637\u0644\u0628 \u0641\u0631\u064A\u0642 \u0632\u064A \u0641\u064A \u0627\u0644\u0628\u062F\u0627\u064A\u0629 \u0645\u0642\u0627\u0628\u0644 15% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629\u061F",
      options: ["15,000,000 \u062C\u0646\u064A\u0647", "30,000,000 \u062C\u0646\u064A\u0647", "18,000,000 \u062C\u0646\u064A\u0647", "12,000,000 \u062C\u0646\u064A\u0647"],
      detail: "\u0637\u0644\u0628 \u0641\u0631\u064A\u0642 \u0632\u064A \u0641\u064A \u0628\u062F\u0627\u064A\u0629 \u0627\u0644\u0639\u0631\u0636 15,000,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 15% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629. \u0648\u0628\u0644\u063A\u062A \u0627\u0644\u062D\u0635\u0629 \u0641\u064A \u0627\u0644\u0627\u062A\u0641\u0627\u0642 \u0639\u0644\u0649 \u0627\u0644\u0647\u0648\u0627\u0621 25%."
    }
  },
  {
    level: "medium",
    source: "/fit-and-fresh/",
    topic: "ask",
    correct: 2,
    en: {
      prompt: "Fit & Fresh asked for EGP 10,000,000. What stake did the team offer at the start?",
      options: ["5%", "30%", "10%", "25%"],
      detail: "Fit & Fresh opened with a request for EGP 10,000,000 for 10%. The on-air agreement was for 35%."
    },
    ar: {
      prompt: "\u0645\u0627 \u0627\u0644\u062D\u0635\u0629 \u0627\u0644\u062A\u064A \u0639\u0631\u0636\u0647\u0627 \u0641\u0631\u064A\u0642 \u0641\u064A\u062A \u0622\u0646\u062F \u0641\u0631\u064A\u0634 \u0641\u064A \u0627\u0644\u0628\u062F\u0627\u064A\u0629 \u0645\u0642\u0627\u0628\u0644 10,000,000 \u062C\u0646\u064A\u0647\u061F",
      options: ["5%", "30%", "10%", "25%"],
      detail: "\u0637\u0644\u0628 \u0641\u0631\u064A\u0642 \u0641\u064A\u062A \u0622\u0646\u062F \u0641\u0631\u064A\u0634 \u0641\u064A \u0628\u062F\u0627\u064A\u0629 \u0627\u0644\u0639\u0631\u0636 10,000,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 10% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629. \u0648\u0628\u0644\u063A\u062A \u0627\u0644\u062D\u0635\u0629 \u0641\u064A \u0627\u0644\u0627\u062A\u0641\u0627\u0642 \u0639\u0644\u0649 \u0627\u0644\u0647\u0648\u0627\u0621 35%."
    }
  },
  {
    level: "medium",
    source: "/zink/",
    topic: "ask",
    correct: 3,
    en: {
      prompt: "How much did ZINK initially ask for in exchange for 20%?",
      options: ["EGP 10,000,000", "EGP 7,000,000", "EGP 3,000,000", "EGP 5,000,000"],
      detail: "ZINK opened with a request for EGP 5,000,000 for 20%. The on-air agreement was for 50%."
    },
    ar: {
      prompt: "\u0643\u0645 \u0637\u0644\u0628 \u0641\u0631\u064A\u0642 \u0632\u064A\u0646\u0643 \u0641\u064A \u0627\u0644\u0628\u062F\u0627\u064A\u0629 \u0645\u0642\u0627\u0628\u0644 20% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629\u061F",
      options: ["10,000,000 \u062C\u0646\u064A\u0647", "7,000,000 \u062C\u0646\u064A\u0647", "3,000,000 \u062C\u0646\u064A\u0647", "5,000,000 \u062C\u0646\u064A\u0647"],
      detail: "\u0637\u0644\u0628 \u0641\u0631\u064A\u0642 \u0632\u064A\u0646\u0643 \u0641\u064A \u0628\u062F\u0627\u064A\u0629 \u0627\u0644\u0639\u0631\u0636 5,000,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 20% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629. \u0648\u0628\u0644\u063A\u062A \u0627\u0644\u062D\u0635\u0629 \u0641\u064A \u0627\u0644\u0627\u062A\u0641\u0627\u0642 \u0639\u0644\u0649 \u0627\u0644\u0647\u0648\u0627\u0621 50%."
    }
  },
  {
    level: "medium",
    source: "/whip-up/",
    topic: "ask",
    correct: 2,
    en: {
      prompt: "How much did Whip Up initially ask for in exchange for 20%?",
      options: ["EGP 15,000,000", "EGP 30,000,000", "EGP 25,000,000", "EGP 20,000,000"],
      detail: "Whip Up opened with a request for EGP 25,000,000 for 20%. The on-air agreement was for 35%."
    },
    ar: {
      prompt: "\u0643\u0645 \u0637\u0644\u0628 \u0641\u0631\u064A\u0642 \u0648\u064A\u0628 \u0623\u0628 \u0641\u064A \u0627\u0644\u0628\u062F\u0627\u064A\u0629 \u0645\u0642\u0627\u0628\u0644 20% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629\u061F",
      options: ["15,000,000 \u062C\u0646\u064A\u0647", "30,000,000 \u062C\u0646\u064A\u0647", "25,000,000 \u062C\u0646\u064A\u0647", "20,000,000 \u062C\u0646\u064A\u0647"],
      detail: "\u0637\u0644\u0628 \u0641\u0631\u064A\u0642 \u0648\u064A\u0628 \u0623\u0628 \u0641\u064A \u0628\u062F\u0627\u064A\u0629 \u0627\u0644\u0639\u0631\u0636 25,000,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 20% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629. \u0648\u0628\u0644\u063A\u062A \u0627\u0644\u062D\u0635\u0629 \u0641\u064A \u0627\u0644\u0627\u062A\u0641\u0627\u0642 \u0639\u0644\u0649 \u0627\u0644\u0647\u0648\u0627\u0621 35%."
    }
  },
  {
    level: "medium",
    source: "/health-tag/",
    topic: "ask",
    correct: 1,
    en: {
      prompt: "HealthTag asked for EGP 20,000,000. What stake did the team offer at the start?",
      options: ["10%", "15%", "30%", "20%"],
      detail: "HealthTag opened with a request for EGP 20,000,000 for 15%. The on-air agreement was for 60%."
    },
    ar: {
      prompt: "\u0645\u0627 \u0627\u0644\u062D\u0635\u0629 \u0627\u0644\u062A\u064A \u0639\u0631\u0636\u0647\u0627 \u0641\u0631\u064A\u0642 \u0647\u064A\u0644\u062B \u062A\u0627\u062C \u0641\u064A \u0627\u0644\u0628\u062F\u0627\u064A\u0629 \u0645\u0642\u0627\u0628\u0644 20,000,000 \u062C\u0646\u064A\u0647\u061F",
      options: ["10%", "15%", "30%", "20%"],
      detail: "\u0637\u0644\u0628 \u0641\u0631\u064A\u0642 \u0647\u064A\u0644\u062B \u062A\u0627\u062C \u0641\u064A \u0628\u062F\u0627\u064A\u0629 \u0627\u0644\u0639\u0631\u0636 20,000,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 15% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629. \u0648\u0628\u0644\u063A\u062A \u0627\u0644\u062D\u0635\u0629 \u0641\u064A \u0627\u0644\u0627\u062A\u0641\u0627\u0642 \u0639\u0644\u0649 \u0627\u0644\u0647\u0648\u0627\u0621 60%."
    }
  },
  {
    level: "medium",
    source: "/nno-home/",
    topic: "ask",
    correct: 3,
    en: {
      prompt: "How much did NNO Home initially ask for in exchange for 25%?",
      options: ["EGP 1,500,000", "EGP 800,000", "EGP 4,000,000", "EGP 2,000,000"],
      detail: "NNO Home opened with a request for EGP 2,000,000 for 25%."
    },
    ar: {
      prompt: "\u0643\u0645 \u0637\u0644\u0628 \u0641\u0631\u064A\u0642 \u0625\u0646 \u0625\u0646 \u0623\u0648 \u0647\u0648\u0645 \u0641\u064A \u0627\u0644\u0628\u062F\u0627\u064A\u0629 \u0645\u0642\u0627\u0628\u0644 25% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629\u061F",
      options: ["1,500,000 \u062C\u0646\u064A\u0647", "800,000 \u062C\u0646\u064A\u0647", "4,000,000 \u062C\u0646\u064A\u0647", "2,000,000 \u062C\u0646\u064A\u0647"],
      detail: "\u0637\u0644\u0628 \u0641\u0631\u064A\u0642 \u0625\u0646 \u0625\u0646 \u0623\u0648 \u0647\u0648\u0645 \u0641\u064A \u0628\u062F\u0627\u064A\u0629 \u0627\u0644\u0639\u0631\u0636 2,000,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 25% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629."
    }
  },
  {
    level: "medium",
    source: "/re-blocks/",
    topic: "ask",
    correct: 3,
    en: {
      prompt: "How much did Re-Blocks initially ask for in exchange for 10%?",
      options: ["EGP 900,000", "EGP 2,000,000", "EGP 500,000", "EGP 1,000,000"],
      detail: "Re-Blocks opened with a request for EGP 1,000,000 for 10%."
    },
    ar: {
      prompt: "\u0643\u0645 \u0637\u0644\u0628 \u0641\u0631\u064A\u0642 \u0631\u064A \u0628\u0644\u0648\u0643\u0633 \u0641\u064A \u0627\u0644\u0628\u062F\u0627\u064A\u0629 \u0645\u0642\u0627\u0628\u0644 10% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629\u061F",
      options: ["900,000 \u062C\u0646\u064A\u0647", "2,000,000 \u062C\u0646\u064A\u0647", "500,000 \u062C\u0646\u064A\u0647", "1,000,000 \u062C\u0646\u064A\u0647"],
      detail: "\u0637\u0644\u0628 \u0641\u0631\u064A\u0642 \u0631\u064A \u0628\u0644\u0648\u0643\u0633 \u0641\u064A \u0628\u062F\u0627\u064A\u0629 \u0627\u0644\u0639\u0631\u0636 1,000,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 10% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629."
    }
  },
  {
    level: "medium",
    source: "/solar-sector/",
    topic: "ask",
    correct: 0,
    en: {
      prompt: "SolarSector asked for EGP 1,000,000. What stake did the team offer at the start?",
      options: ["10%", "35%", "30%", "5%"],
      detail: "SolarSector opened with a request for EGP 1,000,000 for 10%. The on-air agreement was for 51%."
    },
    ar: {
      prompt: "\u0645\u0627 \u0627\u0644\u062D\u0635\u0629 \u0627\u0644\u062A\u064A \u0639\u0631\u0636\u0647\u0627 \u0641\u0631\u064A\u0642 \u0633\u0648\u0644\u0627\u0631 \u0633\u064A\u0643\u062A\u0648\u0631 \u0641\u064A \u0627\u0644\u0628\u062F\u0627\u064A\u0629 \u0645\u0642\u0627\u0628\u0644 1,000,000 \u062C\u0646\u064A\u0647\u061F",
      options: ["10%", "35%", "30%", "5%"],
      detail: "\u0637\u0644\u0628 \u0641\u0631\u064A\u0642 \u0633\u0648\u0644\u0627\u0631 \u0633\u064A\u0643\u062A\u0648\u0631 \u0641\u064A \u0628\u062F\u0627\u064A\u0629 \u0627\u0644\u0639\u0631\u0636 1,000,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 10% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629. \u0648\u0628\u0644\u063A\u062A \u0627\u0644\u062D\u0635\u0629 \u0641\u064A \u0627\u0644\u0627\u062A\u0641\u0627\u0642 \u0639\u0644\u0649 \u0627\u0644\u0647\u0648\u0627\u0621 51%."
    }
  },
  {
    level: "medium",
    source: "/makkook-ai/",
    topic: "ask",
    correct: 3,
    en: {
      prompt: "How much did Makkook AI initially ask for in exchange for 5%?",
      options: ["EGP 30,000,000", "EGP 75,000,000", "EGP 15,000,000", "EGP 35,000,000"],
      detail: "Makkook AI opened with a request for EGP 35,000,000 for 5%. The on-air agreement was for 7%. That excludes the separate advisory shares."
    },
    ar: {
      prompt: "\u0643\u0645 \u0637\u0644\u0628 \u0641\u0631\u064A\u0642 \u0645\u0643\u0648\u0643 \u0644\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A \u0641\u064A \u0627\u0644\u0628\u062F\u0627\u064A\u0629 \u0645\u0642\u0627\u0628\u0644 5% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629\u061F",
      options: ["30,000,000 \u062C\u0646\u064A\u0647", "75,000,000 \u062C\u0646\u064A\u0647", "15,000,000 \u062C\u0646\u064A\u0647", "35,000,000 \u062C\u0646\u064A\u0647"],
      detail: "\u0637\u0644\u0628 \u0641\u0631\u064A\u0642 \u0645\u0643\u0648\u0643 \u0644\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A \u0641\u064A \u0628\u062F\u0627\u064A\u0629 \u0627\u0644\u0639\u0631\u0636 35,000,000 \u062C\u0646\u064A\u0647 \u0645\u0642\u0627\u0628\u0644 5% \u0645\u0646 \u0627\u0644\u0634\u0631\u0643\u0629. \u0648\u0628\u0644\u063A\u062A \u0627\u0644\u062D\u0635\u0629 \u0641\u064A \u0627\u0644\u0627\u062A\u0641\u0627\u0642 \u0639\u0644\u0649 \u0627\u0644\u0647\u0648\u0627\u0621 7%. \u0648\u0644\u0627 \u062A\u0634\u0645\u0644 \u0647\u0630\u0647 \u0627\u0644\u0646\u0633\u0628\u0629 \u0623\u0633\u0647\u0645 \u0627\u0644\u0627\u0633\u062A\u0634\u0627\u0631\u0627\u062A \u0627\u0644\u0625\u0636\u0627\u0641\u064A\u0629."
    }
  },
  {
    level: "medium",
    source: "/stepinside/",
    topic: "founder",
    correct: 1,
    en: {
      prompt: "Who is listed as a founder of StepInside?",
      options: ["Abanoub Ramzy", "Hossam Sami", "Yasmin Mowafy", "Lilian Ghobrial"],
      detail: "Hossam Sami is a founder of StepInside, featured in Season 1, Episode 1."
    },
    ar: {
      prompt: "\u0645\u064E\u0646 \u0634\u0627\u0631\u0643 \u0641\u064A \u062A\u0623\u0633\u064A\u0633 \u0633\u062A\u064A\u0628 \u0625\u0646\u0633\u0627\u064A\u062F\u061F",
      options: ["\u0623\u0628\u0627\u0646\u0648\u0628 \u0631\u0645\u0632\u064A", "\u062D\u0633\u0627\u0645 \u0633\u0627\u0645\u064A", "\u064A\u0627\u0633\u0645\u064A\u0646 \u0645\u0648\u0627\u0641\u064A", "\u0644\u064A\u0644\u064A\u0627\u0646 \u063A\u0628\u0631\u064A\u0627\u0644"],
      detail: "\u0634\u0627\u0631\u0643 \u062D\u0633\u0627\u0645 \u0633\u0627\u0645\u064A \u0641\u064A \u062A\u0623\u0633\u064A\u0633 \u0645\u0634\u0631\u0648\u0639 \u0633\u062A\u064A\u0628 \u0625\u0646\u0633\u0627\u064A\u062F\u060C \u0627\u0644\u0630\u064A \u0638\u0647\u0631 \u0641\u064A \u0627\u0644\u062D\u0644\u0642\u0629 1 \u0645\u0646 \u0627\u0644\u0645\u0648\u0633\u0645 1."
    }
  },
  {
    level: "medium",
    source: "/chefs-house/",
    topic: "founder",
    correct: 2,
    en: {
      prompt: "Which business did Mostafa Wahdan help start?",
      options: ["StepInside", "Raseedi", "Chef's House", "Think Tree"],
      detail: "Mostafa Wahdan is a founder of Chef's House, featured in Season 1, Episode 10."
    },
    ar: {
      prompt: "\u0623\u064A \u0645\u0634\u0631\u0648\u0639 \u0634\u0627\u0631\u0643 \u0645\u0635\u0637\u0641\u0649 \u0648\u0647\u062F\u0627\u0646 \u0641\u064A \u062A\u0623\u0633\u064A\u0633\u0647\u061F",
      options: ["\u0633\u062A\u064A\u0628 \u0625\u0646\u0633\u0627\u064A\u062F", "\u0631\u0635\u064A\u062F\u064A", "\u0634\u064A\u0641\u0633 \u0647\u0627\u0648\u0633", "\u062B\u064A\u0646\u0643 \u062A\u0631\u064A"],
      detail: "\u0634\u0627\u0631\u0643 \u0645\u0635\u0637\u0641\u0649 \u0648\u0647\u062F\u0627\u0646 \u0641\u064A \u062A\u0623\u0633\u064A\u0633 \u0645\u0634\u0631\u0648\u0639 \u0634\u064A\u0641\u0633 \u0647\u0627\u0648\u0633\u060C \u0627\u0644\u0630\u064A \u0638\u0647\u0631 \u0641\u064A \u0627\u0644\u062D\u0644\u0642\u0629 10 \u0645\u0646 \u0627\u0644\u0645\u0648\u0633\u0645 1."
    }
  },
  {
    level: "medium",
    source: "/fool-tank/",
    topic: "founder",
    correct: 1,
    en: {
      prompt: "Who is listed as a founder of Fool Tank?",
      options: ["Ahmed Attallah", "Hoda Hosny", "Yasmin Mowafy", "Tamer El-Kharrat"],
      detail: "Hoda Hosny is a founder of Fool Tank, featured in Season 2, Episode 3."
    },
    ar: {
      prompt: "\u0645\u064E\u0646 \u0634\u0627\u0631\u0643 \u0641\u064A \u062A\u0623\u0633\u064A\u0633 \u0641\u0648\u0644 \u062A\u0627\u0646\u0643\u061F",
      options: ["\u0623\u062D\u0645\u062F \u0639\u0637\u0627 \u0627\u0644\u0644\u0647", "\u0647\u062F\u0649 \u062D\u0633\u0646\u064A", "\u064A\u0627\u0633\u0645\u064A\u0646 \u0645\u0648\u0627\u0641\u064A", "\u062A\u0627\u0645\u0631 \u0627\u0644\u062E\u0631\u0627\u0637"],
      detail: "\u0634\u0627\u0631\u0643\u062A \u0647\u062F\u0649 \u062D\u0633\u0646\u064A \u0641\u064A \u062A\u0623\u0633\u064A\u0633 \u0645\u0634\u0631\u0648\u0639 \u0641\u0648\u0644 \u062A\u0627\u0646\u0643\u060C \u0627\u0644\u0630\u064A \u0638\u0647\u0631 \u0641\u064A \u0627\u0644\u062D\u0644\u0642\u0629 3 \u0645\u0646 \u0627\u0644\u0645\u0648\u0633\u0645 2."
    }
  },
  {
    level: "medium",
    source: "/abgad/",
    topic: "founder",
    correct: 3,
    en: {
      prompt: "Which business did Yasmin Mowafy help start?",
      options: ["AgriKemet", "StepInside", "Gabri's Wear", "Abgad"],
      detail: "Yasmin Mowafy is a founder of Abgad, featured in Season 2, Episode 12."
    },
    ar: {
      prompt: "\u0623\u064A \u0645\u0634\u0631\u0648\u0639 \u0634\u0627\u0631\u0643\u062A \u064A\u0627\u0633\u0645\u064A\u0646 \u0645\u0648\u0627\u0641\u064A \u0641\u064A \u062A\u0623\u0633\u064A\u0633\u0647\u061F",
      options: ["\u0623\u062C\u0631\u064A \u0643\u064A\u0645\u064A\u062A", "\u0633\u062A\u064A\u0628 \u0625\u0646\u0633\u0627\u064A\u062F", "\u062C\u0627\u0628\u0631\u064A\u0632 \u0648\u064A\u0631", "\u0623\u0628\u062C\u062F"],
      detail: "\u0634\u0627\u0631\u0643\u062A \u064A\u0627\u0633\u0645\u064A\u0646 \u0645\u0648\u0627\u0641\u064A \u0641\u064A \u062A\u0623\u0633\u064A\u0633 \u0645\u0634\u0631\u0648\u0639 \u0623\u0628\u062C\u062F\u060C \u0627\u0644\u0630\u064A \u0638\u0647\u0631 \u0641\u064A \u0627\u0644\u062D\u0644\u0642\u0629 12 \u0645\u0646 \u0627\u0644\u0645\u0648\u0633\u0645 2."
    }
  },
  {
    level: "medium",
    source: "/agrikemet/",
    topic: "founder",
    correct: 1,
    en: {
      prompt: "Who is listed as a founder of AgriKemet?",
      options: ["Mostafa Wahdan", "Nourhan Massoud", "Tamer El-Kharrat", "Yasmin Mowafy"],
      detail: "Nourhan Massoud is a founder of AgriKemet, featured in Season 2, Episode 14."
    },
    ar: {
      prompt: "\u0645\u064E\u0646 \u0634\u0627\u0631\u0643 \u0641\u064A \u062A\u0623\u0633\u064A\u0633 \u0623\u062C\u0631\u064A \u0643\u064A\u0645\u064A\u062A\u061F",
      options: ["\u0645\u0635\u0637\u0641\u0649 \u0648\u0647\u062F\u0627\u0646", "\u0646\u0648\u0631\u0647\u0627\u0646 \u0645\u0633\u0639\u0648\u062F", "\u062A\u0627\u0645\u0631 \u0627\u0644\u062E\u0631\u0627\u0637", "\u064A\u0627\u0633\u0645\u064A\u0646 \u0645\u0648\u0627\u0641\u064A"],
      detail: "\u0634\u0627\u0631\u0643\u062A \u0646\u0648\u0631\u0647\u0627\u0646 \u0645\u0633\u0639\u0648\u062F \u0641\u064A \u062A\u0623\u0633\u064A\u0633 \u0645\u0634\u0631\u0648\u0639 \u0623\u062C\u0631\u064A \u0643\u064A\u0645\u064A\u062A\u060C \u0627\u0644\u0630\u064A \u0638\u0647\u0631 \u0641\u064A \u0627\u0644\u062D\u0644\u0642\u0629 14 \u0645\u0646 \u0627\u0644\u0645\u0648\u0633\u0645 2."
    }
  },
  {
    level: "medium",
    source: "/gelato-on-the-wheel/",
    topic: "founder",
    correct: 0,
    en: {
      prompt: "Which business did Ahmed Hafez help start?",
      options: ["Gelato on Wheelz", "Chef's House", "CIPPO", "AgriKemet"],
      detail: "Ahmed Hafez is a founder of Gelato on Wheelz, featured in Season 2, Episode 18."
    },
    ar: {
      prompt: "\u0623\u064A \u0645\u0634\u0631\u0648\u0639 \u0634\u0627\u0631\u0643 \u0623\u062D\u0645\u062F \u062D\u0627\u0641\u0638 \u0641\u064A \u062A\u0623\u0633\u064A\u0633\u0647\u061F",
      options: ["\u062C\u064A\u0644\u0627\u062A\u0648 \u0623\u0648\u0646 \u0630\u0627 \u0648\u064A\u0644", "\u0634\u064A\u0641\u0633 \u0647\u0627\u0648\u0633", "\u0633\u064A\u0628\u0648", "\u0623\u062C\u0631\u064A \u0643\u064A\u0645\u064A\u062A"],
      detail: "\u0634\u0627\u0631\u0643 \u0623\u062D\u0645\u062F \u062D\u0627\u0641\u0638 \u0641\u064A \u062A\u0623\u0633\u064A\u0633 \u0645\u0634\u0631\u0648\u0639 \u062C\u064A\u0644\u0627\u062A\u0648 \u0623\u0648\u0646 \u0630\u0627 \u0648\u064A\u0644\u060C \u0627\u0644\u0630\u064A \u0638\u0647\u0631 \u0641\u064A \u0627\u0644\u062D\u0644\u0642\u0629 18 \u0645\u0646 \u0627\u0644\u0645\u0648\u0633\u0645 2."
    }
  },
  {
    level: "medium",
    source: "/cippo/",
    topic: "founder",
    correct: 2,
    en: {
      prompt: "Who is listed as a founder of CIPPO?",
      options: ["Ahmed Kadah", "Abanoub Ramzy", "Tamer El-Kharrat", "Mostafa Wahdan"],
      detail: "Tamer El-Kharrat is a founder of CIPPO, featured in Season 3, Episode 8."
    },
    ar: {
      prompt: "\u0645\u064E\u0646 \u0634\u0627\u0631\u0643 \u0641\u064A \u062A\u0623\u0633\u064A\u0633 \u0633\u064A\u0628\u0648\u061F",
      options: ["\u0623\u062D\u0645\u062F \u0642\u062F\u0627\u062D", "\u0623\u0628\u0627\u0646\u0648\u0628 \u0631\u0645\u0632\u064A", "\u062A\u0627\u0645\u0631 \u0627\u0644\u062E\u0631\u0627\u0637", "\u0645\u0635\u0637\u0641\u0649 \u0648\u0647\u062F\u0627\u0646"],
      detail: "\u0634\u0627\u0631\u0643 \u062A\u0627\u0645\u0631 \u0627\u0644\u062E\u0631\u0627\u0637 \u0641\u064A \u062A\u0623\u0633\u064A\u0633 \u0645\u0634\u0631\u0648\u0639 \u0633\u064A\u0628\u0648\u060C \u0627\u0644\u0630\u064A \u0638\u0647\u0631 \u0641\u064A \u0627\u0644\u062D\u0644\u0642\u0629 8 \u0645\u0646 \u0627\u0644\u0645\u0648\u0633\u0645 3."
    }
  },
  {
    level: "medium",
    source: "/gabris-wear/",
    topic: "founder",
    correct: 0,
    en: {
      prompt: "Which business did Lilian Ghobrial help start?",
      options: ["Gabri's Wear", "Gelato on Wheelz", "Raseedi", "StepInside"],
      detail: "Lilian Ghobrial is a founder of Gabri's Wear, featured in Season 3, Episode 12."
    },
    ar: {
      prompt: "\u0623\u064A \u0645\u0634\u0631\u0648\u0639 \u0634\u0627\u0631\u0643\u062A \u0644\u064A\u0644\u064A\u0627\u0646 \u063A\u0628\u0631\u064A\u0627\u0644 \u0641\u064A \u062A\u0623\u0633\u064A\u0633\u0647\u061F",
      options: ["\u062C\u0627\u0628\u0631\u064A\u0632 \u0648\u064A\u0631", "\u062C\u064A\u0644\u0627\u062A\u0648 \u0623\u0648\u0646 \u0630\u0627 \u0648\u064A\u0644", "\u0631\u0635\u064A\u062F\u064A", "\u0633\u062A\u064A\u0628 \u0625\u0646\u0633\u0627\u064A\u062F"],
      detail: "\u0634\u0627\u0631\u0643\u062A \u0644\u064A\u0644\u064A\u0627\u0646 \u063A\u0628\u0631\u064A\u0627\u0644 \u0641\u064A \u062A\u0623\u0633\u064A\u0633 \u0645\u0634\u0631\u0648\u0639 \u062C\u0627\u0628\u0631\u064A\u0632 \u0648\u064A\u0631\u060C \u0627\u0644\u0630\u064A \u0638\u0647\u0631 \u0641\u064A \u0627\u0644\u062D\u0644\u0642\u0629 12 \u0645\u0646 \u0627\u0644\u0645\u0648\u0633\u0645 3."
    }
  },
  {
    level: "medium",
    source: "/raseedi/",
    topic: "founder",
    correct: 1,
    en: {
      prompt: "Who is listed as a founder of Raseedi?",
      options: ["Ahmed Hafez", "Ahmed Attallah", "Hoda Hosny", "Mostafa Wahdan"],
      detail: "Ahmed Attallah is a founder of Raseedi, featured in Season 3, Episode 19."
    },
    ar: {
      prompt: "\u0645\u064E\u0646 \u0634\u0627\u0631\u0643 \u0641\u064A \u062A\u0623\u0633\u064A\u0633 \u0631\u0635\u064A\u062F\u064A\u061F",
      options: ["\u0623\u062D\u0645\u062F \u062D\u0627\u0641\u0638", "\u0623\u062D\u0645\u062F \u0639\u0637\u0627 \u0627\u0644\u0644\u0647", "\u0647\u062F\u0649 \u062D\u0633\u0646\u064A", "\u0645\u0635\u0637\u0641\u0649 \u0648\u0647\u062F\u0627\u0646"],
      detail: "\u0634\u0627\u0631\u0643 \u0623\u062D\u0645\u062F \u0639\u0637\u0627 \u0627\u0644\u0644\u0647 \u0641\u064A \u062A\u0623\u0633\u064A\u0633 \u0645\u0634\u0631\u0648\u0639 \u0631\u0635\u064A\u062F\u064A\u060C \u0627\u0644\u0630\u064A \u0638\u0647\u0631 \u0641\u064A \u0627\u0644\u062D\u0644\u0642\u0629 19 \u0645\u0646 \u0627\u0644\u0645\u0648\u0633\u0645 3."
    }
  },
  {
    level: "medium",
    source: "/tayar/",
    topic: "founder",
    correct: 3,
    en: {
      prompt: "Which business did Abanoub Ramzy help start?",
      options: ["Raseedi", "AgriKemet", "Think Tree", "Tayar"],
      detail: "Abanoub Ramzy is a founder of Tayar, featured in Season 4, Episode 4."
    },
    ar: {
      prompt: "\u0623\u064A \u0645\u0634\u0631\u0648\u0639 \u0634\u0627\u0631\u0643 \u0623\u0628\u0627\u0646\u0648\u0628 \u0631\u0645\u0632\u064A \u0641\u064A \u062A\u0623\u0633\u064A\u0633\u0647\u061F",
      options: ["\u0631\u0635\u064A\u062F\u064A", "\u0623\u062C\u0631\u064A \u0643\u064A\u0645\u064A\u062A", "\u062B\u064A\u0646\u0643 \u062A\u0631\u064A", "\u0637\u064A\u0627\u0631"],
      detail: "\u0634\u0627\u0631\u0643 \u0623\u0628\u0627\u0646\u0648\u0628 \u0631\u0645\u0632\u064A \u0641\u064A \u062A\u0623\u0633\u064A\u0633 \u0645\u0634\u0631\u0648\u0639 \u0637\u064A\u0627\u0631\u060C \u0627\u0644\u0630\u064A \u0638\u0647\u0631 \u0641\u064A \u0627\u0644\u062D\u0644\u0642\u0629 4 \u0645\u0646 \u0627\u0644\u0645\u0648\u0633\u0645 4."
    }
  },
  {
    level: "medium",
    source: "/think-tree/",
    topic: "founder",
    correct: 0,
    en: {
      prompt: "Who is listed as a founder of Think Tree?",
      options: ["Ahmed El-Adly", "Hossam Sami", "Ahmed Hafez", "Tamer El-Kharrat"],
      detail: "Ahmed El-Adly is a founder of Think Tree, featured in Season 4, Episode 9."
    },
    ar: {
      prompt: "\u0645\u064E\u0646 \u0634\u0627\u0631\u0643 \u0641\u064A \u062A\u0623\u0633\u064A\u0633 \u062B\u064A\u0646\u0643 \u062A\u0631\u064A\u061F",
      options: ["\u0623\u062D\u0645\u062F \u0627\u0644\u0639\u062F\u0644\u064A", "\u062D\u0633\u0627\u0645 \u0633\u0627\u0645\u064A", "\u0623\u062D\u0645\u062F \u062D\u0627\u0641\u0638", "\u062A\u0627\u0645\u0631 \u0627\u0644\u062E\u0631\u0627\u0637"],
      detail: "\u0634\u0627\u0631\u0643 \u0623\u062D\u0645\u062F \u0627\u0644\u0639\u062F\u0644\u064A \u0641\u064A \u062A\u0623\u0633\u064A\u0633 \u0645\u0634\u0631\u0648\u0639 \u062B\u064A\u0646\u0643 \u062A\u0631\u064A\u060C \u0627\u0644\u0630\u064A \u0638\u0647\u0631 \u0641\u064A \u0627\u0644\u062D\u0644\u0642\u0629 9 \u0645\u0646 \u0627\u0644\u0645\u0648\u0633\u0645 4."
    }
  },
  {
    level: "medium",
    source: "/lolo-kids/",
    topic: "founder",
    correct: 2,
    en: {
      prompt: "Which business did Ahmed Kadah help start?",
      options: ["Abgad", "Fool Tank", "Lolo Kids", "AgriKemet"],
      detail: "Ahmed Kadah is a founder of Lolo Kids, featured in Season 5, Episode 4."
    },
    ar: {
      prompt: "\u0623\u064A \u0645\u0634\u0631\u0648\u0639 \u0634\u0627\u0631\u0643 \u0623\u062D\u0645\u062F \u0642\u062F\u0627\u062D \u0641\u064A \u062A\u0623\u0633\u064A\u0633\u0647\u061F",
      options: ["\u0623\u0628\u062C\u062F", "\u0641\u0648\u0644 \u062A\u0627\u0646\u0643", "\u0644\u0648\u0644\u0648", "\u0623\u062C\u0631\u064A \u0643\u064A\u0645\u064A\u062A"],
      detail: "\u0634\u0627\u0631\u0643 \u0623\u062D\u0645\u062F \u0642\u062F\u0627\u062D \u0641\u064A \u062A\u0623\u0633\u064A\u0633 \u0645\u0634\u0631\u0648\u0639 \u0644\u0648\u0644\u0648\u060C \u0627\u0644\u0630\u064A \u0638\u0647\u0631 \u0641\u064A \u0627\u0644\u062D\u0644\u0642\u0629 4 \u0645\u0646 \u0627\u0644\u0645\u0648\u0633\u0645 5."
    }
  },
  {
    level: "medium",
    source: "/cut-x/",
    topic: "show",
    correct: 2,
    en: {
      prompt: "Which season featured Cut X?",
      options: ["Season 4", "Season 5", "Season 1", "Season 2"],
      detail: "Cut X founders Ahmed Ashraf and Ali Abdallah appeared in Season 1, Episode 2."
    },
    ar: {
      prompt: "\u0641\u064A \u0623\u064A \u0645\u0648\u0633\u0645 \u0638\u0647\u0631 \u0645\u0634\u0631\u0648\u0639 \u0643\u0627\u062A \u0625\u0643\u0633\u061F",
      options: ["\u0627\u0644\u0645\u0648\u0633\u0645 4", "\u0627\u0644\u0645\u0648\u0633\u0645 5", "\u0627\u0644\u0645\u0648\u0633\u0645 1", "\u0627\u0644\u0645\u0648\u0633\u0645 2"],
      detail: "\u0638\u0647\u0631 \u0623\u062D\u0645\u062F \u0623\u0634\u0631\u0641 \u0648\u0639\u0644\u064A \u0639\u0628\u062F \u0627\u0644\u0644\u0647 \u0645\u0624\u0633\u0633\u0627 \u0643\u0627\u062A \u0625\u0643\u0633 \u0641\u064A \u0627\u0644\u062D\u0644\u0642\u0629 2 \u0645\u0646 \u0627\u0644\u0645\u0648\u0633\u0645 1."
    }
  },
  {
    level: "medium",
    source: "/akoub/",
    topic: "show",
    correct: 1,
    en: {
      prompt: "Which of these teams pitched in Season 1?",
      options: ["BECOM", "Akoub", "Zonta", "Venduo"],
      detail: "Akoub\u2019s agricultural drone pitch was in the second episode of Season 1."
    },
    ar: {
      prompt: "\u0623\u064A \u0645\u0646 \u0647\u0630\u0647 \u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639 \u0638\u0647\u0631 \u0641\u064A \u0627\u0644\u0645\u0648\u0633\u0645 1\u061F",
      options: ["\u0628\u064A\u0643\u0648\u0645", "\u0639\u0643\u0648\u0628", "\u0632\u0648\u0646\u062A\u0627", "\u0641\u0627\u0646\u062F\u0648"],
      detail: "\u0639\u0631\u0636 \u0641\u0631\u064A\u0642 \u0639\u0643\u0648\u0628 \u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0627\u0644\u0637\u0627\u0626\u0631\u0627\u062A \u0627\u0644\u0645\u0633\u064A\u0651\u0631\u0629 \u0641\u064A \u0627\u0644\u0632\u0631\u0627\u0639\u0629 \u0641\u064A \u0627\u0644\u062D\u0644\u0642\u0629 \u0627\u0644\u062B\u0627\u0646\u064A\u0629 \u0645\u0646 \u0627\u0644\u0645\u0648\u0633\u0645 \u0627\u0644\u0623\u0648\u0644."
    }
  },
  {
    level: "medium",
    source: "/crazy-tuna/",
    topic: "show",
    correct: 1,
    en: {
      prompt: "Which season featured Crazy Tuna?",
      options: ["Season 4", "Season 2", "Season 5", "Season 1"],
      detail: "Crazy Tuna\u2019s online tuna business appeared in the Season 2 opener."
    },
    ar: {
      prompt: "\u0641\u064A \u0623\u064A \u0645\u0648\u0633\u0645 \u0638\u0647\u0631 \u0645\u0634\u0631\u0648\u0639 \u0643\u0631\u064A\u0632\u064A \u062A\u0648\u0646\u0629\u061F",
      options: ["\u0627\u0644\u0645\u0648\u0633\u0645 4", "\u0627\u0644\u0645\u0648\u0633\u0645 2", "\u0627\u0644\u0645\u0648\u0633\u0645 5", "\u0627\u0644\u0645\u0648\u0633\u0645 1"],
      detail: "\u0634\u0647\u062F\u062A \u0623\u0648\u0644\u0649 \u062D\u0644\u0642\u0627\u062A \u0627\u0644\u0645\u0648\u0633\u0645 \u0627\u0644\u062B\u0627\u0646\u064A \u0639\u0631\u0636 \u0643\u0631\u064A\u0632\u064A \u062A\u0648\u0646\u0629 \u0644\u0628\u064A\u0639 \u0627\u0644\u062A\u0648\u0646\u0629 \u0639\u0628\u0631 \u0627\u0644\u0625\u0646\u062A\u0631\u0646\u062A."
    }
  },
  {
    level: "medium",
    source: "/piccup/",
    topic: "show",
    correct: 1,
    en: {
      prompt: "Which of these teams pitched in Season 2?",
      options: ["Mini Melts", "Piccup", "Venduo", "Akoub"],
      detail: "In Season 2, Episode 16, Piccup offered families school transport by monthly subscription."
    },
    ar: {
      prompt: "\u0623\u064A \u0645\u0646 \u0647\u0630\u0647 \u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639 \u0638\u0647\u0631 \u0641\u064A \u0627\u0644\u0645\u0648\u0633\u0645 2\u061F",
      options: ["\u0645\u064A\u0646\u064A \u0645\u064A\u0644\u062A\u0633", "\u0628\u064A\u0643\u0623\u0628", "\u0641\u0627\u0646\u062F\u0648", "\u0639\u0643\u0648\u0628"],
      detail: "\u0641\u064A \u0627\u0644\u062D\u0644\u0642\u0629 16 \u0645\u0646 \u0627\u0644\u0645\u0648\u0633\u0645 2\u060C \u0639\u0631\u0636 \u0641\u0631\u064A\u0642 \u0628\u064A\u0643\u0623\u0628 \u062E\u062F\u0645\u0629 \u062A\u0648\u0635\u064A\u0644 \u0627\u0644\u062A\u0644\u0627\u0645\u064A\u0630 \u0628\u0627\u0634\u062A\u0631\u0627\u0643 \u0634\u0647\u0631\u064A."
    }
  },
  {
    level: "medium",
    source: "/becom/",
    topic: "show",
    correct: 3,
    en: {
      prompt: "Which season featured BECOM?",
      options: ["Season 3", "Season 1", "Season 4", "Season 2"],
      detail: "BECOM\u2019s agricultural waste collection platform featured in Season 2, Episode 18."
    },
    ar: {
      prompt: "\u0641\u064A \u0623\u064A \u0645\u0648\u0633\u0645 \u0638\u0647\u0631 \u0645\u0634\u0631\u0648\u0639 \u0628\u064A\u0643\u0648\u0645\u061F",
      options: ["\u0627\u0644\u0645\u0648\u0633\u0645 3", "\u0627\u0644\u0645\u0648\u0633\u0645 1", "\u0627\u0644\u0645\u0648\u0633\u0645 4", "\u0627\u0644\u0645\u0648\u0633\u0645 2"],
      detail: "\u0638\u0647\u0631\u062A \u0645\u0646\u0635\u0629 \u0628\u064A\u0643\u0648\u0645 \u0644\u062A\u062C\u0645\u064A\u0639 \u0627\u0644\u0645\u062E\u0644\u0641\u0627\u062A \u0627\u0644\u0632\u0631\u0627\u0639\u064A\u0629 \u0641\u064A \u0627\u0644\u062D\u0644\u0642\u0629 18 \u0645\u0646 \u0627\u0644\u0645\u0648\u0633\u0645 2."
    }
  },
  {
    level: "medium",
    source: "/minimelts/",
    topic: "show",
    correct: 1,
    en: {
      prompt: "Which of these teams pitched in Season 3?",
      options: ["BECOM", "Mini Melts", "Crazy Tuna", "Kick"],
      detail: "The tiny beads of ice cream were part of the Mini Melts pitch in Season 3, Episode 5."
    },
    ar: {
      prompt: "\u0623\u064A \u0645\u0646 \u0647\u0630\u0647 \u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639 \u0638\u0647\u0631 \u0641\u064A \u0627\u0644\u0645\u0648\u0633\u0645 3\u061F",
      options: ["\u0628\u064A\u0643\u0648\u0645", "\u0645\u064A\u0646\u064A \u0645\u064A\u0644\u062A\u0633", "\u0643\u0631\u064A\u0632\u064A \u062A\u0648\u0646\u0629", "\u0643\u064A\u0643"],
      detail: "\u0639\u0631\u0636 \u0641\u0631\u064A\u0642 \u0645\u064A\u0646\u064A \u0645\u064A\u0644\u062A\u0633 \u062D\u0628\u064A\u0628\u0627\u062A \u0627\u0644\u0622\u064A\u0633 \u0643\u0631\u064A\u0645 \u0641\u064A \u0627\u0644\u062D\u0644\u0642\u0629 5 \u0645\u0646 \u0627\u0644\u0645\u0648\u0633\u0645 3."
    }
  },
  {
    level: "medium",
    source: "/renile/",
    topic: "show",
    correct: 0,
    en: {
      prompt: "Which season featured ReNile?",
      options: ["Season 3", "Season 2", "Season 5", "Season 1"],
      detail: "ReNile presented its smart farming systems in the eighth episode of Season 3."
    },
    ar: {
      prompt: "\u0641\u064A \u0623\u064A \u0645\u0648\u0633\u0645 \u0638\u0647\u0631 \u0645\u0634\u0631\u0648\u0639 \u0631\u064A\u0646\u0627\u064A\u0644\u061F",
      options: ["\u0627\u0644\u0645\u0648\u0633\u0645 3", "\u0627\u0644\u0645\u0648\u0633\u0645 2", "\u0627\u0644\u0645\u0648\u0633\u0645 5", "\u0627\u0644\u0645\u0648\u0633\u0645 1"],
      detail: "\u0639\u0631\u0636 \u0641\u0631\u064A\u0642 \u0631\u064A\u0646\u0627\u064A\u0644 \u0623\u0646\u0638\u0645\u0629 \u0627\u0644\u0632\u0631\u0627\u0639\u0629 \u0627\u0644\u0630\u0643\u064A\u0629 \u0641\u064A \u0627\u0644\u062D\u0644\u0642\u0629 \u0627\u0644\u062B\u0627\u0645\u0646\u0629 \u0645\u0646 \u0627\u0644\u0645\u0648\u0633\u0645 \u0627\u0644\u062B\u0627\u0644\u062B."
    }
  },
  {
    level: "medium",
    source: "/zonta/",
    topic: "show",
    correct: 3,
    en: {
      prompt: "Which brand appeared in Episode 18 of Season 3?",
      options: ["Venduo", "BECOM", "Fino", "Zonta"],
      detail: "Zonta, known for sneakers with Arabic lettering, appeared in Season 3, Episode 18."
    },
    ar: {
      prompt: "\u0623\u064A \u0639\u0644\u0627\u0645\u0629 \u0638\u0647\u0631\u062A \u0641\u064A \u0627\u0644\u062D\u0644\u0642\u0629 18 \u0645\u0646 \u0627\u0644\u0645\u0648\u0633\u0645 3\u061F",
      options: ["\u0641\u0627\u0646\u062F\u0648", "\u0628\u064A\u0643\u0648\u0645", "\u0641\u064A\u0646\u0648", "\u0632\u0648\u0646\u062A\u0627"],
      detail: "\u0638\u0647\u0631\u062A \u0632\u0648\u0646\u062A\u0627\u060C \u0627\u0644\u062A\u064A \u062A\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u062D\u0631\u0648\u0641 \u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0641\u064A \u062A\u0635\u0645\u064A\u0645 \u0623\u062D\u0630\u064A\u062A\u0647\u0627\u060C \u0641\u064A \u0627\u0644\u062D\u0644\u0642\u0629 18 \u0645\u0646 \u0627\u0644\u0645\u0648\u0633\u0645 3."
    }
  },
  {
    level: "medium",
    source: "/fino/",
    topic: "show",
    correct: 3,
    en: {
      prompt: "Which season featured Fino?",
      options: ["Season 1", "Season 5", "Season 3", "Season 4"],
      detail: "Fino\u2019s sandwiches on freshly baked bread featured in Season 4, Episode 7."
    },
    ar: {
      prompt: "\u0641\u064A \u0623\u064A \u0645\u0648\u0633\u0645 \u0638\u0647\u0631 \u0645\u0634\u0631\u0648\u0639 \u0641\u064A\u0646\u0648\u061F",
      options: ["\u0627\u0644\u0645\u0648\u0633\u0645 1", "\u0627\u0644\u0645\u0648\u0633\u0645 5", "\u0627\u0644\u0645\u0648\u0633\u0645 3", "\u0627\u0644\u0645\u0648\u0633\u0645 4"],
      detail: "\u0642\u062F\u0651\u0645 \u0641\u0631\u064A\u0642 \u0641\u064A\u0646\u0648 \u0633\u0646\u062F\u0648\u062A\u0634\u0627\u062A\u0647 \u0628\u062E\u0628\u0632 \u0637\u0627\u0632\u062C \u0641\u064A \u0627\u0644\u062D\u0644\u0642\u0629 7 \u0645\u0646 \u0627\u0644\u0645\u0648\u0633\u0645 4."
    }
  },
  {
    level: "medium",
    source: "/kick-snacks/",
    topic: "show",
    correct: 2,
    en: {
      prompt: "Which of these teams pitched in Season 4?",
      options: ["Mini Melts", "Zonta", "Kick", "Cut X"],
      detail: "The friends behind snack brand Kick appeared in Season 4, Episode 9."
    },
    ar: {
      prompt: "\u0623\u064A \u0645\u0646 \u0647\u0630\u0647 \u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639 \u0638\u0647\u0631 \u0641\u064A \u0627\u0644\u0645\u0648\u0633\u0645 4\u061F",
      options: ["\u0645\u064A\u0646\u064A \u0645\u064A\u0644\u062A\u0633", "\u0632\u0648\u0646\u062A\u0627", "\u0643\u064A\u0643", "\u0643\u0627\u062A \u0625\u0643\u0633"],
      detail: "\u0639\u0631\u0636 \u0627\u0644\u0623\u0635\u062F\u0642\u0627\u0621 \u0627\u0644\u0630\u064A\u0646 \u0623\u0633\u0633\u0648\u0627 \u0643\u064A\u0643 \u0648\u062C\u0628\u0627\u062A\u0647\u0645 \u0627\u0644\u062E\u0641\u064A\u0641\u0629 \u0641\u064A \u0627\u0644\u062D\u0644\u0642\u0629 9 \u0645\u0646 \u0627\u0644\u0645\u0648\u0633\u0645 4."
    }
  },
  {
    level: "medium",
    source: "/gutty/",
    topic: "show",
    correct: 2,
    en: {
      prompt: "Which season featured Gutty?",
      options: ["Season 3", "Season 4", "Season 5", "Season 1"],
      detail: "Gutty\u2019s fast-food pitch aired in the third episode of Season 5."
    },
    ar: {
      prompt: "\u0641\u064A \u0623\u064A \u0645\u0648\u0633\u0645 \u0638\u0647\u0631 \u0645\u0634\u0631\u0648\u0639 \u062C\u0627\u062A\u064A\u061F",
      options: ["\u0627\u0644\u0645\u0648\u0633\u0645 3", "\u0627\u0644\u0645\u0648\u0633\u0645 4", "\u0627\u0644\u0645\u0648\u0633\u0645 5", "\u0627\u0644\u0645\u0648\u0633\u0645 1"],
      detail: "\u0639\u064F\u0631\u0636 \u0645\u0634\u0631\u0648\u0639 \u062C\u0627\u062A\u064A \u0644\u0644\u0648\u062C\u0628\u0627\u062A \u0627\u0644\u0633\u0631\u064A\u0639\u0629 \u0641\u064A \u0627\u0644\u062D\u0644\u0642\u0629 \u0627\u0644\u062B\u0627\u0644\u062B\u0629 \u0645\u0646 \u0627\u0644\u0645\u0648\u0633\u0645 \u0627\u0644\u062E\u0627\u0645\u0633."
    }
  },
  {
    level: "medium",
    source: "/venduo/",
    topic: "show",
    correct: 0,
    en: {
      prompt: "Which of these teams pitched in Season 5?",
      options: ["Venduo", "Fino", "ReNile", "Piccup"],
      detail: "Venduo pitched its marketplace linking clothing brands to factories in Season 5, Episode 4."
    },
    ar: {
      prompt: "\u0623\u064A \u0645\u0646 \u0647\u0630\u0647 \u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639 \u0638\u0647\u0631 \u0641\u064A \u0627\u0644\u0645\u0648\u0633\u0645 5\u061F",
      options: ["\u0641\u0627\u0646\u062F\u0648", "\u0641\u064A\u0646\u0648", "\u0631\u064A\u0646\u0627\u064A\u0644", "\u0628\u064A\u0643\u0623\u0628"],
      detail: "\u0641\u064A \u0627\u0644\u062D\u0644\u0642\u0629 4 \u0645\u0646 \u0627\u0644\u0645\u0648\u0633\u0645 5\u060C \u0639\u0631\u0636 \u0641\u0631\u064A\u0642 \u0641\u0627\u0646\u062F\u0648 \u0645\u0646\u0635\u062A\u0647 \u0627\u0644\u062A\u064A \u062A\u0631\u0628\u0637 \u0639\u0644\u0627\u0645\u0627\u062A \u0627\u0644\u0645\u0644\u0627\u0628\u0633 \u0628\u0627\u0644\u0645\u0635\u0627\u0646\u0639."
    }
  }
];

// ../src/game-rules.mjs
var rules = {
  easy: { count: 4, seconds: 20, points: 100 },
  medium: { count: 3, seconds: 17, points: 200 },
  hard: { count: 3, seconds: 15, points: 300 }
};
var multiplier = /* @__PURE__ */ __name((run) => run >= 5 ? 1.5 : run >= 3 ? 1.2 : 1, "multiplier");
function award(level, seconds, streak, last) {
  const speed = Math.min(50, Math.round(seconds * 50 / rules[level].seconds));
  const points = Math.round((rules[level].points + speed) * multiplier(streak) * (last ? 2 : 1));
  return { speed, points };
}
__name(award, "award");

// worker.js
var cairo = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Africa/Cairo",
  year: "numeric",
  month: "2-digit",
  day: "2-digit"
});
var dayOf = /* @__PURE__ */ __name((ms) => cairo.format(ms), "dayOf");
var pick = /* @__PURE__ */ __name((items) => items[Math.floor(Math.random() * items.length)], "pick");
var fail2 = /* @__PURE__ */ __name((error, status = 400) => {
  throw Response.json({ error }, { status });
}, "fail");
function draw() {
  const deck = [];
  const reserves = {};
  for (const [level, rule] of Object.entries(rules)) {
    const pool = questions.filter((q) => q.level === level);
    const used = [];
    for (let i = 0; i < rule.count; i++) {
      const choices = pool.filter((q) => !used.includes(q));
      const fresh = choices.filter((q) => used.filter((u) => u.topic === q.topic).length < (level === "easy" ? 2 : 1));
      used.push(pick(fresh.length ? fresh : choices));
    }
    deck.push(...used);
    reserves[level] = pick(pool.filter((q) => !used.includes(q)));
  }
  return { deck, reserves };
}
__name(draw, "draw");
function begin(state, q, now) {
  state.order = [0, 1, 2, 3];
  for (let i = 3; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [state.order[i], state.order[j]] = [state.order[j], state.order[i]];
  }
  state.removed = [];
  state.started = now;
  state.deadline = now + rules[q.level].seconds * 1e3;
  state.feedback = null;
}
__name(begin, "begin");
async function standings(db, day, player, period) {
  const since = period === "all" ? "0000-01-01" : period === "week" ? new Date(Date.parse(day) - 6 * 864e5).toISOString().slice(0, 10) : day;
  const { results } = await db.prepare(`
    WITH totals AS (
      SELECT player, name, MAX(day) AS latest, SUM(score) AS points, COUNT(*) AS games
      FROM attempts WHERE day BETWEEN ? AND ? AND score IS NOT NULL GROUP BY player
    ), ranked AS (
      SELECT *, RANK() OVER (ORDER BY points DESC) AS place, COUNT(*) OVER () AS total,
        ROW_NUMBER() OVER (ORDER BY points DESC, player) AS rownum FROM totals
    )
    SELECT name, points, place, games, total, player = ? AS mine,
      (SELECT SUM(score + 100) FROM attempts WHERE player=ranked.player AND score IS NOT NULL) AS xp
    FROM ranked
    WHERE rownum <= 10 OR player = ? ORDER BY rownum
  `).bind(since, day, player, player).all();
  const stats = await db.prepare("SELECT MAX(score) AS best, COUNT(score) AS games FROM attempts WHERE player=?").bind(player).first();
  let resetAt = Date.parse(day) + 21 * 36e5;
  while (dayOf(resetAt) === day) resetAt += 36e5;
  return { day, resetAt, rows: results, ...stats };
}
__name(standings, "standings");
async function play(request, env) {
  const ip = request.headers.get("CF-Connecting-IP") || "local";
  if (!(await env.REQUESTS.limit({ key: ip })).success) fail2("limit", 429);
  if (request.method !== "POST" || request.headers.get("content-type") !== "application/json") fail2("request");
  if (Number(request.headers.get("content-length") || Infinity) > 4096) fail2("size", 413);
  const data = await request.json().catch(() => null);
  if (!data || typeof data.token !== "string" || !/^[a-f0-9]{64}$/.test(data.token)) fail2("token");
  const { action, lang } = data;
  if (lang !== "ar" && lang !== "en") fail2("lang");
  const key = Array.from(
    new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(data.token))),
    (b) => b.toString(16).padStart(2, "0")
  ).join("");
  const db = env.DB;
  const account = await resolve(db, key);
  if (action === "account") return { account: publicAccount(account) };
  if (action === "signin") return { account: publicAccount(await signIn(db, key, account, await verifyGoogle(data.credential, env))) };
  if (action === "signout") {
    if (account) await signOut(db, key);
    return { account: null };
  }
  const player = account ? account.player : key;
  const now = Date.now();
  const day = dayOf(now);
  if (action === "invite") {
    if (data.day !== day) fail2("reset", 409);
    if (typeof data.id !== "string" || !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(data.id)) fail2("missing", 404);
    const target = await db.prepare(`SELECT name, score FROM attempts WHERE day=? AND score IS NOT NULL
      AND json_extract(state,'$.invite')=?`).bind(day, data.id).first();
    return target || fail2("missing", 404);
  }
  if (action === "career") return progress(db, player, day);
  if (action === "board") return standings(db, day, player, data.period);
  if (action !== "start" && data.day !== day) fail2("reset", 409);
  let row = await db.prepare("SELECT * FROM attempts WHERE day=? AND player=?").bind(day, player).first();
  if (!row && action !== "start") fail2("missing", 409);
  const name = typeof data.name === "string" ? data.name.normalize("NFKC").trim().replace(/ +/g, " ") : "";
  if (!row) {
    if (!/^[\p{L}\p{N}][\p{L}\p{N}\p{M} _-]{0,23}$/u.test(name) || /(?:admin|moderator|official|الادارة|مشرف|fuck|shit|كسم|شرموط)/iu.test(name.normalize("NFD").replace(/[\p{M}ـ _-]/gu, ""))) fail2("name");
    if (!(await env.STARTS.limit({ key: ip })).success) fail2("limit", 429);
  }
  let challenge = await db.prepare("SELECT deck FROM challenges WHERE day=?").bind(day).first();
  if (!challenge) {
    await db.prepare("INSERT OR IGNORE INTO challenges(day,deck) VALUES(?,?)").bind(day, JSON.stringify(draw())).run();
    challenge = await db.prepare("SELECT deck FROM challenges WHERE day=?").bind(day).first();
  }
  const { deck, reserves } = JSON.parse(challenge.deck);
  if (!row) {
    const state = { index: 0, score: 0, streak: 0, best: 0, hits: [], used: [] };
    begin(state, deck[0], Date.now());
    await db.prepare("INSERT OR IGNORE INTO attempts(day,player,name,state) VALUES(?,?,?,?)").bind(day, player, name, JSON.stringify(state)).run();
    row = await db.prepare("SELECT * FROM attempts WHERE day=? AND player=?").bind(day, player).first();
  }
  const s = JSON.parse(row.state);
  let q = deck[s.index];
  if (s.skip === s.index) q = reserves[q.level];
  if (action !== "start") {
    if (row.score !== null || data.revision !== row.revision) fail2("stale", 409);
    if (action === "next" && s.feedback) {
      q = deck[++s.index];
      begin(s, q, Date.now());
    } else if (s.feedback) fail2("stale", 409);
    else if (action === "answer" || now >= s.deadline) {
      const expired = now >= s.deadline;
      const choice = expired ? null : data.choice;
      if (!expired && (!Number.isInteger(choice) || choice < 0 || choice > 3 || s.removed.includes(choice))) fail2("choice");
      if (now - s.started < 300) fail2("fast", 409);
      const hit = !expired && s.order[choice] === q.correct;
      s.streak = hit ? s.streak + 1 : 0;
      s.best = Math.max(s.best, s.streak);
      s.hits.push(hit);
      if (hit && now - s.started < 3e3) s.fast = (s.fast || 0) + 1;
      if (hit && ["valuation", "investor"].includes(q.topic)) s[q.topic] = (s[q.topic] || 0) + 1;
      const last = s.hits.length === deck.length;
      const gain = hit ? award(q.level, Math.ceil((s.deadline - now) / 1e3), s.streak, last) : { speed: 0, points: 0 };
      s.score += gain.points;
      s.feedback = { choice, ...gain };
      if (last) {
        row.score = s.score + (s.streak === deck.length ? 500 : 0);
        s.invite = crypto.randomUUID();
      }
    } else if (["half", "extra", "skip"].includes(action) && !s.used.includes(action)) {
      s.used.push(action);
      if (action === "extra") s.deadline += 1e4;
      if (action === "half") {
        const wrong = [0, 1, 2, 3].filter((i) => s.order[i] !== q.correct);
        const keep = pick(wrong);
        s.removed = wrong.filter((i) => i !== keep);
      }
      if (action === "skip") {
        s.skip = s.index;
        q = reserves[q.level];
        begin(s, q, Date.now());
      }
    } else fail2("action");
    const change = await db.prepare("UPDATE attempts SET state=?, revision=revision+1, score=? WHERE day=? AND player=? AND revision=? AND score IS NULL").bind(JSON.stringify(s), row.score, day, player, row.revision).run();
    if (change.meta.changes !== 1) fail2("stale", 409);
    row.revision++;
  }
  if (row.score !== null && !s.invite) {
    const saved = await db.prepare(`UPDATE attempts SET state=json_set(state,'$.invite',COALESCE(json_extract(state,'$.invite'),?))
      WHERE day=? AND player=? RETURNING json_extract(state,'$.invite') AS invite`).bind(crypto.randomUUID(), day, player).first();
    s.invite = saved.invite;
  }
  return {
    invite: s.invite,
    career: row.score === null ? void 0 : await progress(db, player, day),
    day,
    name: row.name,
    revision: row.revision,
    total: row.score,
    score: s.score,
    streak: s.streak,
    best: s.best,
    hits: s.hits,
    used: s.used,
    removed: s.removed,
    index: s.index,
    remaining: Math.max(0, s.deadline - Date.now()),
    level: q.level,
    prompt: q[lang].prompt,
    options: s.order.map((i) => q[lang].options[i]),
    feedback: s.feedback && { ...s.feedback, correct: s.order.indexOf(q.correct), detail: q[lang].detail, source: q.source }
  };
}
__name(play, "play");
var worker_default = {
  async fetch(request, env) {
    const origin = request.headers.get("Origin");
    const local = ["127.0.0.1", "localhost"].includes(new URL(request.url).hostname);
    if (origin !== "https://shark-tank-egypt.directory" && !(local && /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin))) return new Response(null, { status: 403 });
    let response;
    try {
      response = request.method === "OPTIONS" ? new Response(null, { status: 204 }) : Response.json(await play(request, env));
    } catch (error) {
      if (!(error instanceof Response)) console.error(error);
      response = error instanceof Response ? error : Response.json({ error: "server" }, { status: 500 });
    }
    response.headers.set("Access-Control-Allow-Origin", origin);
    response.headers.set("Access-Control-Allow-Methods", "POST, OPTIONS");
    response.headers.set("Access-Control-Allow-Headers", "Content-Type");
    response.headers.set("Access-Control-Max-Age", "3600");
    response.headers.set("Cache-Control", "no-store");
    response.headers.set("Vary", "Origin");
    return response;
  }
};
export {
  worker_default as default
};
