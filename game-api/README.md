# Daily challenge

GitHub Pages hosts the game. A separate Cloudflare Worker and D1 database handle ranked play. On localhost, the game uses the local API on port 8787. Practice loads a separate question bundle and works without the Worker.

Run from the repository root in separate terminals.

```sh
npx wrangler@4.176.0 d1 execute DB -c game-api/wrangler.jsonc --local --file game-api/schema.sql
npx wrangler@4.176.0 dev -c game-api/wrangler.jsonc --local --port 8787
```

```sh
node game-api/test.mjs
npm run dev
```

The test writes only to local D1. Deploy the Worker separately when the API, question bank or scoring changes. The current day's deck stays fixed until Cairo midnight.

```sh
npx wrangler@4.176.0 deploy -c game-api/wrangler.jsonc
```

Each browser keeps a random key. D1 stores its hash, nickname, round state and final score. Guests rank under their latest public nickname after finishing a daily challenge. Older rounds keep a guest number until the player publishes their nickname, completes a new public round or signs in. Tied totals share a rank. Practice never submits results. Rate limits, server deadlines and conditional writes deter abuse, but anyone can read the public question bank or create a new browser identity. Avoid using this guest ranking to award prizes.

Career XP equals the sum of completed daily scores plus 100 per completed day. The Worker calculates progress from saved attempts and tracks quick answers, valuation questions and investor questions as part of each server-validated answer. A first-place finish counts after the Cairo date changes, including positive ties. Stored guest keys remain browser-specific.

## Google sign-in

Guests can play without an account. Sign-in links a browser's key to a Google account, so the career, badges and rank follow the player to any device. When a second device signs in to the same account, its guest rounds move into the account. If both played on the same day, the account's finished round stays, even when the guest scored more, so replaying on a fresh browser can't replace a score. A finished guest round does replace an unfinished account round. Signing out detaches only that browser, which then starts as a new guest.

The game asks players to sign in from their career, when they reach the top 100 on the board, and when they pass 1,000 XP. Sign-in stays hidden until a client ID is set.

1. In Google Cloud, create an OAuth client of type Web application. Add `https://shark-tank-egypt.directory` and `http://localhost:4337` as authorized JavaScript origins.
2. Put its client ID in `googleClientId` in `src/config.ts` and in `GOOGLE_CLIENT_ID` in `game-api/wrangler.jsonc`. The ID is public.
3. Apply the new tables to the remote database before deploying the Worker. The Worker reads them on every request, so deploying first breaks all play. Rolling the Worker back after players have linked accounts hides their account history until it is redeployed, because older Worker code reads rounds by browser key only.

```sh
npx wrangler@4.176.0 d1 execute DB -c game-api/wrangler.jsonc --remote --file game-api/schema.sql
npx wrangler@4.176.0 deploy -c game-api/wrangler.jsonc
```

`node game-api/test-accounts.mjs` starts its own local Worker on port 8788 with a throwaway signing key and checks sign-in, merging and sign-out. Run it after applying the schema locally.

## Company links

A signed-in player with at least 1,000 XP can add one company from My career: name, website, an optional profile description of up to 100 characters and an optional role. Every new or edited company starts as `pending` and shows nowhere until an admin approves it. Approved companies appear under their player's name on the board, in the board's "Top 10 companies this week" strip, on the game's start screen and on the homepage.

Selected directory entries link directly to the localized startup page. External HTTPS links go through the Worker: `GET /go/<slug>?from=<placement>` counts the click in `link_clicks` (per day, company and placement) and answers with a 302 to the site. Links carry `rel="ugc nofollow noopener"`. `GET /strip` returns this week's live companies in the top 10 and is cached for five minutes. Both GET routes skip the Origin check, because people open them from anywhere.

The admin page lives at `/admin/` on the site. It is noindex and not linked anywhere. The Worker allows the `admin` and `review` actions only for a signed-in account whose verified Google email is in the `admins` table. Add admins by hand in the D1 console, and keep their emails out of the repository:

```sql
INSERT INTO admins(email) VALUES('someone@example.com');
```

As before, apply `schema.sql` to the remote database before deploying a Worker that reads the new tables. `node game-api/test-accounts.mjs` also covers the unlock rule, review, the redirect and click counts.
