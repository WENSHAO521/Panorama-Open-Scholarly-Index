// Opt-in live diagnostics. No arbitrary full-text URLs are requested.
import { discoverFullText, discoverBiomedicalFullText } from '../src/lib/fulltext/providers.ts'

const origin = 'https://posi.panorama-sg.com'
const originalFetch = globalThis.fetch
const diagnostics = []
let fixture = ''
globalThis.fetch = async (input, options = {}) => {
  const url = new URL(String(input))
  const headers = new Headers(options.headers)
  headers.set('Origin', origin)
  const started = Date.now()
  const row = { fixture, host: url.hostname, status: null, cors: null, elapsedMs: null }
  diagnostics.push(row)
  try {
    const response = await originalFetch(input, { ...options, headers })
    row.status = response.status
    const allowed = response.headers.get('access-control-allow-origin')
    row.cors = allowed === '*' || allowed === origin ? 'allowed' : 'not-confirmed'
    // Inspect only non-sensitive metadata shape and publisher-deposited access evidence.
    if (response.ok && (url.hostname === 'api.crossref.org' || url.hostname === 'doaj.org')) {
      try {
        const body = await response.clone().json()
        if (url.hostname === 'api.crossref.org') {
          const work = body.message ?? {}
          row.publisherEvidence = { type: work.type, primaryUrl: work.resource?.primary?.URL ?? null, licenses: (work.license ?? []).map(l => ({ url: l.URL, version: l['content-version'], start: l.start?.timestamp })) }
        } else {
          row.resultCount = body.total ?? body.results?.length ?? null
          row.firstRecordFields = Object.keys(body.results?.[0]?.bibjson ?? {})
          row.identifiers = (body.results?.[0]?.bibjson?.identifier ?? []).map(i => ({ type: i.type, id: i.id }))
          row.linkMetadata = (body.results?.[0]?.bibjson?.link ?? []).map(l => ({ type: l.type, url: l.url }))
        }
      } catch { row.metadataInspection = 'unavailable' }
    }
    return response
  } catch (error) {
    row.error = error instanceof Error ? error.name : 'fetch error'
    throw error
  } finally { row.elapsedMs = Date.now() - started }
}

const cases = [
  { label: 'PLOS OA article', doi: '10.1371/journal.pone.0000001', expected: true },
  { label: 'PSG article', doi: '10.63802/hn.v2.2026.308', expected: true },
  { label: 'PubMed identifier', biomedical: 'pmid:18431481', expected: true },
]
let failed = false
const results = []
try {
  for (const item of cases) {
    fixture = item.label
    const sources = item.doi ? await discoverFullText(item.doi) : await discoverBiomedicalFullText(item.biomedical)
    const found = sources.some(source => source.status === 'found')
    if (item.expected && !found) failed = true
    if (item.label === 'PLOS OA article' && !sources.some(s => s.provider === 'DOAJ' && s.status === 'found')) failed = true
    if (item.label === 'PSG article' && !sources.some(s => s.provider === 'PSG Journals (Crossref)' && s.status === 'found')) failed = true
    results.push({ fixture, sources: sources.map(({ provider, status, links }) => ({ provider, status, links: links.length })) })
  }
} finally { globalThis.fetch = originalFetch }
console.log(JSON.stringify({ origin, diagnostics, results, disclaimer: 'Node HTTP and CORS-header diagnostics only; not browser enforcement or PDF availability verification.' }, null, 2))
if (failed) process.exitCode = 1
