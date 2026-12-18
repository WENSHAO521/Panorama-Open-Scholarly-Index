// Standard-identifier candidates for a publisher, looked up live in the
// visitor's browser from OpenAlex's publishers registry (grounded in ROR
// and Wikidata). POSI's own data records publisher names as registered on
// each journal and carries no verified identifier, so every result here is
// a candidate matched by name — labelled with its match basis, never
// presented as a verified identity and never merged into POSI records.

const LEGAL_FORMS = new Set(['the', 'bv', 'sa', 'ltd', 'limited', 'inc', 'llc', 'gmbh', 'ag', 'co', 'kg', 'plc', 'srl', 'spa', 'pvt', 'private', 'corp', 'corporation', 'company'])

/**
 * Unicode-preserving comparison key for match labelling. publisherKey is
 * Latin-only (slug-based) and reduces any non-Latin name to the fallback
 * 'publisher', which would label unrelated non-Latin names exact matches.
 * Here letters/numbers of every script survive; only diacritics, punctuation
 * and legal-form tokens are dropped. Empty key never matches.
 */
function matchKey(name: string): string {
  const tokens = name
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean)
  // Fold dotted legal forms split letter by letter (B.V. -> b, v -> bv).
  const folded: string[] = []
  tokens.forEach((t, i) => {
    if (/^[a-z]$/.test(t) && i > 0 && tokens[i - 1].length === 1 && folded.length) {
      folded[folded.length - 1] += t
    } else folded.push(t)
  })
  return folded.filter(t => !LEGAL_FORMS.has(t)).join('-')
}

export interface PublisherIdentifierCandidate {
  /** OpenAlex publisher id, e.g. P4310319965 */
  openalexId: string
  displayName: string
  alternateNames: string[]
  /** ROR URI when OpenAlex carries one */
  ror: string | null
  /** Wikidata URI when OpenAlex carries one */
  wikidata: string | null
  homepage: string | null
  countryCodes: string[]
  worksCount: number | null
  sourcesCount: number | null
  /** How the candidate matched the registered name. */
  match: 'exact-name' | 'alternate-name' | 'similar-name'
}

const str = (v: unknown): string | null => (typeof v === 'string' && v.trim() ? v.trim() : null)
const num = (v: unknown): number | null => (typeof v === 'number' && Number.isFinite(v) ? v : null)

/** Only https links to the registries themselves are ever rendered. */
function registryUri(v: unknown, host: string): string | null {
  const s = str(v)
  if (!s) return null
  try {
    const u = new URL(s)
    return u.protocol === 'https:' && u.hostname === host ? u.href : null
  } catch { return null }
}

function homepageUri(v: unknown): string | null {
  const s = str(v)
  if (!s) return null
  try {
    const u = new URL(s)
    return u.protocol === 'https:' || u.protocol === 'http:' ? u.href : null
  } catch { return null }
}

interface RawPublisher {
  id?: unknown
  display_name?: unknown
  alternate_titles?: unknown
  ids?: { ror?: unknown; wikidata?: unknown }
  homepage_url?: unknown
  country_codes?: unknown
  works_count?: unknown
  sources_count?: unknown
}

/** Parse an OpenAlex /publishers search response into labelled candidates for `registeredName`. */
export function parsePublisherCandidates(json: unknown, registeredName: string): PublisherIdentifierCandidate[] {
  const results = (json as { results?: unknown })?.results
  if (!Array.isArray(results)) return []
  const key = matchKey(registeredName)
  const out: PublisherIdentifierCandidate[] = []
  for (const raw of results as RawPublisher[]) {
    const idUri = registryUri(raw?.id, 'openalex.org')
    const displayName = str(raw?.display_name)
    if (!idUri || !displayName) continue
    const openalexId = idUri.replace(/\/+$/, '').split('/').pop() ?? ''
    if (!/^P\d+$/.test(openalexId)) continue
    const alternateNames = Array.isArray(raw.alternate_titles)
      ? raw.alternate_titles.map(str).filter((s): s is string => !!s).slice(0, 8)
      : []
    const match = key && matchKey(displayName) === key
      ? 'exact-name'
      : key && alternateNames.some(a => matchKey(a) === key) ? 'alternate-name' : 'similar-name'
    out.push({
      openalexId,
      displayName,
      alternateNames,
      ror: registryUri(raw.ids?.ror, 'ror.org'),
      wikidata: registryUri(raw.ids?.wikidata, 'www.wikidata.org'),
      homepage: homepageUri(raw.homepage_url),
      countryCodes: Array.isArray(raw.country_codes)
        ? raw.country_codes.map(str).filter((s): s is string => !!s && /^[A-Za-z]{2}$/.test(s)).map(s => s.toUpperCase())
        : [],
      worksCount: num(raw.works_count),
      sourcesCount: num(raw.sources_count),
      match,
    })
  }
  const rank = { 'exact-name': 0, 'alternate-name': 1, 'similar-name': 2 } as const
  return out.sort((a, b) => rank[a.match] - rank[b.match] || (b.worksCount ?? 0) - (a.worksCount ?? 0)).slice(0, 5)
}

export function publisherCandidatesUrl(registeredName: string): string {
  const q = new URLSearchParams({
    search: registeredName,
    'per-page': '10',
    select: 'id,display_name,alternate_titles,ids,homepage_url,country_codes,works_count,sources_count',
  })
  return `https://api.openalex.org/publishers?${q}`
}

/** Fetch candidates; throws on network/HTTP failure so callers can show "unknown", not "none". */
export async function fetchPublisherCandidates(
  registeredName: string,
  signal?: AbortSignal,
  fetchFn: typeof fetch = fetch,
): Promise<PublisherIdentifierCandidate[]> {
  const res = await fetchFn(publisherCandidatesUrl(registeredName), { signal, headers: { accept: 'application/json' } })
  if (!res.ok) throw new Error(`OpenAlex publishers ${res.status}`)
  return parsePublisherCandidates(await res.json(), registeredName)
}
