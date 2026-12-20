// Institutions: live search of the Research Organization Registry (ROR)
// from the visitor's browser. ROR is the canonical registry for research
// organizations; POSI does not copy or re-rank its records — results are
// shown as ROR records them, with the ROR ID as the stable identifier.
// No key is required; ROR data is CC0. The query goes only to api.ror.org
// (see the connect-src allow-list in public/_headers).

export interface InstitutionRecord {
  /** ROR URI, e.g. https://ror.org/042nb2s44 */
  ror: string
  /** Display name as ROR records it */
  name: string
  /** Other recorded names (labels, aliases, acronyms), with language when given */
  otherNames: { value: string; kind: string; lang: string | null }[]
  types: string[]
  status: string | null
  city: string | null
  country: string | null
  countryCode: string | null
  established: number | null
  website: string | null
  domains: string[]
  /** External identifiers ROR crosswalks to (Wikidata, ISNI, GRID, Crossref Funder ID) */
  externalIds: { type: string; value: string }[]
  relationships: { type: string; label: string; ror: string | null }[]
}

const str = (v: unknown): string | null => (typeof v === 'string' && v.trim() ? v.trim() : null)

function httpsUri(v: unknown, host?: string): string | null {
  const s = str(v)
  if (!s) return null
  try {
    const u = new URL(s)
    if (u.protocol !== 'https:') return null
    if (host && u.hostname !== host) return null
    return u.href
  } catch { return null }
}

interface RawName { value?: unknown; types?: unknown; lang?: unknown }
interface RawRecord {
  id?: unknown
  names?: unknown
  types?: unknown
  status?: unknown
  established?: unknown
  domains?: unknown
  links?: unknown
  locations?: unknown
  external_ids?: unknown
  relationships?: unknown
}

export function parseInstitution(raw: unknown): InstitutionRecord | null {
  const r = raw as RawRecord
  const ror = httpsUri(r?.id, 'ror.org')
  if (!ror) return null
  const names: RawName[] = Array.isArray(r.names) ? r.names : []
  const display = names.find(n => Array.isArray(n.types) && n.types.includes('ror_display')) ?? names[0]
  const name = str(display?.value)
  if (!name) return null
  const otherNames = names
    .filter(n => n !== display)
    .map(n => ({
      value: str(n.value) ?? '',
      kind: Array.isArray(n.types) ? (n.types.find(t => t !== 'label') as string | undefined) ?? 'label' : 'label',
      lang: str(n.lang),
    }))
    .filter(n => n.value)
    .slice(0, 12)
  const loc = Array.isArray(r.locations) ? (r.locations[0] as { geonames_details?: Record<string, unknown> })?.geonames_details : undefined
  const links = Array.isArray(r.links) ? r.links as { type?: unknown; value?: unknown }[] : []
  const website = httpsUri(links.find(l => l.type === 'website')?.value)
  const externalIds = (Array.isArray(r.external_ids) ? r.external_ids as { type?: unknown; preferred?: unknown; all?: unknown }[] : [])
    .map(e => ({
      type: str(e.type) ?? '',
      value: str(e.preferred) ?? (Array.isArray(e.all) ? str(e.all[0]) : null) ?? '',
    }))
    .filter(e => e.type && e.value)
  const relationships = (Array.isArray(r.relationships) ? r.relationships as { type?: unknown; label?: unknown; id?: unknown }[] : [])
    .map(rel => ({ type: str(rel.type) ?? '', label: str(rel.label) ?? '', ror: httpsUri(rel.id, 'ror.org') }))
    .filter(rel => rel.type && rel.label)
    .slice(0, 12)
  return {
    ror,
    name,
    otherNames,
    types: Array.isArray(r.types) ? r.types.map(str).filter((s): s is string => !!s) : [],
    status: str(r.status),
    city: str(loc?.name),
    country: str(loc?.country_name),
    countryCode: str(loc?.country_code),
    established: typeof r.established === 'number' && r.established > 0 ? r.established : null,
    website,
    domains: Array.isArray(r.domains) ? r.domains.map(str).filter((s): s is string => !!s).slice(0, 6) : [],
    externalIds,
    relationships,
  }
}

/** Parse a ROR v2 search response. `total` is ROR's match count, not the page size. */
export function parseInstitutionSearch(json: unknown): { total: number; items: InstitutionRecord[] } {
  const j = json as { number_of_results?: unknown; items?: unknown }
  const items = Array.isArray(j?.items)
    ? j.items.map(parseInstitution).filter((x): x is InstitutionRecord => !!x)
    : []
  return { total: typeof j?.number_of_results === 'number' ? j.number_of_results : items.length, items }
}

export function institutionSearchUrl(query: string, page = 1): string {
  const q = new URLSearchParams({ query: `"${query.replace(/"/g, ' ').trim()}"` })
  if (page > 1) q.set('page', String(page))
  return `https://api.ror.org/v2/organizations?${q}`
}

/** A bare ROR ID or URI from user input, normalised to the URI; null when it is neither. */
export function rorUriOf(input: string): string | null {
  const s = input.trim()
  const m = s.match(/^(?:https?:\/\/ror\.org\/)?(0[0-9a-z]{6}[0-9]{2})$/i)
  return m ? `https://ror.org/${m[1].toLowerCase()}` : null
}

export async function searchInstitutions(
  query: string,
  page = 1,
  signal?: AbortSignal,
  fetchFn: typeof fetch = fetch,
): Promise<{ total: number; items: InstitutionRecord[] }> {
  const res = await fetchFn(institutionSearchUrl(query, page), { signal, headers: { accept: 'application/json' } })
  if (!res.ok) throw new Error(`ROR ${res.status}`)
  return parseInstitutionSearch(await res.json())
}

export async function fetchInstitution(
  rorUri: string,
  signal?: AbortSignal,
  fetchFn: typeof fetch = fetch,
): Promise<InstitutionRecord | null> {
  const suffix = rorUri.replace(/^https:\/\/ror\.org\//, '')
  const res = await fetchFn(`https://api.ror.org/v2/organizations/${encodeURIComponent(suffix)}`, {
    signal, headers: { accept: 'application/json' },
  })
  if (res.status === 404) return null
  if (!res.ok) throw new Error(`ROR ${res.status}`)
  return parseInstitution(await res.json())
}
