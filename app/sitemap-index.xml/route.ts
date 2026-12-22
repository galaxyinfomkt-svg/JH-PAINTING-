import { sitemapSections } from '@/app/data/sitemapSections'

// Sitemap index listing every section sitemap. Submit this one URL in Search
// Console to get per-section indexing numbers.
export const dynamic = 'force-static'

export async function GET() {
  const base = 'https://jhpaintingservices.com'
  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    Object.keys(sitemapSections())
      .map((n) => `<sitemap><loc>${base}/sitemaps/${n}.xml</loc></sitemap>`)
      .join('\n') +
    '\n</sitemapindex>\n'
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } })
}
