import type { APIContext } from 'astro';
import { startups, sharks, founders, founderIndexable, startupIndexable, categories, catSlug, seasons, dir, brand } from '../config';
import { episodes, rankings } from '../faq';
import { articles } from '../learn';
import { months } from '../hall';

// Each URL lists its Arabic/English twin so Google serves the right language.
export function GET({ site }: APIContext) {
  const root = new URL(import.meta.env.BASE_URL.replace(/\/?$/, '/'), site).href;
  const paths = ['', 'game/', 'deals/', 'compare/', 'image-usage/', 'privacy/', 'analysis/', 'analysis/valuation-cuts/', 'learn/', ...articles.map((a) => `learn/${a.slug}/`), ...(months.length ? ['hall-of-fame/', ...months.map((m) => `hall-of-fame/${m.month}/`)] : []), 'map/', ...startups.filter(startupIndexable).map((x) => `${x.id}/`), 'sharks/', ...sharks.map((p) => `sharks/${p.id}/`), 'founders/', 'faq/', ...founders.filter(founderIndexable).map((p) => `founders/${p.id}/`), ...categories.map((c) => `category/${catSlug(c)}/`), ...seasons.map((x) => `season/${x.season}/`),
    ...rankings.map((r) => `top/${r.id}/`)];
  // Shark × season, shark × sector, sector × season, shark-vs-shark and episode pages, most founder pages and thin startup pages are noindex, so they stay out.
  // lastmod is optional; omit it until reliable per-page dates are available.
  // Startups with a cover poster list its cover art, so image search can find it (only image:loc is still read).
  const coverOf = (p: string) => { const id = p.replace(/\/$/, ''); return brand(id) && startups.some((x) => x.id === id) ? id : null; };
  const urls = paths.flatMap((p) => ['ar', 'en'].map((lang) => `
  <url>
    <loc>${root}${dir(lang)}${p}</loc>${coverOf(p) ? `
    <image:image><image:loc>${root}og/${dir(lang)}${coverOf(p)}-art.jpg</image:loc></image:image>` : ''}
    <xhtml:link rel="alternate" hreflang="ar" href="${root}${p}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${root}en/${p}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${root}${p}"/>
  </url>`));
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${urls.join('')}
</urlset>`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
}
