// Journal profiles for /journal/. Built at prebuild by scripts/sync-live-data.mjs
// into /data/j/<shard>.json: every indexed journal, keyed by ISSN-L, with
// aliases for its other ISSNs and its OpenAlex source id.

import { dataUrl } from './data-base'

export interface JournalProfile {
  /** ISSN-L, or the first ISSN */
  k: string
  /** POSI-J id or ISSNL-<issn> */
  pid: string
  /** curated POSI record exists */
  cur?: 1
  t: string
  ab?: string
  alt?: string[]
  pub?: string
  cc?: string
  is: string[]
  hp?: string
  apc?: number
  /** APC as stated on the journal's website, when POSI has verified it (Core Collection), e.g. "USD 450" or "None" */
  apcx?: string
  /** page the verified APC is stated on */
  apcsrc?: string
  oa?: boolean
  dj?: boolean
  /** works, citations, h-index, i10-index */
  w?: number
  c?: number
  h?: number
  i10?: number
  /** first and last publication year */
  y0?: number
  y1?: number
  /** [year, works, citations] ascending */
  cy?: [number, number, number][]
  /** [topic, subfield, field, works] */
  tp?: [string, string | null, string | null, number][]
  soc?: string[]
  /** PSC category and confidence */
  s?: string
  sc?: string
  /** set when the profile is loaded, from its shard */
  pcsEdition?: PcsEditionMeta
  /** Crossref DOI count */
  cr?: number
  src?: string[]
  oid?: string
  /**
   * POSI-EVAL-1.0 evaluation (scripts/sync-live-data.mjs). Ranking fields come
   * from the Citation Ranking edition (PNCI within the PSC category); pcs is a
   * supplementary indicator and ranks nothing.
   */
  ev?: {
    /** metric year */
    y?: number
    /** ranking snapshot date, YYYY-MM-DD */
    snap?: string
    pnci?: number
    /** PNCI model version */
    pm?: string
    /** eligible citable items */
    n?: number
    /** citation coverage, 0–1 */
    cov?: number
    /** ranking PSC category */
    cat?: string
    /** citation rank and category cohort size */
    r?: number
    rt?: number
    /** citation percentile */
    p?: number
    /** Citation Quartile (Q1–Q4, shown as C-Q1–C-Q4) */
    q?: 'Q1' | 'Q2' | 'Q3' | 'Q4'
    /** POSI Zone and its status */
    z?: 1 | 2 | 3 | 4
    zs?: 'official' | 'provisional' | 'not_assigned'
    /** citation_ranking_status and its reason */
    st?: 'official' | 'provisional' | 'insufficient_items' | 'insufficient_category' | 'incomplete_coverage' | 'observation' | 'not_available'
    why?: string
    pcs?: number
    pci?: number
    /** PCI of Core Collection journals: [first and last publication year, citable items, data date, method version] */
    pcim?: [number | null, number | null, number | null, string | null, string | null]
    /** [AJR Rating, AJR model, AJR score, rating status, rating date, model version, reason], Core Collection journals only.
     *  An unscored AJR-M result (not_rateable, not_officially_rankable) has a null rating and score. */
    ajr?: [string | null, string, number | null, string, (string | null)?, (string | null)?, (string | null)?]
    /** PQF score, curated journals only */
    pqf?: number
  }
  /** Earlier Citation Ranking editions that ranked the journal, newest first:
   *  [year, category, rank, category size, quartile, zone, zone status, ranking status] */
  hist?: [number, string | null, number, number | null, 'Q1' | 'Q2' | 'Q3' | 'Q4' | null, 1 | 2 | 3 | 4 | null, 'official' | 'provisional' | 'not_assigned' | null, NonNullable<NonNullable<JournalProfile['ev']>['st']>][]
}

/** What every PCS value in the shards rests on. */
export interface PcsEditionMeta { version: string | null; date: string | null }

interface Shard { p: Record<string, JournalProfile>; a: Record<string, string>; /** absent in shards written before 2027 */ pcs?: PcsEditionMeta }

/** Keep in step with scripts/sync-live-data.mjs. */
const SHARDS = 1024
export function profileShard(key: string): string {
  let h = 0x811c9dc5
  for (const ch of key.toUpperCase()) { h ^= ch.charCodeAt(0); h = Math.imul(h, 0x01000193) >>> 0 }
  return String(h % SHARDS).padStart(4, '0')
}

export function normalizeKey(raw: string): string {
  const v = raw.trim().toUpperCase()
  const issn = v.replace(/[^0-9X]/g, '')
  if (/^\d{7}[\dX]$/.test(issn)) return `${issn.slice(0, 4)}-${issn.slice(4)}`
  if (/^S\d+$/.test(v)) return v
  return raw.trim()
}

// Shards are shared between callers, so a request is never tied to one
// caller's AbortSignal: aborting one caller must not cancel the others.
const cache = new Map<string, Promise<Shard | null>>()
function loadShard(name: string): Promise<Shard | null> {
  let p = cache.get(name)
  if (!p) {
    p = fetch(dataUrl(`j/${name}.json`))
      .then(r => (r.ok ? r.json() : null))
      .catch(e => { cache.delete(name); throw e })
    cache.set(name, p)
  }
  return p
}

/** Resolves an ISSN (any of the journal's) or an OpenAlex source id to its profile. */
export async function getJournalProfile(raw: string, signal?: AbortSignal): Promise<JournalProfile | null> {
  const key = normalizeKey(raw)
  const shard = await loadShard(profileShard(key))
  if (signal?.aborted) throw new DOMException('Aborted', 'AbortError')
  if (!shard) return null
  if (shard.p[key]) return { ...shard.p[key], pcsEdition: shard.pcs }
  const target = shard.a[key]
  if (!target) return null
  const home = await loadShard(profileShard(target))
  if (signal?.aborted) throw new DOMException('Aborted', 'AbortError')
  return home?.p[target] ? { ...home.p[target], pcsEdition: home.pcs } : null
}

export function journalHref(key: string): string {
  return `/journal/?issn=${encodeURIComponent(key)}`
}

export const PSC_CONFIDENCE_TEXT: Record<string, string> = {
  high: 'Assigned with high confidence',
  verified: 'Verified by a subject editor',
  medium: 'Provisional: fewer than 50 works',
  low: 'Provisional: no single subject dominates',
  multidisciplinary: 'Multidisciplinary journal',
  unclassified: 'Not yet classified',
}
