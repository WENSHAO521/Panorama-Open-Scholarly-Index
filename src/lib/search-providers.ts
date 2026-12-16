// Unified search-provider adapters (Search 2.0). Every source searched
// alongside OpenAlex implements the same small interface: given the page
// query and a JSON getter (session cache, retries, abort — owned by
// openalex.ts), return one page of Works. A provider that fails or is slow
// adds nothing to the page; the caller reports it as not answering.
//
// Compliance notes (checked 2026-12-16):
// - Europe PMC REST: no key, CORS enabled, ~10 req/s per IP; metadata and
//   open-access content reusable under their own licences; no bulk download.
// - Semantic Scholar Graph API: no key needed (shared unauthenticated pool,
//   may 429 under load — handled as a failed source, never retried hard);
//   data under ODC-BY / CC BY-NC, attribution via the per-record source
//   label. No private key is ever sent from the browser.
// Citation counts stay per-source (Work.cited_by_count is that source's own
// figure, labelled as such in the UI) and are never summed across sources.

import type { Work, WorkPage, WorkQuery } from './openalex'
import type { GetJson } from './registries'

export interface SearchProvider {
  /** Display name; also the Work.registry / sources label. */
  name: 'Europe PMC' | 'Semantic Scholar'
  /** One page for the query. Filters a source cannot express are applied by the caller, never faked here. */
  search(qy: WorkQuery, getJson: GetJson, signal?: AbortSignal): Promise<WorkPage>
}

