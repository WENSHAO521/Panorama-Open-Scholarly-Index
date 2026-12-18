// Live checks behind the /status/ page. Every row is a real request made
// from the visitor's browser when the page is opened (or re-checked) —
// nothing here is a fixed "operational" label. A check that has not run
// is 'unknown'; one that fails is reported as it failed, with the HTTP
// status when there is one. Probe URLs are the lightest read each
// service offers, and every host is already in the CSP connect-src
// allow-list because the site itself uses these services.

export interface StatusCheckDef {
  id: 'data-layer' | 'openalex' | 'crossref' | 'europepmc' | 'semantic-scholar' | 'ror'
  url: string
}

export const STATUS_CHECKS: StatusCheckDef[] = [
  { id: 'data-layer', url: 'https://data.posi.panorama-sg.com/current.json' },
  { id: 'openalex', url: 'https://api.openalex.org/works?per-page=1&select=id' },
  { id: 'crossref', url: 'https://api.crossref.org/works?rows=0&select=DOI' },
  { id: 'europepmc', url: 'https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID:1&format=json&pageSize=1' },
  { id: 'semantic-scholar', url: 'https://api.semanticscholar.org/graph/v1/paper/search?query=test&limit=1&fields=title' },
  { id: 'ror', url: 'https://api.ror.org/v2/organizations?page=1' },
]

export type CheckOutcome =
  | { kind: 'unknown' }
  | { kind: 'checking' }
  | { kind: 'ok'; ms: number; at: string }
  | { kind: 'http'; status: number; ms: number; at: string }
  | { kind: 'unreachable'; ms: number; at: string }

export interface DataLayerCurrent {
  snapshot: string | null
  release: string | null
}

/** Parse the data layer's current.json pointer; anything unexpected is null, not a guess. */
export function parseCurrent(json: unknown): DataLayerCurrent {
  if (!json || typeof json !== 'object') return { snapshot: null, release: null }
  const o = json as Record<string, unknown>
  const str = (v: unknown) => (typeof v === 'string' && v ? v : null)
  return { snapshot: str(o.snapshot), release: str(o.latest_release) }
}

/** Whole days from an ISO date (yyyy-mm-dd) to another; null when either is not a date. */
export function lagDays(fromIso: string | null, toIso: string | null): number | null {
  if (!fromIso || !toIso) return null
  const a = Date.parse(`${fromIso}T00:00:00Z`), b = Date.parse(`${toIso}T00:00:00Z`)
  if (Number.isNaN(a) || Number.isNaN(b)) return null
  return Math.round((b - a) / 86_400_000)
}

type FetchLike = (url: string, init: { signal: AbortSignal }) => Promise<{ ok: boolean; status: number; json: () => Promise<unknown> }>

/**
 * Run one probe. Never throws: a network failure is 'unreachable', an
 * HTTP error keeps its status. For the data layer, the parsed
 * current.json pointer is returned alongside the outcome.
 */
export async function runCheck(
  def: StatusCheckDef,
  fetchFn: FetchLike = (url, init) => fetch(url, init),
  now: () => number = () => performance.now(),
  timeoutMs = 8000,
): Promise<{ outcome: CheckOutcome; current?: DataLayerCurrent }> {
  const started = now()
  const at = new Date().toISOString()
  try {
    const res = await fetchFn(def.url, { signal: AbortSignal.timeout(timeoutMs) })
    const ms = Math.round(now() - started)
    if (!res.ok) return { outcome: { kind: 'http', status: res.status, ms, at } }
    if (def.id === 'data-layer') {
      const current = parseCurrent(await res.json().catch(() => null))
      return { outcome: { kind: 'ok', ms, at }, current }
    }
    return { outcome: { kind: 'ok', ms, at } }
  } catch {
    return { outcome: { kind: 'unreachable', ms: Math.round(now() - started), at } }
  }
}
