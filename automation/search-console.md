# Search Console tracking

Google shows "Crawled – currently not indexed" while it decides whether a page is worth keeping. The site moved from sharktank.ahmed-ibrahim.com to shark-tank-egypt.directory on 2 December 2026, so for the next few weeks Google is also moving its records across. This is the routine for watching that without guessing.

## Once: finish the move

- [ ] The old address redirects page by page. Checked 3 December 2026: `https://sharktank.ahmed-ibrahim.com/en/willma/` returns 301 to `https://shark-tank-egypt.directory/en/willma/`. Keep the old domain's DNS and GitHub Pages redirect in place for at least a year.
- [ ] Both properties are verified in Search Console (the old domain and the new one).
- [ ] Settings → Change of address, on the old property, pointing to shark-tank-egypt.directory.
- [ ] Sitemaps → submit `https://shark-tank-egypt.directory/sitemap.xml` on the new property (670 URLs on 3 December 2026). Remove any old sitemap from the old property.

## Weekly: the same ten pages

Inspect these with URL Inspection every week and write the result in the table: "Indexed", "Crawled – not indexed", "Discovered – not indexed" or "Unknown to Google". Use the same pages every week so the trend means something. They're a fixed random sample of indexable startup pages, six English and four Arabic.

| Page | Week of 7 Dec | 14 Dec | 21 Dec | 28 Dec | 4 Jan |
|---|---|---|---|---|---|
| https://shark-tank-egypt.directory/en/amis-bakery/ | | | | | |
| https://shark-tank-egypt.directory/en/cleo-foods/ | | | | | |
| https://shark-tank-egypt.directory/en/e-stebdal/ | | | | | |
| https://shark-tank-egypt.directory/en/interact/ | | | | | |
| https://shark-tank-egypt.directory/en/scentora/ | | | | | |
| https://shark-tank-egypt.directory/en/tern-icecream/ | | | | | |
| https://shark-tank-egypt.directory/abdelaziz-elmasry/ | | | | | |
| https://shark-tank-egypt.directory/evica/ | | | | | |
| https://shark-tank-egypt.directory/godly-pride/ | | | | | |
| https://shark-tank-egypt.directory/loop/ | | | | | |

Also check these hub pages once a fortnight: https://shark-tank-egypt.directory/sharks/ayman-abbas/, https://shark-tank-egypt.directory/en/sharks/ayman-abbas/, https://shark-tank-egypt.directory/sharks/mohamed-farouk/.

## Weekly: the Pages report

Indexing → Pages on the new property. Record the totals.

| Week of | Indexed | Not indexed | Crawled – currently not indexed | Discovered – currently not indexed | Excluded by noindex |
|---|---|---|---|---|---|
| 7 Dec 2026 | | | | | |

The "Excluded by noindex" figure should be close to the number of noindex pages the site builds (1,022 on 3 December 2026, mostly episode pages, short founder pages and Arabic/English redirects). If "Crawled – currently not indexed" stays flat or grows after six weeks while the sample pages stay unindexed, the problem is content, not the move.

## What changed and when

Write each content change here with its date, so a jump in the report can be matched to a cause.

| Date | Change |
|---|---|
| 2 Dec 2026 | Domain move to shark-tank-egypt.directory |
| 3 Dec 2026 | Episode pages noindexed; repeated FAQs removed; season introductions written |
| 3 Dec 2026 | Startup pages: repeated summary, average-looking comparison figures and empty sections removed |
