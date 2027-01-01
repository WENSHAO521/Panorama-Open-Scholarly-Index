// The benchmark snapshot shown on /benchmark/ (posi-data GLOBAL-BENCHMARK-1.0-SPEC.md): totals of the comparison
// population, synced by scripts/sync-benchmark.mjs. Nothing here feeds a rank, a quartile or a zone.
import raw from './benchmark-snapshot.json' with { type: 'json' }

export type Dimension = 'region' | 'country' | 'language' | 'access' | 'doi' | 'publisher_journals' | 'items' | 'age'
export interface Group { id: string; registry: number; active: number; benchmark: number }

export const BENCHMARK = raw

/** The dimensions the page lists, in its order. `subject` is left to the table of categories. */
export const DIMENSIONS: Dimension[] = ['region', 'country', 'language', 'access', 'doi', 'publisher_journals', 'items', 'age']
/** Bands keep their own order; every other dimension is listed by number of active journals. */
const BANDS: Partial<Record<Dimension, string[]>> = {
  publisher_journals: ['1', '2 to 9', '10 to 99', '100 to 999', '1,000 or more', 'unknown'],
  items: ['1 to 9', '10 to 19', '20 to 49', '50 to 199', '200 to 999', '1,000 or more'],
  age: ['under 5', '5 to 9', '10 to 19', '20 to 49', '50 or more'],
}
/** Entries that gather what has no group of its own; they close a list. */
export const REST = ['groups under 100 active journals', 'unknown']
const TOP = 15

/** The groups of a dimension that have active journals, and how many more groups the snapshot has. */
export function groupsOf(d: Dimension): { rows: Group[]; more: number } {
  const all: Group[] = BENCHMARK.composition[d].filter(g => g.active > 0)
  const bands = BANDS[d]
  if (bands) return { rows: [...all].sort((a, b) => bands.indexOf(a.id) - bands.indexOf(b.id)), more: 0 }
  const named = all.filter(g => !REST.includes(g.id)).sort((a, b) => b.active - a.active)
  const rest = REST.flatMap(id => all.filter(g => g.id === id))
  return { rows: [...named.slice(0, TOP), ...rest], more: Math.max(0, named.length - TOP) }
}
