const fail = (error, status = 400) => { throw Response.json({error}, {status}); };
const text = bytes => new TextDecoder().decode(bytes);
const base64url = s => Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/') + '==='.slice((s.length + 3) % 4)), c => c.charCodeAt(0));

let cached, cachedUntil = 0;
async function googleKeys(env) {
  // Local tests pass their own key set. Production reads Google's published keys and honours their cache time.
  if (env.GOOGLE_JWKS) return JSON.parse(env.GOOGLE_JWKS).keys;
  if (Date.now() < cachedUntil) return cached;
  const response = await fetch('https://www.googleapis.com/oauth2/v3/certs');
  if (!response.ok) fail('auth', 503);
  const age = /max-age=(\d+)/.exec(response.headers.get('Cache-Control') || '');
  cached = (await response.json()).keys;
  cachedUntil = Date.now() + (age ? Number(age[1]) * 1000 : 3600000);
  return cached;
}

// Checks a Google Identity Services ID token and returns its claims.
export async function verifyGoogle(credential, env) {
  if (!env.GOOGLE_CLIENT_ID) fail('auth', 503);
  const parts = typeof credential === 'string' ? credential.split('.') : [];
  if (parts.length !== 3) fail('credential');
  let header, claims, signature;
  try {
    header = JSON.parse(text(base64url(parts[0])));
    claims = JSON.parse(text(base64url(parts[1])));
    signature = base64url(parts[2]);
  } catch { fail('credential'); }
  if (!header || typeof header !== 'object' || !claims || typeof claims !== 'object') fail('credential');
  const jwk = (await googleKeys(env)).find(k => k.kid === header.kid);
  if (header.alg !== 'RS256' || !jwk) fail('credential');
  const key = await crypto.subtle.importKey('jwk', jwk, {name:'RSASSA-PKCS1-v1_5', hash:'SHA-256'}, false, ['verify']);
  const signed = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, signature, new TextEncoder().encode(parts[0] + '.' + parts[1]));
  if (!signed || claims.aud !== env.GOOGLE_CLIENT_ID || !['accounts.google.com','https://accounts.google.com'].includes(claims.iss)
    || !(claims.exp * 1000 > Date.now()) || typeof claims.sub !== 'string' || !claims.sub) fail('credential');
  return claims;
}

// A browser key that has signed in acts for its account's main key, so every device shares one history.
export async function resolve(db, key) {
  return db.prepare(`SELECT a.id, a.player, a.name, a.email, a.google_sub FROM account_players k
    JOIN accounts a ON a.id = k.account_id WHERE k.player = ?`).bind(key).first();
}

export const publicAccount = account => account && {name:account.name, email:account.email};

export async function signIn(db, key, linked, claims) {
  if (linked) {
    if (linked.google_sub !== claims.sub) fail('linked', 409);
    return linked;
  }
  const name = typeof claims.name === 'string' ? claims.name.slice(0, 80) : null;
  const email = claims.email_verified && typeof claims.email === 'string' ? claims.email.slice(0, 254) : null;
  const now = Date.now();
  // The account plays under its own id, which no browser token can hash to, so an unlinked browser can't write to it.
  await db.prepare(`INSERT INTO accounts(id, google_sub, player, name, email, created) VALUES(?1,?2,'account:'||?1,?3,?4,?5)
    ON CONFLICT(google_sub) DO UPDATE SET name = excluded.name, email = excluded.email`)
    .bind(crypto.randomUUID(), claims.sub, name, email, now).run();
  const account = await db.prepare('SELECT id, player FROM accounts WHERE google_sub = ?').bind(claims.sub).first();
  await db.batch([
    // Carry this browser's guest rounds into the account. On a day both played, the account's finished round stays,
    // so replaying on a fresh browser and signing in can't replace a score. A finished guest round replaces an
    // unfinished account round.
    db.prepare(`DELETE FROM attempts WHERE player = ?1 AND score IS NULL AND EXISTS (SELECT 1 FROM attempts b
      WHERE b.player = ?2 AND b.day = attempts.day AND b.score IS NOT NULL)`).bind(account.player, key),
    db.prepare('DELETE FROM attempts WHERE player = ?1 AND EXISTS (SELECT 1 FROM attempts b WHERE b.player = ?2 AND b.day = attempts.day)').bind(key, account.player),
    db.prepare('UPDATE attempts SET player = ? WHERE player = ?').bind(account.player, key),
    db.prepare('INSERT OR IGNORE INTO account_players(player, account_id, linked) VALUES(?,?,?)').bind(key, account.id, now),
  ]);
  // Two sign-ins racing from one browser: only the link that landed counts.
  const result = await resolve(db, key);
  if (result?.google_sub !== claims.sub) fail('linked', 409);
  return result;
}

// The browser forgets its key after this, so the next round starts a fresh guest.
export async function signOut(db, key) {
  await db.prepare('DELETE FROM account_players WHERE player = ?').bind(key).run();
}
