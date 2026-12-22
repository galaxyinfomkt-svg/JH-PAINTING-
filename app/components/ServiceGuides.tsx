import Link from 'next/link'
import { blogPosts } from '@/app/data/blogPosts'

/**
 * Three blog guides relevant to the page's service.
 *
 * Why: most blog posts had only one or two internal links pointing at them,
 * and none came from the 819 city × service pages where a homeowner actually
 * weighs the job. Each service has a pool of on-topic posts; the three shown
 * rotate by city so every post in the pool is linked from many pages instead
 * of the same three getting all the links. Marked data-chrome: it is
 * navigation, not page copy.
 */
const POOLS: Record<string, string[]> = {
  'interior-painting': [
    'how-much-does-interior-painting-cost-massachusetts',
    'choosing-interior-paint-colors-that-sell-homes',
    'bathroom-paint-ideas-humidity-mold-resistant-massachusetts',
    'nursery-kids-room-paint-colors-safe-massachusetts-families',
    'popcorn-ceiling-removal-painting-massachusetts-homes',
    'trim-baseboard-painting-tips-massachusetts-colonial-homes',
    'wallpaper-removal-painting-services-massachusetts',
    'best-low-voc-eco-friendly-paints-massachusetts',
    'color-psychology-home-design-paint-affects-mood',
  ],
  'exterior-painting': [
    'best-exterior-paint-colors-massachusetts-homes-2025',
    'preparing-your-home-for-exterior-painting',
    'how-long-does-exterior-paint-last-massachusetts',
    'best-time-of-year-to-paint-house-exterior-massachusetts',
    'painting-brick-houses-massachusetts-pros-cons-costs',
    'aluminum-siding-painting-massachusetts-restore-vs-replace',
    'historic-home-painting-massachusetts-new-england-architecture',
    'victorian-home-transformation-newton-ma-exterior-painting',
    'preparing-massachusetts-home-winter-fall-painting-tips',
  ],
  'commercial-painting': [
    'commercial-painting-tips-massachusetts-businesses',
    'office-painting-boosts-productivity-commercial-tips-massachusetts',
    'commercial-office-painting-framingham-business-park',
    'apartment-condo-painting-boston-greater-massachusetts',
    'garage-floor-epoxy-coating-massachusetts-benefits-costs',
  ],
  'residential-painting': [
    'how-to-choose-painting-contractor-massachusetts-red-flags',
    'diy-vs-professional-painting-when-to-hire-pro',
    'best-paint-brands-sherwin-williams-vs-benjamin-moore',
    'apartment-condo-painting-boston-greater-massachusetts',
    'historic-home-painting-massachusetts-new-england-architecture',
    'best-low-voc-eco-friendly-paints-massachusetts',
  ],
  'cabinet-painting': [
    'cabinet-painting-vs-replacement-which-is-better',
    'kitchen-cabinet-refinishing-wellesley-ma-before-after',
    'kitchen-painting-trends-massachusetts-2025-color-forecast',
    'best-paint-brands-sherwin-williams-vs-benjamin-moore',
  ],
  carpentry: [
    'trim-baseboard-painting-tips-massachusetts-colonial-homes',
    'hardwood-floor-refinishing-guide-massachusetts',
    'deck-staining-sealing-services-massachusetts-guide',
    'fence-staining-services-massachusetts-cedar-pine-composite',
  ],
  'power-washing': [
    'pressure-washing-before-painting-why-it-matters-massachusetts',
    'deck-staining-sealing-services-massachusetts-guide',
    'fence-staining-services-massachusetts-cedar-pine-composite',
    'preparing-your-home-for-exterior-painting',
  ],
}

function hash(s: string): number {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0
  return h
}

export default function ServiceGuides({ service, seed, count = 3 }: { service: string; seed: string; count?: number }) {
  const pool = (POOLS[service] ?? [])
    .map(slug => blogPosts.find(p => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
  if (pool.length === 0) return null
  const start = hash(seed) % pool.length
  const picks = Array.from({ length: Math.min(count, pool.length) }, (_, i) => pool[(start + i) % pool.length])

  return (
    <section data-chrome aria-labelledby="service-guides-heading" style={{ padding: '2.5rem 0' }}>
      <div className="container">
        <h2 id="service-guides-heading" style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem', color: '#0a0e27' }}>
          Helpful Guides Before You Hire
        </h2>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.6rem' }}>
          {picks.map(p => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}`} style={{ color: '#CC0000', fontWeight: 600 }}>
                {p.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