const inv = (abstract: string | null | undefined): Record<string, number[]> | null => {
  const text = (abstract ?? '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
  if (!text) return null
  const out: Record<string, number[]> = Object.create(null)
  text.split(' ').forEach((w, i) => { if (w) (out[w] ??= []).push(i) })
  return out
}

const yearOf = (qy: WorkQuery, which: 'from' | 'to') => qy[which]?.slice(0, 4)

// ---- Europe PMC -----------------------------------------------------------

interface EpmcItem {
  id?: string
  source?: string
  pmid?: string
  pmcid?: string
  doi?: string
  title?: string
  authorList?: { author?: { fullName?: string; firstName?: string; lastName?: string }[] }
  journalInfo?: { journal?: { title?: string; issn?: string; essn?: string }; volume?: string; issue?: string }
  pubYear?: string
  firstPublicationDate?: string
  pageInfo?: string
  abstractText?: string
  isOpenAccess?: string
  inEPMC?: string
  citedByCount?: number
  pubTypeList?: { pubType?: string[] }
  language?: string
  fullTextUrlList?: { fullTextUrl?: { url?: string; availabilityCode?: string; documentStyle?: string }[] }
}

const fullDate = (v: string | undefined, end: boolean) =>
  !v ? (end ? '2100-12-31' : '1800-01-01') : v.length === 4 ? `${v}-${end ? '12-31' : '01-01'}` : v

/** Exact date-boundary check for providers that only filter by year. */
const inDateRange = (w: Work, qy: WorkQuery) => {
  const d = w.publication_date
  if (!d) return true
  const lo = qy.from ? fullDate(qy.from, false) : null
  const hi = qy.to ? fullDate(qy.to, true) : null
  // Year-only dates can only be checked at year granularity.
  if (d.length === 4) return (!lo || d >= lo.slice(0, 4)) && (!hi || d <= hi.slice(0, 4))
  return (!lo || d >= lo) && (!hi || d <= hi)
}

export function europePmcUrl(qy: WorkQuery): string {
  const parts = [qy.q.trim()]
  if (qy.from || qy.to) parts.push(`FIRST_PDATE:[${fullDate(qy.from, false)} TO ${fullDate(qy.to, true)}]`)
  if (qy.oa) parts.push('OPEN_ACCESS:Y')
  if (qy.issn) parts.push(`ISSN:"${qy.issn.replace(/"/g, '')}"`)
  // Europe PMC paginates by cursorMark, not a numeric page: fetch through
  // the requested page in one cursor step and slice it out in search().
  const sp = new URLSearchParams({
    query: parts.filter(Boolean).join(' AND '),
    format: 'json', resultType: 'core',
    pageSize: String(Math.min(qy.perPage * qy.page, 1000)), cursorMark: '*',
  })
  if (qy.sort === 'newest') sp.set('sort', 'FIRST_PDATE_D desc')
  else if (qy.sort === 'cited') sp.set('sort', 'CITED desc')
  return `https://www.ebi.ac.uk/europepmc/webservices/rest/search?${sp}`
}

export function europePmcToWork(m: EpmcItem): Work {
  const doi = m.doi?.trim().toLowerCase() || null
  const oa = m.isOpenAccess === 'Y'
  const ft = m.fullTextUrlList?.fullTextUrl?.find(u => u.availabilityCode === 'OA')
  const issn = [m.journalInfo?.journal?.issn, m.journalInfo?.journal?.essn].filter((x): x is string => !!x)
  const [first, last] = (m.pageInfo ?? '').split(/[-–]/)
  const types = m.pubTypeList?.pubType ?? []
  return {
    id: doi ?? `europepmc:${m.source ?? ''}:${m.id ?? ''}`,
    doi: doi ? `https://doi.org/${doi}` : null,
    title: m.title?.replace(/\.$/, '') ?? null,
    publication_date: m.firstPublicationDate ?? (m.pubYear ? `${m.pubYear}` : null),
    publication_year: m.pubYear ? Number(m.pubYear) || null : null,
    type: types.some(t => /preprint/i.test(t)) ? 'preprint' : types.some(t => /review/i.test(t)) ? 'review' : 'article',
    language: m.language ?? null,
    open_access: { is_oa: oa, oa_status: oa ? 'green' : 'unknown', oa_url: oa ? ft?.url ?? null : null },
    cited_by_count: m.citedByCount ?? 0,
    authorships: (m.authorList?.author ?? []).map(a => ({
      author: { id: '', display_name: a.fullName ?? [a.firstName, a.lastName].filter(Boolean).join(' '), orcid: null, given: a.firstName, family: a.lastName },
      institutions: [],
    })),
    primary_location: {
      source: m.journalInfo?.journal?.title
        ? { id: issn[0] ?? '', display_name: m.journalInfo.journal.title, issn_l: issn[0] ?? null, issn, host_organization_name: null, type: 'journal' }
        : null,
      landing_page_url: m.pmcid ? `https://europepmc.org/article/PMC/${m.pmcid}` : m.id ? `https://europepmc.org/article/${m.source ?? 'MED'}/${m.id}` : doi ? `https://doi.org/${doi}` : null,
      pdf_url: ft?.documentStyle === 'pdf' ? ft.url ?? null : null,
      license: null,
    },
    ids: { pmid: m.pmid ?? null, pmcid: m.pmcid ?? null },
    biblio: { volume: m.journalInfo?.volume ?? null, issue: m.journalInfo?.issue ?? null, first_page: first || null, last_page: last || null },
    abstract_inverted_index: inv(m.abstractText),
    registry: 'Europe PMC',
  }
}

export const europePmcProvider: SearchProvider = {
  name: 'Europe PMC',
  async search(qy, getJson, signal) {
    const j = await getJson(europePmcUrl(qy), 'Europe PMC', signal) as { hitCount?: number; resultList?: { result?: EpmcItem[] } }
    const all = (j.resultList?.result ?? []).map(europePmcToWork)
    return { count: j.hitCount ?? 0, results: all.slice((qy.page - 1) * qy.perPage, qy.page * qy.perPage).filter(w => inDateRange(w, qy)) }
  },
}

// ---- Semantic Scholar -----------------------------------------------------

interface S2Item {
  paperId?: string
  externalIds?: { DOI?: string; PubMed?: string; PubMedCentral?: string; ArXiv?: string }
  title?: string
  abstract?: string | null
  year?: number | null
  publicationDate?: string | null
  venue?: string
  publicationVenue?: { name?: string; issn?: string; type?: string }
  authors?: { authorId?: string; name?: string }[]
  citationCount?: number
  referenceCount?: number
  isOpenAccess?: boolean
  openAccessPdf?: { url?: string } | null
  publicationTypes?: string[] | null
  journal?: { name?: string; volume?: string; pages?: string }
  url?: string
}

const S2_FIELDS = 'title,abstract,year,publicationDate,venue,publicationVenue,authors,citationCount,referenceCount,isOpenAccess,openAccessPdf,externalIds,publicationTypes,journal,url'

export function semanticScholarUrl(qy: WorkQuery): string {
  const sp = new URLSearchParams({
    query: qy.q.trim(),
    fields: S2_FIELDS,
    limit: String(Math.min(qy.perPage, 100)),
    offset: String(Math.min((qy.page - 1) * qy.perPage, 9999)),
  })
  const from = yearOf(qy, 'from'), to = yearOf(qy, 'to')
  if (from || to) sp.set('year', `${from ?? ''}-${to ?? ''}`)
  if (qy.oa) sp.set('openAccessPdf', '')
  // No ISSN, venue or sort parameter exists on relevance search; those
  // filters are applied by the caller or not at all — never faked.
  return `https://api.semanticscholar.org/graph/v1/paper/search?${sp}`
}

const S2_TYPE: Record<string, string> = {
  JournalArticle: 'article', Review: 'review', Conference: 'conference-paper', Book: 'book',
  BookSection: 'book-chapter', Dataset: 'dataset', Editorial: 'editorial', Letter: 'letter',
}

export function semanticScholarToWork(m: S2Item): Work {
  const doi = m.externalIds?.DOI?.trim().toLowerCase() || null
  const issn = m.publicationVenue?.issn ? [m.publicationVenue.issn] : []
  const [first, last] = (m.journal?.pages ?? '').split(/[-–]/)
  const venue = m.publicationVenue?.name || m.journal?.name || m.venue || null
  return {
    id: doi ?? `semanticscholar:${m.paperId ?? ''}`,
    doi: doi ? `https://doi.org/${doi}` : null,
    title: m.title ?? null,
    publication_date: m.publicationDate ?? (m.year ? `${m.year}` : null),
    publication_year: m.year ?? null,
    type: (m.publicationTypes ?? []).map(t => S2_TYPE[t]).find(Boolean) ?? 'article',
    language: null,
    open_access: { is_oa: !!m.isOpenAccess, oa_status: m.isOpenAccess ? 'green' : 'unknown', oa_url: m.openAccessPdf?.url ?? null },
    cited_by_count: m.citationCount ?? 0,
    referenced_works_count: m.referenceCount,
    authorships: (m.authors ?? []).map(a => ({
      author: { id: a.authorId ?? '', display_name: a.name ?? '', orcid: null },
      institutions: [],
    })),
    primary_location: {
      source: venue ? { id: issn[0] ?? '', display_name: venue, issn_l: issn[0] ?? null, issn, host_organization_name: null, type: 'journal' } : null,
      landing_page_url: m.url ?? (m.paperId ? `https://www.semanticscholar.org/paper/${m.paperId}` : doi ? `https://doi.org/${doi}` : null),
      pdf_url: m.openAccessPdf?.url ?? null,
      license: null,
    },
    ids: { pmid: m.externalIds?.PubMed ?? null, pmcid: m.externalIds?.PubMedCentral ?? null },
    biblio: { volume: m.journal?.volume ?? null, issue: null, first_page: first || null, last_page: last || null },
    abstract_inverted_index: inv(m.abstract),
    registry: 'Semantic Scholar',
  }
}

export const semanticScholarProvider: SearchProvider = {
  name: 'Semantic Scholar',
  async search(qy, getJson, signal) {
    const j = await getJson(semanticScholarUrl(qy), 'Semantic Scholar', signal) as { total?: number; data?: S2Item[] }
    return { count: j.total ?? 0, results: (j.data ?? []).map(semanticScholarToWork).filter(w => inDateRange(w, qy)) }
  },
}

/** Providers searched alongside OpenAlex for a text query, in merge order. */
export const EXTRA_PROVIDERS: SearchProvider[] = [europePmcProvider, semanticScholarProvider]
