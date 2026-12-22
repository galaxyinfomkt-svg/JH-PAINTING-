import { MetadataRoute } from 'next'
import { allSitemapEntries } from './data/sitemapSections'

// The full sitemap (every URL). The same entries are also served split by
// section at /sitemaps/<name>.xml, listed in /sitemap-index.xml, so Search
// Console can show how many cities, city x service pages per service,
// regions and blog posts are indexed. Logic lives in data/sitemapSections.ts.
export default function sitemap(): MetadataRoute.Sitemap {
  return allSitemapEntries()
}
