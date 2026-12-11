// Opt-in live diagnostics. No arbitrary full-text URLs are requested.
import { discoverFullText, discoverBiomedicalFullText, normalizeLookupDoi, parseHal } from '../src/lib/fulltext/providers.ts'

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
  // Select a positive HAL fixture from its public file index, then query it by DOI
  // using the same production query and parser. Do not fetch any deposited files.
  fixture = 'HAL positive sample'
  try {
    const endpoint = 'https://api.hal.science/search/?'
    const fields = 'doiId_s,openAccess_bool,submitType_s,halId_s,fileMain_s'
    const sample = await fetch(endpoint + new URLSearchParams({
      q: '*:*', fq: 'submitType_s:file AND openAccess_bool:true AND doiId_s:[* TO *]',
      fl: fields, rows: '5', wt: 'json', sort: 'docid asc',
    }), { signal: AbortSignal.timeout(12000) })
    if (!sample.ok) throw new Error('HAL sample HTTP ' + sample.status)
    const data = await sample.json()
    const candidates = data.response?.docs ?? []
    const doi = candidates.map(d => normalizeLookupDoi(typeof d.doiId_s === 'string' ? d.doiId_s : null)).find(Boolean)
    if (!doi) throw new Error('HAL sample has no valid DOI')
    const response = await fetch(endpoint + new URLSearchParams({
      q: 'doiId_s:"' + doi.replace(/["\\]/g, c => '\\' + c) + '"',
      fq: 'submitType_s:file', fl: fields, wt: 'json', rows: '20',
    }), { signal: AbortSignal.timeout(12000) })
    if (!response.ok) throw new Error('HAL DOI HTTP ' + response.status)
    const links = parseHal(await response.json(), doi)
    results.push({ fixture, doi, sources: [{ provider: 'HAL', status: links.length ? 'found' : 'no-match', links: links.length }] })
  } catch (error) {
    results.push({ fixture, sources: [{ provider: 'HAL', status: 'unavailable', links: 0 }], error: String(error) })
  }
} finally { globalThis.fetch = originalFetch }
// Fixed public destinations only. Never follow arbitrary provider-supplied redirects.
// A PDF header proves a response begins with PDF bytes, not that the entire file is intact.
const destinationChecks = []
for (const [label, url, pdf] of [
  ['PLOS printable PDF', 'https://journals.plos.org/plosone/article/file?id=10.1371/journal.pone.0000001&type=printable', true],
  ['DOAJ canonical PMC landing page', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1762328/', false],
  ['PSG canonical article landing page', 'https://journals.panorama-sg.com/HealthNexus/article/view/308', false],
]) {
  const row = { label, status: null, contentType: null, result: 'unavailable' }
  destinationChecks.push(row)
  try {
    const response = await originalFetch(url, { method: pdf ? 'GET' : 'HEAD', headers: pdf ? { Range: 'bytes=0-4' } : {}, redirect: 'manual', credentials: 'omit', signal: AbortSignal.timeout(12000) })
    row.status = response.status
    row.contentType = response.headers.get('content-type')
    if (response.status >= 300 && response.status < 400) {
      row.result = 'redirect-not-followed'
      const location = response.headers.get('location')
      if (location) {
        const target = new URL(location, url)
        row.redirectOrigin = target.origin
        row.redirectPath = target.pathname
      }
    }
    else if (!response.ok) row.result = 'http-error'
    else if (!pdf) row.result = 'landing-reachable'
    else if (response.body) {
      const reader = response.body.getReader()
      const prefix = []
      try {
        while (prefix.length < 5) {
          const { value, done } = await reader.read()
          if (done) break
          prefix.push(...value.subarray(0, 5 - prefix.length))
        }
        row.result = String.fromCharCode(...prefix) === '%PDF-' ? 'pdf-signature-confirmed' : 'pdf-signature-not-confirmed'
      } finally { await reader.cancel().catch(() => {}) }
    }
    if (response.body && !response.body.locked) await response.body.cancel().catch(() => {})
  } catch (error) { row.error = error instanceof Error ? error.name : 'fetch error' }
}
console.log(JSON.stringify({ origin, diagnostics, results, destinationChecks, disclaimer: 'Node HTTP and CORS headers; fixed destination checks are advisory and do not establish complete PDF integrity or general link availability.' }, null, 2))
if (failed) process.exitCode = 1
