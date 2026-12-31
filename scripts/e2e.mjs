// End-to-end checks of the built site in a real browser. Serves dist/ itself.
// Usage: npm run build && node scripts/e2e.mjs   (CHROMIUM_PATH=… to use a preinstalled browser)
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFileSync, existsSync, globSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';
import assert from 'node:assert/strict';

const BASE = new URL(JSON.parse(readFileSync('package.json', 'utf8')).homepage).pathname.replace(/\/$/, '');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.txt': 'text/plain', '.xml': 'application/xml' };
const server = createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (!p.startsWith(BASE)) { res.writeHead(404).end(); return; }
  p = join('dist', p.slice(BASE.length));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html');
  if (!existsSync(p)) { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'content-type': TYPES[extname(p)] ?? 'application/octet-stream' }).end(readFileSync(p));
}).listen(0);
const U = `http://localhost:${server.address().port}${BASE}`;
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
// Block the outside world (YouTube thumbnails etc.) so tests are fast and deterministic.
const page = async (opts = {}) => { const p = await browser.newPage(opts); await p.route(/^https?:\/\/(?!localhost)/, (r) => r.abort()); return p; };
let passed = 0;
const test = async (name, fn) => { try { await fn(); passed++; console.log('  ✓', name); } catch (e) { console.log('  ✗', name, '\n   ', e.message); process.exitCode = 1; } };
const count = (p) => p.evaluate(() => +document.getElementById('count').textContent.replace(/\D/g, ''));
const visibleNames = (p) => p.$$eval('#grid > li:not([hidden]) h3', (hs) => hs.map((h) => h.textContent.trim()));

