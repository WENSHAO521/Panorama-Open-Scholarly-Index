import { normalizeFullTextLicense, resolveFullText, safeFullTextUrl, type FullTextLink } from './resolver.ts'

export interface PublisherRecord {
  doi: string
  landingUrl: string
  pdfUrls: string[]
  license: string
  verifiedAt: string
}
export interface PublisherManifest {
  schemaVersion: 1
  publisher: 'PSG'
  records: PublisherRecord[]
}

function exactDoi(raw: unknown): string | null {
  if (typeof raw !== 'string') return null
  const value = raw.trim().toLowerCase().replace(/^https:\/\/doi\.org\//, '')
  return /^10\.63802\/[\x21-\x7e]{1,500}$/.test(value) && !value.split('/').some(p => p === '.' || p === '..') ? value : null
}
/** Review dates use UTC calendar days, not the visitor's local time zone. */
export function validPublisherReviewDate(value: unknown, now = Date.now()): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const date = new Date(value + 'T00:00:00Z')
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value && date.getTime() <= now
}
function object(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : {}
}
function officialArticle(value: unknown): URL | null {
  if (typeof value !== 'string') return null
  const safe = safeFullTextUrl(value)
  if (!safe) return null
  const url = new URL(safe)
  if (url.origin !== 'https://journals.panorama-sg.com' || url.search || url.hash) return null
  if (!/^\/(?:index\.php\/)?[a-zA-Z0-9_-]+\/article\/(?:view|download)\/[1-9]\d*(?:\/[1-9]\d*){0,2}\/?$/.test(url.pathname)) return null
  return url
}
export function parsePublisherManifest(payload: unknown, requestedDoi: string): FullTextLink[] {
  const doi = exactDoi(requestedDoi)
  const manifest = object(payload)
  if (!doi || manifest.schemaVersion !== 1 || manifest.publisher !== 'PSG' || !Array.isArray(manifest.records)) return []
  const matches = manifest.records.map(object).filter(r => exactDoi(r.doi) === doi)
  // Never silently choose between duplicate or contradictory deposits.
  if (matches.length !== 1) return []
  const record = matches[0]
  const landing = officialArticle(record.landingUrl)
  if (!landing || !/\/article\/view\/[1-9]\d*\/?$/.test(landing.pathname)) return []
  const license = typeof record.license === 'string' ? normalizeFullTextLicense(record.license) : null
  if (!license || !/^(?:cc-by(?:-nc|-nd|-sa|-nc-sa|-nc-nd)?-\d\.\d|cc0-1\.0)$/.test(license)) return []
  if (!validPublisherReviewDate(record.verifiedAt)) return []
  const article = landing.pathname.replace(/^\/index\.php/, '').replace(/\/$/, '')
  const pdfs = Array.isArray(record.pdfUrls) ? record.pdfUrls.map(officialArticle).filter((url): url is URL => !!url).filter(url => {
    const path = url.pathname.replace(/^\/index\.php/, '').replace(/\/$/, '')
    const prefix = article.replace('/article/view/', '/article/download/') + '/'
    return path.startsWith(prefix) && /^[1-9]\d*(?:\/[1-9]\d*)?$/.test(path.slice(prefix.length))
  }) : []
  return resolveFullText({ registry: 'PSG Publisher Manifest', locations: [
    { is_oa: true, landing_page_url: landing.href, license, version: 'publishedVersion' },
    ...pdfs.map(url => ({ is_oa: true, pdf_url: url.href, license, version: 'publishedVersion' })),
  ] })
}

/** Same-origin pilot manifest. No publisher credentials or cross-origin HTML scraping. */
export async function discoverPublisherManifest(requestedDoi: string): Promise<{
  provider: string; status: 'found' | 'no-match' | 'unavailable'; links: FullTextLink[]
}> {
  const provider = 'PSG Publisher Manifest'
  if (!exactDoi(requestedDoi)) return { provider, status: 'no-match', links: [] }
  try {
    const response = await fetch('/fulltext/psg-publisher.json', {
      credentials: 'omit', referrerPolicy: 'no-referrer', signal: AbortSignal.timeout(5000),
    })
    if (!response.ok) throw new Error('Manifest unavailable')
    const payload: unknown = await response.json()
    const manifest = object(payload)
    if (manifest.schemaVersion !== 1 || manifest.publisher !== 'PSG' || !Array.isArray(manifest.records)) throw new Error('Invalid manifest')
    const links = parsePublisherManifest(payload, requestedDoi)
    return { provider, status: links.length ? 'found' : 'no-match', links }
  } catch {
    return { provider, status: 'unavailable', links: [] }
  }
}
