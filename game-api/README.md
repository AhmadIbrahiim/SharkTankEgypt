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

Each browser keeps a random key. D1 stores its hash, nickname, round state and final score. The board shows each player's latest nickname in the selected period. Tied totals share a rank. Practice never submits results. Rate limits, server deadlines and conditional writes deter abuse, but anyone can read the public question bank or create a new browser identity. Avoid using this guest ranking to award prizes.

Career XP equals the sum of completed daily scores plus 100 per completed day. The Worker calculates progress from saved attempts and tracks quick answers, valuation questions and investor questions as part of each server-validated answer. A first-place finish counts after the Cairo date changes, including positive ties. Stored guest keys remain browser-specific.