await test('home lists startups, 24 per page, show more adds more', async () => {
  const p = await page(); await p.goto(`${U}/en/`);
  assert.ok((await count(p)) > 200);
  assert.equal((await visibleNames(p)).length, 24);
  await p.click('#more'); assert.ok((await visibleNames(p)).length > 24);
});
await test('episode comparisons separate asks, agreements, missing terms and no-deal outcomes', async () => {
  for (const prefix of ['en/', '']) {
    const ar = !prefix;
    const p = await page({ viewport: { width: 375, height: 812 } });
    await p.goto(`${U}/${prefix}season/5/episode/3/`);
    const row = (id) => p.locator(`.pitch-results tbody tr:has(a[href="${BASE}/${prefix}${id}/"])`);
    assert.equal(await p.locator('.pitch-results tbody tr').count(), 3);
    assert.equal(await row('gutty').locator('td').nth(1).innerText(), ar ? 'بلا اتفاق' : 'No deal');
    assert.match(await row('sahahly').locator('td').nth(0).innerText(), /10\u200e?%/);
    assert.match(await row('sahahly').locator('td').nth(1).innerText(), /30\u200e?%/);
    assert.equal(await row('gutty').locator('a[href="https://www.youtube.com/watch?v=cXPw8IH4yGw"]').count(), 1);
    assert.equal(await row('gutty').locator('details').count(), 0);
    assert.ok(await p.locator('.pitch-results .scroll').evaluate((el) => el.scrollWidth > el.clientWidth && el.getBoundingClientRect().right <= innerWidth), 'comparison scrolls within the phone');
    assert.ok(await p.locator('body').evaluate((el) => el.scrollWidth <= innerWidth), 'episode fits the phone');
    await p.goto(`${U}/${prefix}season/0/episode/1/`);
    assert.equal(await row('life-snacks').locator('td').nth(1).innerText(), ar ? 'النتيجة غير مؤكدة' : 'Outcome unconfirmed');
    await p.goto(`${U}/${prefix}season/2/episode/5/`);
    assert.match(await row('shelter').locator('td').nth(0).innerText(), ar ? /المبلغ غير مؤكد/ : /Amount unconfirmed/);
    await p.goto(`${U}/${prefix}season/1/episode/10/`);
    const partial = await row('portal').locator('td').nth(1).innerText();
    assert.match(partial, ar ? /الحصة غير مؤكدة/ : /Equity unconfirmed/);
    assert.match(partial, ar ? /المستثمر غير مؤكد/ : /Investor unconfirmed/);
    await p.close();
  }
});
await test('priority pages fit the phone and have current Arabic text-export links', async () => {
  const digest = readFileSync('dist/llms-full.txt', 'utf8');
  const root = new URL(JSON.parse(readFileSync('package.json', 'utf8')).homepage).href;
  assert.ok(digest.includes(`Arabic: ${root}gutty/`));
  assert.ok(!digest.includes(`Arabic: ${root}ar/`));
  for (const prefix of ['en/', '']) {
    const p = await page({ viewport: { width: 375, height: 812 } });
    await p.goto(`${U}/${prefix}`);
    assert.match(await p.locator('h1').textContent(), prefix ? /Shark Tank Egypt/ : /شارك تانك مصر/);
    await p.locator('.method a[href$="/deals/#method"]').click();
    assert.ok(await p.locator('#method').isVisible());
    await p.goto(`${U}/${prefix}sharks/hala-el-kasem/`);
    assert.ok(await p.locator('body').evaluate((el) => el.scrollWidth <= innerWidth), 'shark page fits the phone');
    assert.equal(await p.locator('.bio-sources').count(), 0);
    await p.close();
  }
});
await test('local startup images appear on cards, heroes and share cards, with a video fallback', async () => {
  for (const prefix of ['en/', '']) {
    const p = await page();
    for (const [id, name, image] of [['countrys', "Country's", '/startups/countrys.jpg'], ['plume', 'Plume', '/screenshots/plume.jpg']]) {
      await p.goto(`${U}/${prefix}?q=${encodeURIComponent(name)}`);
      assert.equal(await p.locator(`#grid a[href="${BASE}/${prefix}${id}/"] img.shot`).getAttribute('src'), `${BASE}${image}`);
      await p.goto(`${U}/${prefix}${id}/`);
      assert.equal(await p.locator('.stage img.bg').getAttribute('src'), `${BASE}${image}`);
      assert.ok(await p.locator('.stage img.bg').evaluate((img) => img.complete && img.naturalWidth > 0));
      assert.equal(JSON.parse(await p.locator('#og-card').textContent()).shot, image);
    }
    await p.goto(`${U}/${prefix}founders/sameh-radwan/`);
    assert.equal(await p.locator('.stage img.bg').getAttribute('src'), `${BASE}/startups/zonta.jpg`);
    await p.route('https://i.ytimg.com/**', (r) => r.fulfill({ contentType: 'image/jpeg', body: readFileSync('public/startups/countrys.jpg') }));
    await p.route('**/startups/countrys.jpg', (r) => r.abort());
    await p.goto(`${U}/${prefix}?q=Country%27s`);
    await p.waitForFunction(() => document.querySelector('#grid a[href$="/countrys/"] img.shot')?.src.startsWith('https://i.ytimg.com/'));
    await p.goto(`${U}/${prefix}countrys/`);
    await p.waitForFunction(() => document.querySelector('.stage img.bg')?.src.startsWith('https://i.ytimg.com/'));
    await p.close();
  }
});
await test('announced startups have searchable bilingual profiles without unverified deals', async () => {
  const previews = JSON.parse(readFileSync('src/data/episode-previews.json', 'utf8'));
  const aired = JSON.parse(readFileSync('src/data/startups.json', 'utf8'));
  const exported = JSON.parse(readFileSync('dist/data/startups.json', 'utf8')).startups;
  const brands = JSON.parse(readFileSync('src/data/brands.json', 'utf8'));
  assert.equal(exported.length, aired.length);
  for (const prefix of ['en/', '']) {
    const p = await page({ viewport: { width: 375, height: 812 } });
    await p.goto(`${U}/${prefix}`);
    assert.equal(await count(p), aired.length);
    for (const preview of previews) {
      const section = p.locator(`#episode-${preview.season}-${preview.episode}-preview`);
      assert.equal(await section.locator('time').getAttribute('datetime'), preview.scheduledAt);
      for (const startup of preview.startups) {
        const record = exported.find((x) => x.id === startup.id);
        assert.equal(record?.appearanceStatus, 'announced');
        assert.equal(record.deal, null);
        assert.deepEqual(record.ask, { amountEGP: null, equityPct: null });
      }
      assert.ok(await section.evaluate((el) => el.getBoundingClientRect().right <= innerWidth && el.scrollWidth <= el.clientWidth), 'preview fits a phone');
      await section.locator('a').click();
      assert.ok(new URL(p.url()).pathname.endsWith(`/season/${preview.season}/`));
      const full = p.locator(`#episode-${preview.season}-${preview.episode}-preview`);
      assert.ok(await full.isVisible());
      assert.equal(await full.locator('li').count(), preview.startups.length);
      assert.equal(await full.locator('a').last().getAttribute('href'), preview.scheduleSource);
      for (const startup of preview.startups) {
        const href = `/${prefix}${startup.id}/`;
        const record = exported.find((x) => x.id === startup.id);
        const { photo, services } = record;
        assert.equal(await full.locator(`h3 a[href="${href}"]`).count(), 1);
        await p.goto(`${U}${href}`);
        assert.equal(await p.locator('h1').textContent(), startup.name[prefix ? 'en' : 'ar']);
        assert.equal(await p.locator('.scheduled time').getAttribute('datetime'), preview.scheduledAt);
        assert.equal(await p.locator('.score').count(), 0);
        assert.equal(await p.locator('#services li').count(), services?.[prefix ? 'en' : 'ar']?.length ?? 0);
        const logo = brands[startup.id]?.logo;
        if (logo) {
          const image = p.locator('.brandlogo img');
          assert.equal(await image.getAttribute('src'), logo);
          assert.ok(await image.evaluate((img) => img.complete && img.naturalWidth > 0), 'official logo loads');
        }
        if (photo) {
          assert.equal(await p.locator('.stage img.bg').getAttribute('src'), photo.url);
          assert.ok(await p.locator('.stage img.bg').evaluate((img) => img.complete && img.naturalWidth > 0), 'profile photo loads');
        }
        assert.ok(await p.locator('body').evaluate((el) => el.scrollWidth <= innerWidth), 'profile fits a phone');
        const founderLinks = await p.locator('#team a[href*="/founders/"]').all();
        assert.equal(founderLinks.length, record.founders.length);
        const founderPages = await Promise.all(founderLinks.map((link) => link.getAttribute('href')));
        for (const [index, founderPage] of founderPages.entries()) {
          assert.ok((await p.goto(`${U}${founderPage}`)).ok());
          assert.equal(await p.locator(`.grid a[href="${href}"]`).count(), 1, 'founder links back to the startup');
          const founder = record.founders[index];
          if (!exported.some((x) => x.appearanceStatus !== 'announced' && x.founders?.includes(founder))) {
            assert.equal(await p.locator('.score').count(), 0, 'founder page has no unverified pitch result');
          }
        }
        await p.goto(`${U}/${prefix}?q=${encodeURIComponent(startup.name.en)}`);
        assert.ok(await p.locator(`#grid a[href="${href}"]`).isVisible(), 'profile is searchable');
        if (photo) assert.equal(await p.locator(`#grid a[href="${href}"] img.shot`).getAttribute('src'), photo.url);
        await p.goto(`${U}/${prefix}season/${preview.season}/`);
      }
      await p.goto(`${U}/${prefix}season/${preview.season}/episode/${preview.episode}/`);
      // Results can arrive one startup at a time, so an episode may mix announced and aired pitches.
      const lineup = exported.filter((x) => x.season === preview.season && x.episode === preview.episode);
      assert.equal(await p.locator('.mini').count(), lineup.length);
      if (lineup.every((x) => x.appearanceStatus === 'announced')) assert.equal(await p.locator('.pitch-results').count(), 0, 'announced episode does not imply verified pitches');
      await p.goto(`${U}/${prefix}`);
    }
    await p.goto(`${U}/${prefix}season/1/`);
    assert.equal(await p.locator('.episode-preview').count(), previews.filter((x) => x.season === 1).length);
    await p.close();
  }
});
await test('search: English, Arabic with spelling variants, typo, multi-word', async () => {
  const p = await page(); await p.goto(`${U}/`);
  for (const q of ['bar jar', 'بار اند جار', 'بار أند جار', 'jar bar', 'Bar & Jar', 'nourhan abaza', 'نورهان اباظه']) {
    await p.fill('#q', q);
    assert.ok((await visibleNames(p)).some((n) => /بار أند جار/.test(n)), `query "${q}" should find Bar & Jar`);
  }
  await p.fill('#q', 'qqqzzz'); assert.equal(await count(p), 0);
  assert.equal(await p.isVisible('#empty'), true, 'empty state shows');
});
await test('hero loads its local photograph, links to the featured deal, and keeps keyboard search usable', async () => {
  for (const prefix of ['en/', '']) {
    const p = await page({ viewport: { width: 1280, height: 800 } }); await p.goto(`${U}/${prefix}`);
    await p.evaluate(() => document.fonts.ready);
    assert.ok(await p.locator('.hero-photo').evaluate((img) => img.complete && img.naturalWidth > 600 && !!img.alt), 'hero photograph loads without a third-party request and has alt text');
    assert.ok((await p.locator('.hero-tools').boundingBox()).y + (await p.locator('.hero-tools').boundingBox()).height < 800, 'search fits the laptop fold');
    for (const width of [320, 375, 414, 768, 1280]) {
      await p.setViewportSize({ width, height: 800 });
      const clipped = await p.locator('.stage').evaluate((hero) => [...hero.querySelectorAll('h1 span, .sub, .feature-link strong, .feature-link small, .totals dd')].filter((e) => {
        const r = e.getBoundingClientRect();
        return r.left < 0 || r.right > innerWidth || e.scrollWidth > e.clientWidth + 1;
      }).map((e) => e.textContent));
      assert.deepEqual(clipped, [], `${prefix || 'ar'} hero at ${width}px`);
    }
    await p.keyboard.press('/');
    assert.ok(await p.locator('#q').evaluate((e) => e === document.activeElement));
    await p.fill('#q', 'bar jar');
    await p.locator('#suggest a').first().waitFor({ state: 'visible' });
    await p.keyboard.press('ArrowDown');
    assert.ok(await p.locator('#suggest').evaluate((e) => e.contains(document.activeElement)));
    await p.keyboard.press('Escape');
    assert.ok(await p.locator('#q').evaluate((e) => e === document.activeElement));
    await p.locator('.feature-link').focus();
    await Promise.all([p.waitForURL(`${U}/${prefix}al-ahram-cookware/`), p.keyboard.press('Enter')]);
    await p.close();
  }
});
await test('filters combine and live in the URL; back button restores them', async () => {
  const p = await page(); await p.goto(`${U}/en/`);
  await p.click('.chips[data-key="s"] .chip[data-v="2"]');
  await p.click('.chips[data-key="d"] .chip[data-v="1"]');
  await p.selectOption('#sh', 'Ayman Abbas');
  const n = await count(p);
  assert.ok(n > 0 && n < 31, `S2 + deal + Ayman Abbas should be a small set (got ${n})`);
  const url = new URL(p.url());
  assert.equal(url.searchParams.get('s'), '2'); assert.equal(url.searchParams.get('d'), '1'); assert.equal(url.searchParams.get('sh'), 'Ayman Abbas');
  await p.click('#grid > li:not([hidden]) a.card'); await p.waitForLoadState();
  await p.goBack(); await p.waitForLoadState();
  assert.equal(await count(p), n, 'same results after Back');
  assert.equal(await p.inputValue('#sh'), 'Ayman Abbas');
  const shared = await page(); await shared.goto(url.href); assert.equal(await count(shared), n, 'shared URL reproduces the view');
});
await test('sort by biggest deal puts the largest deal first', async () => {
  const p = await page(); await p.goto(`${U}/en/?sort=deal`);
  const amounts = await p.$$eval('#grid > li:not([hidden])', (ls) => ls.map((l) => +l.dataset.amount));
  assert.deepEqual(amounts, [...amounts].sort((a, b) => b - a));
});
await test('newest episodes come first and oldest first reverses the order', async () => {
  const records = JSON.parse(readFileSync('src/data/startups.json', 'utf8'));
  const record = new Map(records.map((x) => [x.id, x]));
  for (const prefix of ['en/', '']) {
    const p = await page(); await p.goto(`${U}/${prefix}`);
    const ids = () => p.locator('#grid a.card').evaluateAll((links) => links.map((a) => a.pathname.split('/').filter(Boolean).at(-1)));
    const newest = await ids();
    assert.deepEqual([...new Set(newest.map((id) => record.get(id).season))], [5, 4, 0, 3, 2, 1]);
    for (const season of new Set(records.map((x) => x.season))) {
      const eps = newest.map((id) => record.get(id)).filter((x) => x.season === season).map((x) => x.episode ?? -1);
      assert.ok(eps.every((e, i) => i === 0 || eps[i - 1] >= e), `season ${season} has newest episodes first`);
    }
    await p.selectOption('#sort', 'oldest');
    assert.deepEqual(await ids(), [...newest].reverse());
    await p.reload();
    assert.deepEqual(await ids(), [...newest].reverse(), 'oldest order survives reload');
    await p.selectOption('#sort', '');
    assert.deepEqual(await ids(), newest);
    await p.goto(`${U}/${prefix}season/5/`);
    const episodeNumbers = await p.locator('.group > .ep a').evaluateAll((links) => links.map((a) => Number(a.pathname.split('/').filter(Boolean).at(-1))));
    assert.ok(episodeNumbers.every((e, i) => i === 0 || episodeNumbers[i - 1] > e), 'season groups have newest first');
    await p.close();
  }
});
await test('language switch keeps the page and flips direction', async () => {
  const p = await page(); await p.goto(`${U}/en/bar-and-jar/`);
  assert.equal(await p.getAttribute('html', 'dir'), 'ltr');
  await p.click('header a.lang'); await p.waitForLoadState();
  assert.equal(p.url(), `${U}/bar-and-jar/`); assert.equal(await p.getAttribute('html', 'dir'), 'rtl');
});
await test('main nav works by keyboard and marks the current page', async () => {
  const p = await page(); await p.goto(`${U}/en/deals/`);
  assert.equal(await p.textContent('.nav [aria-current="page"]'), 'Deals');
  await p.keyboard.press('Tab'); // skip link first
  assert.equal(await p.evaluate(() => document.activeElement.className), 'skip');
  await p.focus('.nav a[href$="/sharks/"]');
  await Promise.all([p.waitForURL(/\/en\/sharks\/$/), p.keyboard.press('Enter')]);
});
await test('responsive: no sideways scroll at 320, 375, 414, 768 and 1440px', async () => {
  for (const w of [320, 375, 414, 768, 1440]) for (const path of ['en/', '', 'en/bar-and-jar/', 'bar-and-jar/', 'deals/', 'sharks/ayman-abbas/']) {
    const p = await page({ viewport: { width: w, height: 800 } }); await p.goto(`${U}/${path}`);
    const sw = await p.evaluate(() => document.documentElement.scrollWidth);
    assert.ok(sw <= w, `${path} at ${w}px scrolls sideways (${sw}px)`); await p.close();
  }
});
await test('mobile directory puts results first and keeps navigation labels on one line', async () => {
  for (const prefix of ['en/', '']) for (const width of [320, 375]) {
    const p = await page({ viewport: { width, height: 900 } }); await p.goto(`${U}/${prefix}`);
    await p.evaluate(() => document.fonts.ready);
    const layout = await p.evaluate(() => {
      const grid = document.getElementById('grid');
      const labels = [...document.querySelectorAll('.panel .sechead a, .foot-grid nav > a')];
      return {
        headerHeight: document.querySelector('.site-header').getBoundingClientRect().height,
        gridTop: grid.getBoundingClientRect().top,
        panelTop: document.querySelector('.panel').getBoundingClientRect().top,
        wrapped: labels.filter((e) => {
          const r = document.createRange(); r.selectNodeContents(e);
          return new Set([...r.getClientRects()].map((rect) => Math.round(rect.top))).size > 1;
        }).map((e) => e.textContent),
      };
    });
    assert.ok(layout.gridTop < 1100, `results start too far down at ${prefix || "ar"} ${width}px: ${layout.gridTop}`);
    assert.ok(layout.headerHeight <= 100, `header gained an extra row at ${width}px`);
    assert.ok(layout.gridTop < layout.panelTop, 'startup results precede investor discovery');
    assert.deepEqual(layout.wrapped, [], `wrapped navigation at ${width}px`);
    await p.close();
  }
});
await test('keyboard focus contrasts with both dark and crimson panels', async () => {
  const luminance = (color) => color.match(/[\d.]+/g).slice(0, 3).map(Number).map((c) => {
    c /= 255; return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4;
  }).reduce((sum, c, i) => sum + c * [.2126, .7152, .0722][i], 0);
  for (const prefix of ['en/', '']) {
    const p = await page(); await p.goto(`${U}/${prefix}`);
    for (const [target, surface] of [['.panel .sechead a', '.panel'], ['.chairs a', '.panel'], ['.site-footer .gh', '.site-footer']]) {
      await p.locator(target).first().focus();
      const colors = await p.locator(target).first().evaluate((e, surface) => ({
        visible: e.matches(':focus-visible'), outline: getComputedStyle(e).outlineStyle,
        width: parseFloat(getComputedStyle(e).outlineWidth), ring: getComputedStyle(e).outlineColor,
        bg: getComputedStyle(e.closest(surface)).backgroundColor,
      }), surface);
      assert.ok(colors.visible && colors.outline !== 'none' && colors.width >= 2);
      const [dark, light] = [luminance(colors.ring), luminance(colors.bg)].sort((a, b) => a - b);
      assert.ok((light + .05) / (dark + .05) >= 3, `${target} focus contrast must be at least 3:1`);
    }
    await p.close();
  }
});
await test('published text and Arabic calculators use Latin digits', async () => {
  const nativeDigits = /[\u0660-\u0669\u06f0-\u06f9]/u;
  const files = globSync('**/*.{html,json,xml,txt}', {cwd:'dist'});
  assert.ok(files.includes('game/index.html'));
  assert.deepEqual(files.filter(file=>nativeDigits.test(readFileSync(join('dist',file),'utf8'))), []);
  const p = await page();
  await p.goto(`${U}/compare/?ids=bar-and-jar,tutoro`);
  assert.match(await p.locator('#cmp tbody').innerText(), /[0-9]/);
  assert.doesNotMatch(await p.locator('#cmp tbody').innerText(),nativeDigits);
  await p.goto(`${U}/deals/`);
  await p.fill('#ca','1000000');
  await p.fill('#ce','20');
  assert.match(await p.textContent('#co'), /5,000,000.*4,000,000/);
  await p.close();
});
await test('financial figures use equal-width digits and aligned columns in both languages', async () => {
  for (const prefix of ['en/', '']) {
    const p = await page(); await p.goto(`${U}/${prefix}deals/`); await p.evaluate(() => document.fonts.ready);
    const result = await p.locator('table.all td:nth-child(4)').first().evaluate((e) => {
      const span = document.createElement('span'); e.append(span);
      const widths = (digits) => [...digits].map((digit) => { span.textContent = digit.repeat(5); return span.getBoundingClientRect().width; });
      const values = widths('0123456789');
      span.remove();
      return { spread: Math.max(...values) - Math.min(...values), alignment: getComputedStyle(e).textAlign };
    });
    assert.ok(result.spread < .1, `digits differ in width by ${result.spread}px`);
    assert.equal(result.alignment, 'end');
    await p.close();
  }
});
await test('startup page shows summary, verification and a collapsed source list', async () => {
  const p = await page(); await p.goto(`${U}/en/bar-and-jar/`);
  assert.match(await p.textContent('.answer'), /deal with Ahmed El Sewedy/);
  assert.match(await p.textContent('.verify'), /Verified/);
  assert.equal(await p.locator('details.sources').count(), 1);
  assert.ok(!(await p.locator('details.sources ul').isVisible()), 'sources start collapsed');
  await p.click('details.sources summary');
  assert.ok(await p.locator('details.sources ul a[rel~="nofollow"]').first().isVisible());
  assert.ok(await p.locator('body').evaluate((el) => el.scrollWidth <= innerWidth), 'source URLs fit the page');
  // The pitch video loads on click and must keep the thumbnail's size (it once fell back to 300×150).
  const size = (s) => p.$eval(s, (e) => Math.round(e.getBoundingClientRect().width));
  const w = await size('.player button'); await p.click('.player button');
  assert.equal(await size('.player iframe'), w);
});
await test('valuation calculator: 1M for 20% is 5M post-money, 4M pre-money; rejects bad input', async () => {
  const p = await page(); await p.goto(`${U}/en/deals/`);
  await p.fill('#ca', '1000000'); await p.fill('#ce', '20');
  assert.match(await p.textContent('#co'), /Post-money: EGP 5,000,000 · Pre-money: EGP 4,000,000/);
  await p.fill('#ce', '0'); assert.match(await p.textContent('#co'), /between 0 and 100/);
  await p.fill('#ce', '150'); assert.match(await p.textContent('#co'), /between 0 and 100/);
});
await test('compare: shared URL shows both startups, add by name, remove, unknowns marked', async () => {
  const p = await page(); await p.goto(`${U}/en/compare/?ids=bar-and-jar,tutoro`);
  const heads = await p.$$eval('#cmp thead th a', (as) => as.map((a) => a.textContent));
  assert.deepEqual(heads, ['Bar & Jar', 'Tutoruu']);
  assert.match(await p.textContent('#cmp tbody'), /3\.5M EGP/); // Bar & Jar deal amount
  assert.ok((await p.$$('#cmp td.unk')).length > 0, 'unknown values are marked');
  await p.fill('#add', 'Stunning'); await p.dispatchEvent('#add', 'change');
  assert.match(p.url(), /ids=bar-and-jar%2Ctutoro%2Cstunning|ids=bar-and-jar,tutoro,stunning/);
  await p.click('[data-rm="tutoro"]');
  assert.deepEqual(await p.$$eval('#cmp thead th a', (as) => as.map((a) => a.textContent)), ['Bar & Jar', 'Stunning']);
});
await test('founder profiles distinguish personal and company links in both languages', async () => {
  for (const prefix of ['en/', '']) {
    const p = await page(); await p.goto(`${U}/${prefix}founders/shorouk-alaa/`);
    const personal = p.getByRole('region', { name: prefix ? 'Personal profiles' : 'حسابات شخصية', exact: true });
    assert.equal(await personal.locator('a').getAttribute('href'), 'https://www.linkedin.com/in/shrouk-alaa-eldin/');
    const company = p.getByRole('region', { name: prefix ? 'Company links: Career 180' : 'روابط الشركة: كارير 180', exact: true });
    assert.ok(await company.locator('a[href="https://career-180.com/"]').isVisible());
    assert.ok(await p.locator('a[href="https://career-180.com/en/qualifying/experts/shrouk-alaa-2"]').count());
    const people = await p.locator('script[type="application/ld+json"]').evaluateAll((scripts) => scripts.flatMap((s) => {
      const data = JSON.parse(s.textContent); return data['@graph'] ?? [data];
    }).filter((n) => n['@type'] === 'Person'));
    assert.ok(people.some((n) => n.sameAs?.includes('https://www.linkedin.com/in/shrouk-alaa-eldin/')));
    assert.ok(people.every((n) => !n.sameAs?.includes('https://career-180.com/')));
    await p.locator('.pic img').scrollIntoViewIfNeeded();
    await p.waitForFunction(() => document.querySelector('.pic img')?.naturalWidth > 0);
    await p.close();
  }
});
await test('The floating game link stays in the bottom corner and opens the game in the page language', async () => {
  const p = await page({viewport:{width:320,height:720},reducedMotion:'reduce'});
  for (const ar of [true,false]) {
    const prefix = ar ? '' : 'en/';
    await p.goto(`${U}/${prefix}sharks/`);
    const link = p.getByRole('link',{name:ar?'العب التحدي 10 أسئلة كل يوم':'Play the challenge 10 questions daily',exact:true});
    const artwork = link.locator('img');
    await artwork.evaluate(image => image.decode());
    assert.equal(await artwork.evaluate(image => getComputedStyle(image).animationName),'none');
    await p.evaluate(() => window.scrollTo(0,document.body.scrollHeight));
    assert.ok(await p.evaluate(() => window.scrollY > 0));
    const box = await link.boundingBox();
    assert.ok(Math.abs(720 - box.y - box.height - 16) < 1);
    assert.ok(Math.abs((ar ? box.x : 320 - box.x - box.width) - 16) < 1);
    await link.click();
    await p.waitForURL(`${U}/${prefix}game/`);
    assert.equal(await p.locator('.game-launcher').count(),0);
    assert.match(await p.locator('#entry h1').textContent(), ar ? /تحدي\s+شارك تانك/ : /Shark\s+Challenge/);
    assert.ok(await p.locator('#entry h1').evaluate(heading=>{
      const box = heading.getBoundingClientRect();
      return box.left >= 0 && box.right <= innerWidth && heading.scrollWidth <= heading.clientWidth;
    }));
    if (ar) {
      for (const width of [320,768,1366]) {
        await p.setViewportSize({width,height:850});
        assert.ok(await p.locator('#entry h1 span').evaluate(async title=>{
          await document.fonts.ready;
          const range = document.createRange();
          range.selectNodeContents(title);
          const text = range.getBoundingClientRect();
          const form = title.closest('form').getBoundingClientRect();
          return new Set([...range.getClientRects()].map(rect=>rect.top)).size === 1
            && text.left >= form.left - 1 && text.right <= form.right + 1;
        }), `Arabic wordmark fits on one line at ${width}px`);
      }
      await p.setViewportSize({width:320,height:720});
    }
  }
  await p.close();
});
await test('200 bilingual questions have distinct prompts, answers, explanations and working sources', async () => {
  const p = await page();
  let keys;
  for (const prefix of ['', 'en/']) {
    await p.goto(`${U}/${prefix}game/`);
    assert.equal(await p.getAttribute('#round','data-bank'), null);
    const { questions } = await import('../src/quiz.ts');
    const bank = questions.map(q => ({ ...q, ...q[prefix ? 'en' : 'ar'], source: BASE + '/' + prefix + q.source.slice(1) }));
    assert.equal(bank.length, 200);
    for (const field of ['prompt', 'source', 'detail']) assert.equal(new Set(bank.map(q => q[field])).size, 200, field);
    assert.deepEqual(['easy','medium','hard'].map(level => bank.filter(q => q.level === level).length), [80,80,40]);
    const current = bank.map(q => {
      assert.equal(q.options.length, 4);
      assert.equal(new Set(q.options).size, 4);
      assert.ok(q.options[q.correct] && q.options.every(o => o.trim()) && q.prompt.trim() && q.detail.trim());
      assert.ok(q.source.startsWith(BASE + '/' + prefix) && existsSync(join('dist', q.source.slice(BASE.length), 'index.html')), q.source);
      return [q.level, q.topic, q.correct, q.source.slice(BASE.length + prefix.length + 1)];
    });
    if (keys) assert.deepEqual(current, keys);
    keys = current;
  }
  await p.close();
});
await test('The Profile page shows rank, badges, rank thresholds and the game bar in both languages', async () => {
  const p = await page({viewport:{width:320,height:720}, reducedMotion:'reduce'});
  await p.route('http://127.0.0.1:8787/**', r => r.fulfill({json:{
    xp:4485, counts:{perfect:10,fast:5,valuation:1,chain:10,days:1,investor:1,wins:0,hits:10}, unlocked:[], best:4120, games:64, account:null,
  }}));
  for (const ar of [false,true]) {
    await p.goto(`${U}/${ar ? '' : 'en/'}game/me/`);
    await p.waitForSelector('#collection:visible',{timeout:4000});
    assert.equal(await p.textContent('#tierName'),ar ? 'صياد الصفقات' : 'Deal Hunter');
    assert.equal(await p.textContent('#bestScore'),'4120');
    assert.equal(await p.locator('#trophies .earned').count(),3);
    await p.click('[aria-controls=ladder]');
    assert.ok(await p.isHidden('#trophies'));
    assert.equal(await p.locator('#ladder li:visible').count(),8);
    assert.equal(await p.getAttribute('.gameBar a[aria-current=page]','href'),`/${ar ? '' : 'en/'}game/me/`);
    assert.ok(await p.locator('.gameBrand img').evaluate(img => new URL(img.src).pathname === '/logo.svg' && img.naturalWidth > 0));
    assert.ok(await p.locator('.gameBar').evaluate(bar => bar.offsetTop === 0 && bar.scrollWidth <= innerWidth));
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  }
  await p.close();
});
await test('Every founder card has its picture and the filters still work', async () => {
  const p = await page();
  await p.goto(`${U}/en/founders/`);
  const cards = p.locator('#fl li'), total = await cards.count();
  assert.equal(await p.locator('#fl .pic > img[src*="/people/pp/"]').count(), total);
  assert.equal(await p.locator('#fl img[src*="/startups/"]').count(), 0, 'no startup photo stands in for a founder');
  const bad = await p.evaluate(async () => (await Promise.all([...document.querySelectorAll('#fl img')].map(async (i) => (await fetch(i.src)).ok ? null : i.src))).filter(Boolean));
  assert.deepEqual(bad, []);
  await p.selectOption('#fd', '1');
  const shown = await p.locator('#fl li:visible').count();
  assert.ok(shown > 0 && shown < total);
  assert.equal(await p.locator('#fl li:visible .out.ok').count(), shown);
  await p.selectOption('#fd', ''); await p.fill('#fq', 'raseedi');
  assert.deepEqual(await p.locator('#fl li:visible strong').allTextContents(), ['Ahmed Attallah']);
  await p.close();
});
await test('a deal agreed in dollars shows its amount', async () => {
  const p = await page();
  for (const [prefix, amount] of [['', 'مليون دولار'], ['en/', '$1M']]) {
    for (const path of ['', 'dark-entry/', 'founders/ebrahem-hegazy/', 'deals/', 'season/5/episode/13/']) {
      await p.goto(`${U}/${prefix}${path}`);
      assert.ok((await p.locator('main').textContent()).replaceAll('\u00a0', ' ').includes(amount), `/${prefix}${path}`);
    }
  }
  await p.close();
});
await test('a founder with no confirmed photo is not shown with someone else', async () => {
  const p = await page();
  // A startup with a photo of its own whose only founder has none.
  const people = JSON.parse(readFileSync('src/data/people.json', 'utf8')), startups = JSON.parse(readFileSync('src/data/startups.json', 'utf8'));
  const startup = startups.find((x) => x.photo && x.founders?.length === 1 && !x.video && people.some((f) => f.kind === 'founder' && f.name.en === x.founders[0] && !f.photo));
  assert.ok(startup, 'the data still has such a founder');
  const { id } = people.find((f) => f.kind === 'founder' && f.name.en === startup.founders[0]);
  for (const path of [`/founders/${id}/`, `/en/founders/${id}/`]) {
    await p.goto(`${U}${path}`);
    assert.equal(await p.locator('main img[src*="/startups/"], .stage img.bg').count(), 0);
    assert.equal(await p.locator(`.grid a[href$="/${startup.id}/"]`).count(), 1);
  }
  await p.close();
});
await test('Arabic founder titles wrap and ranked scores line up at 320px', async () => {
  const p = await page({viewport:{width:320,height:720},reducedMotion:'reduce'});
  await p.goto(`${U}/founders/`);
  const title = p.locator('#fl small').filter({hasText:'الرئيس التنفيذي للتكنولوجيا في فونديرا'}).first();
  assert.ok(await title.evaluate(async el=>{
    await document.fonts.ready;
    const range = document.createRange();
    range.selectNodeContents(el);
    const lines = [...range.getClientRects()];
    return lines.length > 1 && lines.every(r=>r.left>=0 && r.right<=innerWidth);
  }));
  await p.route('http://127.0.0.1:8787/**', r => r.fulfill({json:{
    rows:[
      {kind:'team',slug:'fekra-labs',name:'Fekra Labs',link:'fekra',place:1,points:3650,players:3,xp:15000},
      {kind:'solo',profile:'nour-ab12',link:'test',startup:{id:'yumby',name:{en:'Yumby',ar:'يامبي'}},name:'نور Mahmoud \u0661\u06f2\u0663 عبد الله',place:2,points:150,players:1,xp:900},
    ],
    mine:null, resetAt:Date.now()+3600000,
  }}));
  await p.goto(`${U}/game/leaderboard/`);
  const scores = p.locator('#rows .points');
  await scores.last().waitFor();
  assert.deepEqual(await scores.evaluateAll(items => items.map(el => el.firstChild.textContent)),['3,650','150']);
  assert.match(await p.locator('#rows li').last().textContent(),/Mahmoud 123/);
  assert.equal(await p.getAttribute('#rows li:first-child .rowMain','href'),'/game/team/#fekra-labs');
  assert.equal(await p.getAttribute('#rows li:last-child .rowMain','href'),'/p/nour-ab12/?from=board');
  assert.equal(await p.getAttribute('#rows li:last-child .site','href'),'/yumby/');
  assert.equal(await p.getAttribute('#rows li:first-child .site','href'),'http://127.0.0.1:8787/go/fekra?from=board');
  assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  const left = await scores.evaluateAll(items=>items.map(el=>el.getBoundingClientRect().left));
  assert.ok(Math.abs(left[0]-left[1])<1);
  await p.close();
});
await test('Shark Challenge scores all ten questions and resets on replay in both languages', async () => {
  for (const ar of [false, true]) {
    const p = await page({ viewport: { width: ar ? 320 : 1280, height: 800 }, reducedMotion: 'reduce' });
    if (ar) await p.addInitScript(() => {
      const original = CanvasRenderingContext2D.prototype.fillText;
      window.cardText = [];
      CanvasRenderingContext2D.prototype.fillText = function (text, ...args) {
        window.cardText.push(text);
        return original.call(this, text, ...args);
      };
    });
    await p.clock.install({time: new Date('2026-01-01T00:00:00Z')});
    await p.clock.pauseAt(new Date('2026-01-01T00:00:02Z'));
    await p.goto(`${U}/${ar ? '' : 'en/'}game/`);
    await p.click('#practice');
    await p.fill('#player', '   ');
    await p.click('#enter');
    assert.ok(await p.isVisible('#entry'));
    await p.fill('#player', ar ? 'أحمد Mahmoud \u0661\u06f2\u0663' : 'Ahmed');
    await p.click('#enter');
    const prompts = new Set();
    const sources = new Set();
    const card = p.locator('#round article:visible');
    for (let i = 0; i < 10; i++) {
      assert.equal(await card.getAttribute('data-level'), i < 4 ? 'easy' : i < 7 ? 'medium' : 'hard');
      assert.ok(await p.locator('#round').evaluate(round => round.scrollWidth <= round.clientWidth));
      if (i === 0) {
        assert.equal(await p.textContent('#nickname'), ar ? 'أحمد Mahmoud 123' : 'Ahmed');
        await p.click('#half');
        assert.equal(await card.locator('button:enabled').count(), 2);
        await p.clock.fastForward(16000);
        assert.ok(await p.isVisible('#clock.urgent'));
        await p.click('#extra');
        assert.equal(await p.textContent('#seconds'), '14');
        const original = await card.locator('h2').textContent();
        await p.click('#skip');
        assert.notEqual(await card.locator('h2').textContent(), original);
        assert.equal(await card.getAttribute('data-level'), 'easy');
        assert.equal(await p.locator('#tools button:disabled').count(), 3);
      }
      prompts.add(await card.locator('h2').textContent());
      await card.locator(ar && i === 4 ? '[data-answer=no]' : '[data-answer=yes]').first().click();
      assert.equal(await card.locator('button:disabled').count(), 4);
      assert.ok(await card.locator('.reveal').isVisible());
      sources.add(await card.locator('#source').getAttribute('href'));
      await p.click('#next');
    }
    assert.equal(prompts.size, 10);
    assert.equal(sources.size, 10);
    assert.equal(await p.textContent('#total'), ar ? '3,050' : '4,385');
    assert.equal(await p.textContent('#best'), ar ? '5' : '10');
    assert.ok(await p.locator('#result').evaluate(result => result.scrollWidth <= result.clientWidth));
    await p.click('#shareScore');
    await p.waitForFunction(() => document.querySelector('#previewCard').naturalHeight === 1350);
    const link = await p.inputValue('#manualLink');
    assert.ok(new URL(link).hash.startsWith('#play='));
    assert.ok(new URL(await p.getAttribute('#whatsapp','href')).searchParams.get('text').includes(link));
    await p.locator('#formats button').last().click();
    await p.waitForFunction(() => {
      const image = document.querySelector('#previewCard');
      return image.naturalWidth === 1080 && image.naturalHeight === 1920;
    });
    assert.equal(await p.getAttribute('#saveCard','download'),'shark-story.png');
    if (ar) {
      const text = await p.evaluate(() => window.cardText.join(' '));
      assert.match(text,/3,050/);
      assert.doesNotMatch(text,/[\u0660-\u0669\u06f0-\u06f9]/u);
    }
    assert.ok(await p.locator('#shareBox').evaluate(d => d.scrollWidth <= d.clientWidth));
    assert.equal(await p.inputValue('#manualLink'),link);
    await p.keyboard.press('Escape');

    const friend = await page({reducedMotion:'reduce'});
    await friend.clock.install({time:new Date('2026-01-01T00:00:00Z')});
    await friend.clock.pauseAt(new Date('2026-01-01T00:00:02Z'));
    await friend.goto(link);
    const switcher = friend.locator('.gameLang');
    const translated = await switcher.getAttribute('href');
    assert.equal(new URL(translated,U).hash,new URL(link).hash);
    await switcher.click();
    await friend.waitForFunction(() => document.querySelector('#timed').disabled);
    assert.ok((await friend.textContent('#invite')).includes(ar ? 'أحمد' : 'Ahmed'));
    await friend.click('#practice');
    await friend.fill('#player','Nour');
    await friend.click('#enter');
    const sharedSources = [];
    for (let i = 0; i < 10; i++) {
      await friend.locator('.choices [data-answer=yes]').click();
      sharedSources.push(await friend.getAttribute('#source','href'));
      await friend.click('#next');
    }
    const stripLang = path => path.replace(BASE + '/en/',BASE + '/');
    assert.deepEqual(sharedSources.map(stripLang), [...sources].map(stripLang));
    assert.match(await friend.textContent('#comparison'),ar ? /You beat/ : /تعادلت/);
    await friend.click('#replay');
    assert.equal(await friend.getAttribute('#source','href'),sharedSources[0]);
    assert.ok(await friend.isDisabled('#skip'));
    await friend.close();

    await p.click('#replay');
    assert.ok(!prompts.has(await card.locator('h2').textContent()));
    assert.equal(await p.textContent('#score'), '0');
    assert.equal(await card.locator('button:enabled').count(), 4);
    assert.equal(await p.locator('#tools button:enabled').count(), 3);
    await p.clock.fastForward(10000);
    await card.locator('[data-answer=yes]').click();
    assert.equal(await p.textContent('#score'), '125');
    await p.click('#next');
    await p.clock.fastForward(20000);
    assert.ok(await card.locator('.timeout').isVisible());
    assert.equal(await p.textContent('#combo'), '0');
    assert.equal(await p.textContent('#score'), '125');
    await p.close();
  }
});
await test('The mobile game defers larger assets and plays audio only after opt-in', async () => {
  const p = await page({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
  await p.addInitScript(() => {
    window.noteCount = 0;
    const createOscillator = AudioContext.prototype.createOscillator;
    AudioContext.prototype.createOscillator = function () {
      window.gameContext = this;
      window.noteCount++;
      return createOscillator.call(this);
    };
  });
  await p.goto(`${U}/game/`);
  const initial = await p.evaluate(() => performance.getEntriesByType('resource').map(entry => new URL(entry.name).pathname));
  assert.ok(initial.includes('/tank-mobile.webp'));
  assert.ok(!initial.includes('/medals.webp') && !initial.includes('/tank.webp'));
  assert.ok(!initial.some(path => path.includes('/quiz.')));
  const toggle = p.getByRole('button',{name:'الصوت',exact:true});
  assert.equal(await toggle.getAttribute('aria-pressed'),'false');
  await p.click('#practice');
  await p.uncheck('#timed');
  await p.fill('#player','نور');
  await p.click('#enter');
  await p.click('.choices [data-answer=yes]');
  assert.equal(await p.evaluate(() => window.noteCount),0);
  await toggle.tap();
  await p.waitForFunction(() => window.noteCount === 2);
  assert.equal(await toggle.getAttribute('aria-pressed'),'true');
  await p.evaluate(() => window.gameContext.suspend());
  await p.tap('#next');
  await p.waitForFunction(() => window.gameContext.state === 'running');
  await p.evaluate(() => window.gameContext.close());
  await p.locator('.choices [data-answer=no]').first().tap();
  await p.waitForFunction(() => window.noteCount === 4);
  await p.reload();
  assert.equal(await toggle.getAttribute('aria-pressed'),'true');
  assert.equal(await p.evaluate(() => window.noteCount),0);
  await toggle.click();
  await p.reload();
  assert.equal(await toggle.getAttribute('aria-pressed'),'false');
  await p.close();
});
await test('Ranked friend links open verified results and recover after expiry', async () => {
  const p = await page({reducedMotion:'reduce'});
  const day = '2026-12-18';
  const invite = 'dceb184b-0f69-4a66-8650-cedc392d34de';
  await p.route('http://127.0.0.1:8787/**', route => {
    const data = route.request().postDataJSON() ?? {}; // GET /strip has no body
    if (data.action === 'invite') {
      if (data.day !== day) return route.fulfill({status:409,json:{error:'reset'}});
      assert.equal(data.id,invite);
      return route.fulfill({json:{name:'نور',score:3210}});
    }
    if (data.action === 'start') assert.equal(data.publicName,true);
    if (data.action === 'start') return route.fulfill({json:{
      day,invite,name:'منى',index:9,best:9,streak:9,score:3500,total:3500,hits:Array(9).fill(true),
    }});
    if (data.action === 'board') {
      const mine = {kind:'solo',name:'منى',guest:true,mine:true,players:1,points:3500,place:1,total:1};
      return route.fulfill({json:{day,rows:[mine],mine}});
    }
    return route.fulfill({json:{day,rows:[]}});
  });
  await p.goto(`${U}/game/#daily=${day}.${invite}`);
  await p.getByText(/تتخطى نتيجة .*نور.* في تحدي اليوم/).waitFor();
  await p.click('#daily');
  await p.fill('#player','منى');
  await p.click('#enter');
  await p.locator('#comparison').waitFor();
  assert.match(await p.textContent('#comparison'),/تخطّيت نتيجة .*نور/);
  assert.equal(await p.locator('#resultTrack .hit').count(),9);
  assert.equal(await p.textContent('#nearby .mine .name'),'منى');
  assert.equal(await p.locator('#nearby li').count(),1);
  await p.click('#shareScore');
  assert.equal(new URL(await p.inputValue('#manualLink')).hash,`#daily=${day}.${invite}`);
  await p.goto(`${U}/en/game/#daily=2000-01-01.${invite}`);
  await p.getByText('This challenge has ended. You can play today’s round.').waitFor();
  assert.ok(await p.isEnabled('#enter'));
  await p.close();
});
await test('Signing out clears the game identity, nickname and sound setting', async () => {
  const p = await page();
  let previous;
  await p.route('http://127.0.0.1:8787/**', route => {
    const {action,token} = route.request().postDataJSON() ?? {};
    if (action === 'signout') previous = token;
    return route.fulfill({json:{xp:0,counts:{},games:0,account:previous ? null : {name:'Nour'}}});
  });
  await p.goto(`${U}/en/game/me/`);
  await p.waitForSelector('.signout');
  const key = await p.evaluate(() => {
    localStorage.setItem('shark-name','Nour');
    localStorage.setItem('shark-sound','on');
    return localStorage.getItem('shark-key');
  });
  await p.click('.signout');
  await p.waitForFunction(old => localStorage.getItem('shark-key') && localStorage.getItem('shark-key') !== old, key);
  assert.equal(previous,key);
  assert.deepEqual(await p.evaluate(() => ['shark-name','shark-sound'].map(k => localStorage.getItem(k))),[null,null]);
  await p.close();
});
await test('Admin answers that land after a sign-out in another tab never redraw player emails', async () => {
  const p = await page({reducedMotion:'reduce'});
  const company = {id:'c1', slug:'nile', name:'Nile Tools', site:'https://nile.example', pitch:'Hand tools for workshops.',
    status:'pending', note:null, submitted:1, reviewed:null, owner_name:'Salma', owner_email:'salma@example.com', role:null, members:1, clicks:0};
  const overview = {companies:[company], players:[{id:'a1', name:'Salma', email:'salma@example.com', created:1, company:'Nile Tools',
    company_status:'pending', xp:1200, games:4, last_played:'2026-12-19'}], clicks:[]};
  let signedIn = true, release;
  const held = new Promise(resolve => { release = resolve; });
  await p.route('http://127.0.0.1:8787/**', async route => {
    const data = route.request().postDataJSON() ?? {};
    if (data.action === 'account') return route.fulfill({json:{account:signedIn ? {name:'Nour', email:'nour@example.com'} : null}});
    if (data.action === 'admin') return route.fulfill(signedIn ? {json:overview} : {status:401, json:{error:'signin'}});
    if (data.action === 'review') { await held; return route.fulfill({json:{...overview, companies:[{...company, status:'live', reviewed:2}]}}); }
    return route.fulfill({status:404, json:{error:'unknown'}});
  });
  await p.goto(`${U}/admin/`);
  await p.getByRole('button', {name:'Approve Nile Tools'}).click();
  signedIn = false;
  await p.evaluate(() => window.dispatchEvent(new StorageEvent('storage', {key:'shark-key'})));
  await p.waitForFunction(() => document.getElementById('app').hidden && !document.body.innerText.includes('salma@example.com'));
  release();
  await p.waitForTimeout(300);
  assert.ok(await p.locator('#app').isHidden());
  assert.equal(await p.locator('text=salma@example.com').count(), 0);
  await p.close();
});
await test('Player profiles show public numbers, private stats for the owner, and take reports', async () => {
  const p = await page({reducedMotion:'reduce'});
  const profile = {slug:'nour-ab12', name:'Nour Hassan', xp:31240, tier:5, week:1, place:3, best:4120, games:64, since:'2026-10-02',
    streak:12, badges:['perfect','fast','chain'], company:{slug:'fekra', name:'Fekra Labs', pitch:'Simple bookkeeping for home kitchens.', role:'Founder', host:'fekra.example'}};
  const calls = [];
  let owner = true;
  await p.route('http://127.0.0.1:8787/**', route => {
    const data = route.request().postDataJSON() ?? {};
    calls.push(data);
    if (data.action === 'profile') return route.fulfill(data.slug === profile.slug ? {json:profile} : {status:404, json:{error:'profile'}});
    if (data.action === 'view') return route.fulfill({json:{counted:true}});
    if (data.action === 'stats' && !owner) return route.fulfill({status:403, json:{error:'owner'}});
    if (data.action === 'stats') return route.fulfill({json:{slug:profile.slug, period:data.period, company:'live', views:40, clicks:6,
      earlier:data.period === 'all' ? null : {views:20, clicks:6}, daily:[{name:'2026-12-18', count:15}, {name:'2026-12-19', count:25}],
      sources:[{name:'board', count:30}, {name:'share', count:10}], placements:[{name:'profile', count:4}, {name:'board', count:2}]}});
    if (data.action === 'report') return route.fulfill({json:{reported:true}});
    return route.fulfill({status:404, json:{error:'unknown'}});
  });
  await p.goto(`${U}/en/player/?p=${profile.slug}&from=board`);
  await p.locator('#profile').waitFor();
  assert.equal(await p.textContent('#name'), 'Nour Hassan');
  assert.equal(await p.textContent('#tierLine'), 'Shark · 31,240 XP');
  assert.equal(await p.textContent('#weekPlace'), '#1 this week');
  assert.equal(await p.textContent('#badgeCount'), '3/8');
  const visit = p.locator('#companyLink');
  assert.equal(await visit.getAttribute('href'), 'http://127.0.0.1:8787/go/fekra?from=profile');
  assert.equal(await visit.getAttribute('rel'), 'ugc nofollow noopener noreferrer');
  await p.locator('#stats').waitFor();
  assert.equal(await p.textContent('#views'), '40');
  assert.equal(await p.textContent('#viewsChange'), '+100% vs the period before');
  assert.equal(await p.textContent('#rate'), 'Clicks on this page’s Visit button equal 10% of its views.');
  assert.deepEqual(calls.find(c => c.action === 'view'), {...calls.find(c => c.action === 'view'), slug:profile.slug, source:'board'});
  await p.click('[data-period="all"]');
  await p.waitForFunction(() => document.querySelector('[data-period="all"]').getAttribute('aria-pressed') === 'true');
  assert.equal(await p.textContent('#viewsChange'), '');
  assert.ok(await p.locator('#report').isHidden());
  // Anyone else sees the Report button and no stats.
  owner = false;
  await p.reload();
  await p.locator('#profile').waitFor();
  assert.ok(await p.locator('#stats').isHidden());
  await p.click('#report summary');
  await p.check('input[value="spam"]');
  await p.click('#reportForm button');
  await p.getByText('Thanks, we got your report').waitFor();
  assert.equal(calls.find(c => c.action === 'report').reason, 'spam');
  await p.goto(`${U}/player/?p=missing-0000`);
  await p.locator('#missing').waitFor();
  assert.ok(await p.locator('#profile').isHidden());
  await p.close();
});
await test('Team invite links open the team page, join the team and share it', async () => {
  const p = await page({viewport:{width:375,height:812}, reducedMotion:'reduce'});
  const calls = [];
  let member = false;
  const team = () => ({slug:'fekra', name:'Fekra Labs', points:800 + (member ? 50 : 0), place:2, link:'fekra', pitch:'Lab kits for schools.',
    member, owner:false, size:5, players:[{name:'Nour Hassan', slug:'nour-ab12', points:500, xp:31240, owner:true}, {name:'Karim', points:300, xp:900, owner:false},
      ...(member ? [{name:'Test', slug:'test-1', points:50, xp:100, owner:false}] : [])]});
  await p.route('http://127.0.0.1:8787/**', route => {
    if (route.request().method() !== 'POST') return route.fulfill({json:{companies:[]}});
    const data = route.request().postDataJSON() ?? {};
    calls.push(data);
    if (data.action === 'account') return route.fulfill({json:{account:{name:'Test', email:'t@example.com', slug:'test-1'}}});
    if (data.action === 'join') { member = true; return route.fulfill({json:{team:{slug:'fekra', name:'Fekra Labs', owner:false, players:3}}}); }
    if (data.action === 'leave') { member = false; return route.fulfill({json:{team:null, name:'Test'}}); }
    if (data.action === 'team') return route.fulfill({json:team()});
    return route.fulfill({json:{}});
  });
  p.on('dialog', dialog => dialog.accept());
  // The old invite address still works.
  await p.goto(`${U}/en/game/#team=fekra`);
  await p.waitForURL(/\/en\/game\/team\/#fekra$/);
  await p.locator('#team:not([hidden])').waitFor();
  assert.equal(calls.find(c => c.action === 'team').slug, 'fekra');
  assert.equal(await p.getAttribute('.tabs [data-period="week"]', 'aria-pressed'), 'true');
  assert.equal(await p.textContent('#teamName'), 'Fekra Labs');
  assert.equal(await p.getAttribute('#teamSite a', 'href'), 'http://127.0.0.1:8787/go/fekra?from=team');
  assert.equal(await p.getAttribute('#players a', 'href'), '/en/p/nour-ab12/?from=team');
  assert.equal(await p.getAttribute('.gameBar a[aria-current=page]', 'href'), '/en/game/leaderboard/');
  await p.click('#join');
  await p.getByText('You play for this team.').waitFor();
  assert.equal(calls.find(c => c.action === 'join').team, 'fekra');
  assert.match(await p.inputValue('#teamLink'), /\/en\/game\/team\/#fekra$/);
  assert.equal(await p.locator('#players li').count(), 3);
  await p.click('#leave');
  await p.locator('#join:not([hidden])').waitFor();
  assert.ok(calls.some(c => c.action === 'leave'));
  assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await p.close();
});
await browser.close(); server.close();
console.log(`e2e: ${passed} passed${process.exitCode ? ', some FAILED' : ''}`);
