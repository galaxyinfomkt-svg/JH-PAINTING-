import census from './censusHousing.json'

/**
 * Nearest served towns for each city, by straight-line distance between the
 * Census place coordinates in censusHousing.json.
 *
 * Why this exists: RelatedCities used to show the first 8 towns of the
 * region list, so towns early in that list got dozens of internal links and
 * towns at the end got one or two. Google crawls and values pages by the
 * links pointing at them, so that skew left whole groups of city pages
 * weakly linked. Here each town links to its K nearest neighbours, plus any
 * town that lists it as a neighbour (symmetric closure). That guarantees every
 * city page receives at least K internal links from its real neighbours.
 */

const K = 8

type Pt = { lat: number; lon: number }
const C = (census as { cities: Record<string, Partial<Pt>> }).cities

function miles(a: Pt, b: Pt): number {
  const r = (d: number) => (d * Math.PI) / 180
  const x =
    Math.sin(r(b.lat - a.lat) / 2) ** 2 +
    Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(r(b.lon - a.lon) / 2) ** 2
  return 3958.8 * 2 * Math.asin(Math.sqrt(x))
}

function build(): Map<string, string[]> {
  const pts = Object.entries(C).filter(
    (e): e is [string, Pt] => typeof e[1].lat === 'number' && typeof e[1].lon === 'number',
  )
  const dist = new Map<string, Map<string, number>>()
  const knn = new Map<string, string[]>()
  for (const [s, p] of pts) {
    const row = new Map<string, number>()
    for (const [t, q] of pts) if (t !== s) row.set(t, miles(p, q))
    dist.set(s, row)
    knn.set(s, [...row.entries()].sort((a, b) => a[1] - b[1]).slice(0, K).map(([t]) => t))
  }
  const out = new Map<string, Set<string>>()
  for (const [s, ns] of knn) {
    if (!out.has(s)) out.set(s, new Set())
    for (const t of ns) {
      out.get(s)!.add(t)
      if (!out.has(t)) out.set(t, new Set())
      out.get(t)!.add(s)
    }
  }
  const res = new Map<string, string[]>()
  for (const [s, set] of out) {
    const row = dist.get(s)!
    res.set(s, [...set].sort((a, b) => row.get(a)! - row.get(b)!))
  }
  return res
}

const NEARBY = build()

/** Slugs of the nearest served towns, closest first. Empty if unknown. */
export function nearbyCitySlugs(slug: string): string[] {
  return NEARBY.get(slug) ?? []
}
