import { combineFullTextLink, normalizeFullTextLicense, resolveFullText, safeFullTextUrl, type FullTextLink, type FullTextLocation } from './resolver.ts'

type ObjectValue = Record<string, unknown>
const obj = (v: unknown): ObjectValue => v && typeof v === 'object' && !Array.isArray(v) ? v as ObjectValue : {}
const arr = (v: unknown): unknown[] => Array.isArray(v) ? v : []
const str = (v: unknown): string | null => typeof v === 'string' && v.trim() ? v : null

export function normalizeLookupDoi(value: string | null | undefined): string | null {
  const doi = value?.trim().replace(/^https?:\/\/(?:dx\.)?doi\.org\//i, '').toLowerCase()
  return doi && /^10\.\d{4,}\/[\x21-\x7e]+$/.test(doi) && doi.length <= 512 && !doi.split('/').some(part => part === '.' || part === '..') ? doi : null
}

/** Native arXiv DOI only; never guess a preprint from a journal DOI or title.
 *  The canonical abstract page is an identifier-derived link, not a live availability check.
 */
export function arxivNativeLink(doi: string | null | undefined): FullTextLink[] {
  const normalized = normalizeLookupDoi(doi)
  const id = normalized?.match(/^10\.48550\/arxiv\.(\d{4}\.\d{4,5}|[a-z][a-z0-9.-]*\/\d{7})$/)?.[1]
  if (!id || id.includes('..')) return []
  return [{ url: 'https://arxiv.org/abs/' + id, format: 'landing', source: 'arXiv', license: null, version: null }]
}

export function parseUnpaywall(payload: unknown, doi: string): FullTextLink[] {
  const data = obj(payload)
  if (normalizeLookupDoi(str(data.doi)) !== doi || data.is_oa !== true) return []
  const locations: FullTextLocation[] = [data.best_oa_location, ...arr(data.oa_locations)].map(v => {
    const l = obj(v)
    return { is_oa: true, pdf_url: str(l.url_for_pdf), landing_page_url: str(l.url_for_landing_page) ?? str(l.url), license: str(l.license), version: str(l.version), oa_status: str(data.oa_status) }
  })
  return resolveFullText({ registry: 'Unpaywall', locations })
}

export interface PublicationIds {
  pmid?: string | null
  pmcid?: string | null
}

export function biomedicalLookupId(ids?: PublicationIds | null): string | null {
  const pmc = ids?.pmcid?.trim().replace(/^https?:\/\/(?:www\.ncbi\.nlm\.nih\.gov\/pmc|pmc\.ncbi\.nlm\.nih\.gov)\/articles\//i, '').replace(/\/$/, '').toUpperCase()
  if (pmc && /^PMC[1-9]\d{0,11}$/.test(pmc)) return 'pmcid:' + pmc
  const pmid = ids?.pmid?.trim().replace(/^https?:\/\/pubmed\.ncbi\.nlm\.nih\.gov\//i, '').replace(/\/$/, '')
  if (pmid && /^[1-9]\d{0,11}$/.test(pmid)) return 'pmid:' + pmid
  return null
}

export function parseEuropePmc(payload: unknown, doi: string): FullTextLink[] {
  const results = arr(obj(obj(payload).resultList).result)
  const locations: FullTextLocation[] = []
  for (const value of results) {
    const r = obj(value)
    const matches = doi.startsWith('pmcid:') ? str(r.pmcid)?.toUpperCase() === doi.slice(6) : doi.startsWith('pmid:') ? r.source === 'MED' && str(r.id) === doi.slice(5) : normalizeLookupDoi(str(r.doi)) === doi
    if (!matches || r.isOpenAccess !== 'Y') continue
    const pmcid = str(r.pmcid)
    if (pmcid && /^PMC\d+$/.test(pmcid)) locations.push({
      is_oa: true, landing_page_url: 'https://pmc.ncbi.nlm.nih.gov/articles/' + pmcid + '/',
      license: str(r.license), source: { display_name: 'PubMed Central' },
    })
    for (const value of arr(obj(r.fullTextUrlList).fullTextUrl)) {
      const l = obj(value)
      if (l.availabilityCode !== 'OA') continue
      const style = str(l.documentStyle)?.toLowerCase()
      if (style !== 'pdf' && style !== 'html') continue
      locations.push({ is_oa: true, pdf_url: style === 'pdf' ? str(l.url) : null, landing_page_url: style === 'html' ? str(l.url) : null, license: str(r.license), source: { display_name: 'Europe PMC' } })
    }
  }
  return resolveFullText({ registry: 'Europe PMC', locations })
}

/** HAL records must expose a deposited file and an explicit OA flag.
 *  Construct the repository landing page from the validated identifier.
 */
export function parseHal(payload: unknown, doi: string): FullTextLink[] {
  const locations: FullTextLocation[] = []
  for (const value of arr(obj(obj(payload).response).docs)) {
    const d = obj(value)
    if (normalizeLookupDoi(str(d.doiId_s)) !== doi || d.openAccess_bool !== true || d.submitType_s !== 'file') continue
    const id = str(d.halId_s)
    if (!id || !/^[a-z][a-z0-9-]*-\d+(?:v\d+)?$/i.test(id) || !str(d.fileMain_s)) continue
    const url = 'https://hal.science/' + id
    locations.push({ is_oa: true, landing_page_url: url, source: { display_name: 'HAL' } })
  }
  return resolveFullText({ registry: 'HAL', locations })
}

export function parseOpenAire(payload: unknown, doi: string): FullTextLink[] {
  const locations: FullTextLocation[] = []
  for (const value of arr(obj(payload).results)) {
    const product = obj(value)
    const ids = arr(product.pids).map(obj).filter(p => str(p.scheme)?.toLowerCase() === 'doi').map(p => normalizeLookupDoi(str(p.value)))
    if (!ids.includes(doi)) continue
    for (const value of arr(product.instances)) {
      const instance = obj(value)
      const access = obj(instance.accessRight)
      if (access.code !== 'c_abf2') continue
      for (const url of arr(instance.urls)) {
        const address = str(url)
        if (!address) continue
        locations.push({ is_oa: true, landing_page_url: address, license: str(instance.license), source: { display_name: 'OpenAIRE' } })
      }
    }
  }
  return resolveFullText({ registry: 'OpenAIRE', locations })
}

/** Convert the exact legacy Europe PMC article URL into its canonical PMC
 * article page. The identifier is supplied by DOAJ; no title matching or PDF
 * availability claim is made. Arbitrary HTTP destinations remain excluded.
 */
function doajFullTextUrl(value: unknown): string | null {
  const raw = str(value)
  if (!raw) return null
  const legacy = /^https?:\/\/europepmc\.org\/articles\/(PMC[1-9]\d*)\/?(?:\?pdf=render)?$/i.exec(raw)
  if (legacy) return 'https://pmc.ncbi.nlm.nih.gov/articles/' + legacy[1].toUpperCase() + '/'
  return safeFullTextUrl(raw)
}

/** DOAJ only supplies full-text URLs for its exact DOI-matched article records. */
export function parseDoaj(payload: unknown, doi: string): FullTextLink[] {
  const locations: FullTextLocation[] = []
  for (const value of arr(obj(payload).results)) {
    const article = obj(obj(value).bibjson)
    const ids = arr(article.identifier).map(obj).filter(i => str(i.type)?.toLowerCase() === 'doi')
    if (!ids.some(i => normalizeLookupDoi(str(i.id)) === doi)) continue
    for (const value of arr(article.link)) {
      const link = obj(value)
      if (str(link.type)?.toLowerCase() !== 'fulltext') continue
      locations.push({ is_oa: true, landing_page_url: doajFullTextUrl(link.url), source: { display_name: 'DOAJ' } })
    }
  }
  return resolveFullText({ registry: 'DOAJ', locations })
}

/** Publisher-deposited Crossref metadata; no inference from journal membership or DOI prefix alone. */
export function parsePsgPublisher(payload: unknown, doi: string, now = Date.now()): FullTextLink[] {
  const work = obj(obj(payload).message)
  if (!doi.startsWith('10.63802/') || normalizeLookupDoi(str(work.DOI)) !== doi || work.type !== 'journal-article') return []
  const official = (value: unknown) => {
    const url = safeFullTextUrl(str(value))
    if (!url) return null
    const parsed = new URL(url)
    return parsed.origin === 'https://journals.panorama-sg.com' && /\/article\/(?:view|download)\/[1-9]\d*(?:\/[1-9]\d*)*\/?$/.test(parsed.pathname) ? url : null
  }
  const landing = official(obj(obj(work.resource).primary).URL)
  if (!landing) return []
  const eligible = arr(work.license).map(obj).filter(l => {
    const start = obj(l.start).timestamp
    return (l['content-version'] === 'vor' || l['content-version'] === 'unspecified') && typeof start === 'number' && Number.isFinite(start) && start <= now
  })
  const licenses = eligible.map(l => normalizeFullTextLicense(str(l.URL)))
  if (new Set(licenses).size !== 1 || !licenses[0] || !/^(?:cc-by(?:-nc|-nd|-sa|-nc-sa|-nc-nd)?-\d\.\d|cc0-1\.0)$/.test(licenses[0])) return []
  // Crossref's unspecified licence is not a version-of-record claim.
  // Only the official publisher landing page is exposed; no TDM download links.
  return resolveFullText({ registry: 'PSG Journals (Crossref)', locations: [{ is_oa: true, landing_page_url: landing, license: licenses[0], version: eligible.some(l => l['content-version'] === 'vor') ? 'publishedVersion' : null }] })
}

interface Provider {
  id: string
  url: (doi: string) => string
  parse: (payload: unknown, doi: string) => FullTextLink[]
  valid: (payload: unknown) => boolean
  notFoundMeansNoMatch?: boolean
  timeoutMs?: number
}
const psgProvider: Provider = { id: 'PSG Journals (Crossref)', url: doi => 'https://api.crossref.org/works/' + doi.split('/').map(encodeURIComponent).join('/') + '?mailto=posi%40panorama-sg.com', parse: parsePsgPublisher, valid: p => typeof obj(obj(p).message).DOI === 'string', notFoundMeansNoMatch: true }

const providers: readonly Provider[] = [
  { id: 'DOAJ', url: doi => 'https://doaj.org/api/v4/search/articles/' + encodeURIComponent('bibjson.identifier.id:"' + doi.replace(/["\\]/g, c => '\\' + c) + '"') + '?pageSize=10', parse: parseDoaj, valid: p => Array.isArray(obj(p).results) },
  { id: 'OpenAIRE', url: doi => 'https://api.openaire.eu/graph/v3/research-products?' + new URLSearchParams({ pid: doi, type: 'publication', pageSize: '10' }), parse: parseOpenAire, valid: p => Array.isArray(obj(p).results) },
  { id: 'HAL', url: doi => 'https://api.hal.science/search/?' + new URLSearchParams({ q: 'doiId_s:"' + doi.replace(/["\\]/g, c => '\\' + c) + '"', fq: 'submitType_s:file', fl: 'doiId_s,openAccess_bool,submitType_s,halId_s,fileMain_s', wt: 'json', rows: '20' }), parse: parseHal, valid: p => Array.isArray(obj(obj(p).response).docs) },
  { id: 'Unpaywall', url: doi => 'https://api.unpaywall.org/v2/' + doi.split('/').map(encodeURIComponent).join('/') + '?email=posi%40panorama-sg.com', parse: parseUnpaywall, valid: p => typeof obj(p).doi === 'string' && typeof obj(p).is_oa === 'boolean', notFoundMeansNoMatch: true },
  { id: 'Europe PMC', timeoutMs: 15000, url: doi => 'https://www.ebi.ac.uk/europepmc/webservices/rest/search?' + new URLSearchParams({ query: 'DOI:"' + doi.replace(/["\\]/g, '\\$&') + '"', format: 'json', resultType: 'core', pageSize: '20' }), parse: parseEuropePmc, valid: p => Array.isArray(obj(obj(p).resultList).result) || obj(obj(p).resultList).result === undefined && obj(p).hitCount === 0 },
]

export interface ProviderResult {
  provider: string
  status: 'found' | 'no-match' | 'unavailable'
  links: FullTextLink[]
}
const cache = new Map<string, { expires: number; result: ProviderResult }>()
const inFlight = new Map<string, Promise<ProviderResult>>()
const TTL = 10 * 60_000
const blockedUntil = new Map<string, number>()

export function retryAfterMs(value: string | null, now = Date.now()): number {
  if (value && /^\d+$/.test(value.trim())) return Math.max(1000, Number(value) * 1000)
  const date = value ? Date.parse(value) : NaN
  return Number.isFinite(date) ? Math.max(1000, date - now) : 60_000
}

async function lookup(provider: Provider, doi: string): Promise<ProviderResult> {
  const key = provider.id + ':' + doi
  const cached = cache.get(key)
  if (cached && cached.expires > Date.now()) return cached.result
  if ((blockedUntil.get(provider.id) ?? 0) > Date.now()) return { provider: provider.id, status: 'unavailable', links: [] }
  const pending = inFlight.get(key)
  if (pending) return pending
  const promise = (async (): Promise<ProviderResult> => {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), provider.timeoutMs ?? 8000)
    let result: ProviderResult
    try {
      const response = await fetch(provider.url(doi), { signal: controller.signal, credentials: 'omit', referrerPolicy: 'no-referrer' })
      if (response.status === 404 && provider.notFoundMeansNoMatch) result = { provider: provider.id, status: 'no-match', links: [] }
      else if (!response.ok) {
        if (response.status === 429 || (response.status === 503 && response.headers.has('Retry-After'))) {
          blockedUntil.set(provider.id, Date.now() + retryAfterMs(response.headers.get('Retry-After')))
        }
        result = { provider: provider.id, status: 'unavailable', links: [] }
      }
      else {
        const payload: unknown = await response.json()
        if (!provider.valid(payload)) result = { provider: provider.id, status: 'unavailable', links: [] }
        else {
          const links = provider.parse(payload, doi)
          result = { provider: provider.id, status: links.length ? 'found' : 'no-match', links }
        }
      }
    } catch { result = { provider: provider.id, status: 'unavailable', links: [] } }
    finally { clearTimeout(timer) }
    if (cache.size >= 200) {
      const oldest = cache.keys().next().value
      if (oldest !== undefined) cache.delete(oldest)
    }
    cache.set(key, { expires: Date.now() + (result.status === 'unavailable' ? 30_000 : TTL), result })
    return result
  })()
  inFlight.set(key, promise)
  try { return await promise } finally { inFlight.delete(key) }
}

export async function discoverBiomedicalFullText(id: string | null, retryUnavailable = false): Promise<ProviderResult[]> {
  if (!id || !/^(?:pmcid:PMC[1-9]\d{0,11}|pmid:[1-9]\d{0,11})$/.test(id)) return []
  const provider: Provider = {
    id: 'Europe PMC',
    timeoutMs: 15000,
    url: key => 'https://www.ebi.ac.uk/europepmc/webservices/rest/search?' + new URLSearchParams({
      query: key.startsWith('pmcid:') ? 'PMCID:' + key.slice(6) : 'EXT_ID:' + key.slice(5) + ' AND SRC:MED',
      format: 'json', resultType: 'core', pageSize: '10',
    }),
    parse: parseEuropePmc,
    valid: p => Array.isArray(obj(obj(p).resultList).result) || obj(obj(p).resultList).result === undefined && obj(p).hitCount === 0,
  }
  if (retryUnavailable && cache.get(provider.id + ':' + id)?.result.status === 'unavailable') cache.delete(provider.id + ':' + id)
  return [await lookup(provider, id)]
}

export async function discoverFullText(doi: string | null | undefined, retryUnavailable = false, onResult?: (result: ProviderResult) => void): Promise<ProviderResult[]> {
  const normalized = normalizeLookupDoi(doi)
  if (!normalized) return []
  const selected = normalized.startsWith('10.63802/') ? [psgProvider, ...providers] : providers
  if (retryUnavailable) for (const provider of selected) {
    const key = provider.id + ':' + normalized
    if (cache.get(key)?.result.status === 'unavailable') cache.delete(key)
  }
  return Promise.all(selected.map(async provider => {
    const result = await lookup(provider, normalized)
    onResult?.(result)
    return result
  }))
}

export function mergeFullTextLinks(...groups: FullTextLink[][]): FullTextLink[] {
  const unique = new Map<string, FullTextLink>()
  for (const link of groups.flat()) {
    const previous = unique.get(link.url)
    if (!previous) unique.set(link.url, link)
    else unique.set(link.url, combineFullTextLink(previous, link))
  }
  return [...unique.values()].sort((a, b) => preference(b) - preference(a))
}

/** Prefer known publication versions, then explicit PDF links and licence metadata. */
function preference(link: FullTextLink): number {
  const version = link.version === 'publishedVersion' ? 3 : link.version === 'acceptedVersion' ? 2 : link.version === 'submittedVersion' ? 1 : 0
  return version * 10 + (link.format === 'pdf' ? 2 : 0) + (link.license ? 1 : 0)
}
