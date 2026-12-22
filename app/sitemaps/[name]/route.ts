import { sitemapSections } from '@/app/data/sitemapSections'

// /sitemaps/<section>.xml, e.g. /sitemaps/cities.xml or
// /sitemaps/city-exterior-painting.xml. Same URLs as /sitemap.xml, split so
// Search Console can report indexing per section.
export const dynamic = 'force-static'

export function generateStaticParams() {
  return Object.keys(sitemapSections()).map((name) => ({ name: `${name}.xml` }))
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')

export async function GET(_req: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params
  const entries = sitemapSections()[name.replace(/\.xml$/, '')]
  if (!entries) return new Response('Not found', { status: 404 })
  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    entries
      .map((e) => {
        const lm = e.lastModified ? new Date(e.lastModified).toISOString() : ''
        return `<url><loc>${esc(e.url)}</loc>${lm ? `<lastmod>${lm}</lastmod>` : ''}</url>`
      })
      .join('\n') +
    '\n</urlset>\n'
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } })
}
