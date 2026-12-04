# SEO audit

Run with `npm run build && npm run audit-seo`. CI runs it with `--strict`, which fails on any error, and `--verbose` lists every warning.

Title, description and duplicate checks look only at indexable pages, because a `noindex` page never shows a snippet. Everything else (canonicals, hreflang, links, structured data, share images) is checked on every page.

## Latest result (2026-12-04)

| Check | Result |
|---|---|
| HTML pages in `dist/` | 2,556. 860 of them are redirect stubs left at the old `/ar/...` addresses. |
| `noindex` pages | 1,024 (see below) |
| URLs in the sitemap | 672: every indexable page in Arabic and English, and nothing else |
| Internal links checked | 103,886, with 0 broken |
| Titles and descriptions present, unique titles, self-referencing canonicals | 0 errors |
| Reciprocal `hreflang` between ar and en, plus `x-default` | 0 errors |
| Open Graph tags, with `og:image` set to the page's own 1200×630 share card | 0 errors |
| JSON-LD blocks parse; WebSite name matches `og:site_name` | 0 errors |
| robots.txt allows crawling and points to the sitemap | OK |
| Warnings | 4, listed below |

### Open warnings

- One title over 70 characters: the valuation-cuts analysis ("How much do the sharks cut valuations? Five seasons of Shark Tank Egypt deals", 77). Shortening it would cut the question the page answers, so it stays for now.
- Three descriptions under 50 characters, all on ranking pages: `/top/joint-deals/` in both languages and the Arabic `/top/no-deal/`. Each needs a longer, specific summary of the list.

## What is kept out of search, and why

Google flagged pages here as thin. Pages that mostly re-list records with their own pages are kept for visitors but marked `noindex, follow` and left out of the sitemap:

- shark × season, shark × sector and sector × season lists
- shark-vs-shark comparisons and episode pages
- founder pages without a real biography (fewer than 80 words, or no links or other companies)
- startup pages with under 100 words of their own text, until sources fill them in

Each page goes back into the index on its own once it passes its threshold. No change to these pages is needed.

## How the site identifies itself

- **Address:** one setting, `homepage` in `package.json` (plus `public/CNAME`), drives canonicals, the sitemap, robots.txt, share images and IndexNow. The site lives at `shark-tank-egypt.directory`. The old `sharktank.ahmed-ibrahim.com` host and `www.` both 301 to it.
- **Titles:** pages end in "Shark Tank Egypt Directory" (English) or "دليل شارك تانك" (Arabic). The suffix is dropped when the title already names the show or would pass 70 characters.
- **Favicon:** an SVG, a 32px PNG, and a 192px PNG for Google Search, which only shows icons that are a multiple of 48px. `/favicon.ico` exists for clients that ask for it.
- **Entities:** the show's schema links IMDb and TheTVDB. Each shark is spelled one way everywhere, and their profile links (`sameAs`) come only from their own vetted sources, which `check-data` enforces.
- **Dates:** the sitemap has no `lastmod`, and the pages have no `dateModified`, until there are reliable per-page dates. A date that changes with every data refresh would tell Google nothing.

## For LLMs and data users

- `llms.txt` and `llms-full.txt`
- `data/deals.csv` and `data/startups.json`, with sources, verification status and canonical URLs in both languages
- Startup pages open with a short answer-first summary and list their sources in a collapsed section.

## Not done here (needs the owner)

- **Old `/ar/` URLs:** these answer 200 with an instant refresh, because GitHub Pages can't send a 301. A Cloudflare redirect rule (`/ar/*` → `/${1}`, 301) would make them real redirects.
- **Search Console:** watch the Pages report on the new property for "Crawled – currently not indexed", check Manual actions, and file a change of address from the old property.
- **Wikidata and Wikipedia** entries for the show, which LLMs and knowledge panels draw on.
