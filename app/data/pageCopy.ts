import fs from 'fs'
import path from 'path'

/**
 * Hand-written body copy for the town pages, one file per town in
 * app/data/copy/<slug>.json: the town page plus its 7 service pages.
 *
 * WHY (2026-12-07)
 * Search Console: 451 "Crawled - currently not indexed", 568 "Discovered", and
 * the indexed count sliding from 284 (Sep) to 198 (Dec 3). scripts/similaridade.py
 * showed why: with the town name and numbers masked, 100% of the text on the
 * 819 town x service pages and 99% on the 117 town pages also appeared on other
 * pages. Every sentence was a template, including the Census and weather blocks,
 * which repeated the same frame with a different number.
 *
 * Each page in these files was written on its own from the town's fact pack
 * (jh-painting/_tools/copy_packs.py: Census ACS, Open-Meteo, cities.ts,
 * projects.ts) and passed scripts/copy_check.py: every number and town name
 * traced back to the pack, no unbackable claims, and no more than 10% of its
 * 6-word sequences shared with any other page.
 *
 * A town without a file falls back to the older composed sections, so a missing
 * file degrades to the previous page rather than an empty one.
 */

export interface CopySection {
  h: string
  p: string[]
}

export interface PageCopy {
  lede: string
  meta: string
  sections: CopySection[]
}

const DIR = path.join(process.cwd(), 'app', 'data', 'copy')
const cache = new Map<string, Record<string, PageCopy> | null>()

function load(citySlug: string): Record<string, PageCopy> | null {
  if (!cache.has(citySlug)) {
    let pages: Record<string, PageCopy> | null = null
    try {
      const raw = JSON.parse(fs.readFileSync(path.join(DIR, `${citySlug}.json`), 'utf8'))
      pages = raw?.pages ?? null
    } catch {
      pages = null
    }
    cache.set(citySlug, pages)
  }
  return cache.get(citySlug) ?? null
}

/** `key` is 'city' for the town page, or a service slug. */
export function pageCopy(citySlug: string, key: string): PageCopy | undefined {
  return load(citySlug)?.[key] ?? undefined
}

/** Region hubs and region x service pages: app/data/copy/regions/<region>.json.
 *  `key` is 'region' for the hub, or a service slug. */
export function regionCopy(regionSlug: string, key: string): PageCopy | undefined {
  return load(`regions/${regionSlug}`)?.[key] ?? undefined
}

export const COPY_SOURCES = [
  'U.S. Census Bureau, American Community Survey 5-year estimates',
  'Open-Meteo historical weather (ERA5 reanalysis), daily record 2015-2024',
  'JH Painting project records',
]
