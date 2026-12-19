import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parsePsgPublisher, biomedicalLookupId, discoverBiomedicalFullText, retryAfterMs, arxivNativeLink, normalizeLookupDoi, parseUnpaywall, parseEuropePmc, parseHal, parseOpenAire, parseDoaj, mergeFullTextLinks, discoverFullText } from './providers.ts'
import { resolveFullText } from './resolver.ts'

const doi = '10.1234/test'
test('normalizes DOI without accepting arbitrary URLs', () => {
  assert.equal(normalizeLookupDoi('https://doi.org/10.1234/TEST'), doi)
  assert.equal(normalizeLookupDoi('https://example.org/test'), null)
  assert.equal(normalizeLookupDoi('10.1234/a b'), null)
})

test('Unpaywall only returns matching open records and safe links', () => {
  const payload = { doi, is_oa: true, best_oa_location: { url_for_pdf: 'https://example.org/paper.pdf', license: 'cc-by', version: 'publishedVersion' }, oa_locations: [{ url: 'javascript:alert(1)' }] }
  const links = parseUnpaywall(payload, doi)
  assert.equal(links.length, 1)
  assert.equal(links[0].format, 'pdf')
  assert.equal(links[0].license, 'cc-by')
  assert.deepEqual(parseUnpaywall({ ...payload, is_oa: false }, doi), [])
  assert.deepEqual(parseUnpaywall(payload, '10.1234/other'), [])
})

test('Europe PMC ignores restricted or unrelated records', () => {
  const result = { doi, isOpenAccess: 'Y', pmcid: 'PMC123', fullTextUrlList: { fullTextUrl: [
    { availabilityCode: 'OA', documentStyle: 'pdf', url: 'https://example.org/paper.pdf' },
    { availabilityCode: 'S', documentStyle: 'pdf', url: 'https://example.org/restricted.pdf' },
  ] } }
  const links = parseEuropePmc({ resultList: { result: [result, { ...result, doi: '10.1234/other' }] } }, doi)
  assert.equal(links.length, 2)
  assert.equal(links[0].source, 'PubMed Central')
  assert.equal(links[1].format, 'pdf')
  assert.deepEqual(parseEuropePmc({ resultList: { result: [{ ...result, isOpenAccess: 'N' }] } }, doi), [])
})

test('all OpenAlex locations and other providers are merged without losing PDF metadata', () => {
  const url = 'https://example.org/article.pdf'
  const first = resolveFullText({ open_access: { is_oa: true, oa_url: url } })
  const second = resolveFullText({ locations: [{ is_oa: true, pdf_url: url, license: 'cc-by' }, { is_oa: false, pdf_url: 'https://example.org/closed.pdf' }] })
  assert.deepEqual(mergeFullTextLinks(first, second), [{ url, format: 'pdf', source: 'OpenAlex', license: 'cc-by', version: null }])
})

test('no network lookup for invalid or missing DOI', async () => {
  assert.deepEqual(await discoverFullText(null), [])
  assert.deepEqual(await discoverFullText('not a DOI'), [])
})

test('parallel discovery handles failure separately and coalesces requests', async t => {
  const fetchMock = t.mock.method(globalThis, 'fetch', async (url: string) => {
    if (url.includes('unpaywall.org')) return new Response(JSON.stringify({ doi: '10.1234/mock', is_oa: true, best_oa_location: { url: 'https://example.org/mock' } }), { status: 200 })
    return new Response(null, { status: 503 })
  })
  const [a, b] = await Promise.all([discoverFullText('10.1234/mock'), discoverFullText('10.1234/mock')])
  assert.deepEqual(a, b)
  const urls = fetchMock.mock.calls.map(call => new URL(String(call.arguments[0])))
  assert.equal(decodeURIComponent(urls.find(u => u.hostname === 'doaj.org')?.pathname ?? ''), '/api/v4/search/articles/bibjson.identifier.id:"10.1234/mock"')
  assert.equal(urls.find(u => u.hostname === 'api.hal.science')?.searchParams.get('q'), 'doiId_s:"10.1234/mock"')
  assert.equal(urls.find(u => u.hostname === 'api.openaire.eu')?.searchParams.get('pid'), '10.1234/mock')
  assert.deepEqual(a.map(r => r.status), ['unavailable', 'unavailable', 'unavailable', 'found', 'unavailable'])
  assert.equal(fetchMock.mock.callCount(), 5)
  await discoverFullText('10.1234/mock')
  assert.equal(fetchMock.mock.callCount(), 5)
  await discoverFullText('10.1234/mock', true)
  assert.equal(fetchMock.mock.callCount(), 9)
})

test('HAL accepts only exact DOI matches with an explicit open deposited file', () => {
  const record = { doiId_s: doi, openAccess_bool: true, submitType_s: 'file', halId_s: 'hal-01234567', fileMain_s: 'https://hal.science/hal-01234567/document' }
  const links = parseHal({ response: { docs: [record, { ...record, openAccess_bool: false }, { ...record, doiId_s: '10.1234/other' }, { ...record, halId_s: '../other' }, { ...record, fileMain_s: null }, { ...record, submitType_s: 'notice' }] } }, doi)
  assert.deepEqual(links, [{ url: 'https://hal.science/hal-01234567', format: 'landing', source: 'HAL', license: null, version: null }])
})

test('OpenAIRE requires matching DOI and per-instance open access, not product-level claims', () => {
  const open = { accessRight: { code: 'c_abf2' }, urls: ['https://example.org/open'], license: 'cc-by' }
  const closed = { accessRight: { code: 'c_16ec' }, urls: ['https://example.org/closed'] }
  const product = { pids: [{ scheme: 'doi', value: doi }], instances: [open, closed, { urls: ['https://example.org/unknown'] }] }
  assert.deepEqual(parseOpenAire({ results: [product, { ...product, pids: [{ scheme: 'doi', value: '10.1234/other' }] }] }, doi), [
    { url: 'https://example.org/open', format: 'landing', source: 'OpenAIRE', license: 'cc-by', version: null },
  ])
})

test('ranks published version before accepted, submitted and unknown', () => {
  const link = (id: string, version: string | null, format: 'pdf' | 'landing') => ({ url: 'https://example.org/' + id, source: 'test', license: null, version, format })
  const links = mergeFullTextLinks([link('unknown', null, 'pdf'), link('accepted', 'acceptedVersion', 'pdf'), link('published', 'publishedVersion', 'landing'), link('submitted', 'submittedVersion', 'pdf')])
  assert.deepEqual(links.map(l => l.version), ['publishedVersion', 'acceptedVersion', 'submittedVersion', null])
})

test('DOAJ returns only declared fulltext URLs for the exact DOI', () => {
  const record = { bibjson: { identifier: [{ type: 'doi', id: doi }], link: [{ type: 'fulltext', url: 'https://example.org/article' }, { type: 'abstract', url: 'https://example.org/abstract' }] } }
  assert.deepEqual(parseDoaj({ results: [record, { bibjson: { ...record.bibjson, identifier: [{ type: 'doi', id: '10.1234/other' }] } }] }, doi), [
    { url: 'https://example.org/article', format: 'landing', source: 'DOAJ', license: null, version: null },
  ])
})

test('conflicting licence and version claims remain unresolved even after additional reports', () => {
  const first = { url: 'https://example.org/conflict', format: 'landing' as const, source: 'A', license: 'cc-by', version: 'publishedVersion' }
  const second = { ...first, source: 'B', license: 'cc-by-nc', version: 'acceptedVersion' }
  const third = { ...first, source: 'C' }
  const [link] = mergeFullTextLinks([first], [second], [third])
  assert.deepEqual(link.sources, ['A', 'B', 'C'])
  assert.deepEqual(link.conflicts, ['license', 'version'])
  assert.equal(link.license, null)
  assert.equal(link.version, null)
})

test('arXiv canonical link is derived only from native identifiers', () => {
  assert.equal(arxivNativeLink('https://doi.org/10.48550/arXiv.2201.01234')[0]?.url, 'https://arxiv.org/abs/2201.01234')
  assert.equal(arxivNativeLink('10.48550/arxiv/hep-th/9901001').length, 0)
  assert.equal(arxivNativeLink('10.48550/arxiv.hep-th/9901001')[0]?.url, 'https://arxiv.org/abs/hep-th/9901001')
  assert.deepEqual(arxivNativeLink('10.1234/journal'), [])
  assert.deepEqual(arxivNativeLink('10.48550/arxiv.abc/../1234567'), [])
})

test('Retry-After handles seconds, HTTP dates and absent headers', () => {
  const now = Date.parse('2026-12-12T00:00:00Z')
  assert.equal(retryAfterMs('120', now), 120000)
  assert.equal(retryAfterMs('Sat, 12 Dec 2026 00:02:00 GMT', now), 120000)
  assert.equal(retryAfterMs(null, now), 60000)
})

test('rate-limited providers are not called again for another DOI or a manual retry', async t => {
  const mock = t.mock.method(globalThis, 'fetch', async (url: string) => {
    return url.includes('unpaywall.org')
      ? new Response(null, { status: 429, headers: { 'Retry-After': '120' } })
      : new Response(null, { status: 404 })
  })
  await discoverFullText('10.1234/ratelimit')
  await discoverFullText('10.1234/ratelimit', true)
  await discoverFullText('10.1234/ratelimit-other')
  assert.equal(mock.mock.calls.filter(call => String(call.arguments[0]).includes('unpaywall.org')).length, 1)
})

test('biomedical fallback accepts only canonical PMID and PMCID identifiers', () => {
  assert.equal(biomedicalLookupId({ pmcid: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC123/' }), 'pmcid:PMC123')
  assert.equal(biomedicalLookupId({ pmid: 'https://pubmed.ncbi.nlm.nih.gov/123/' }), 'pmid:123')
  assert.equal(biomedicalLookupId({ pmcid: 'https://evil.example/PMC123', pmid: '12 OR 34' }), null)
  assert.equal(biomedicalLookupId({ pmid: '123', pmcid: 'PMC456' }), 'pmcid:PMC456')
})

test('Europe PMC checks exact biomedical identity without DOI and does not equate PubMed and other sources', () => {
  const base = { id: '123', source: 'MED', pmcid: 'PMC456', isOpenAccess: 'Y' }
  const payload = { resultList: { result: [base, { ...base, source: 'AGR', pmcid: 'PMC789' }, { ...base, id: '999', pmcid: 'PMC999' }, { ...base, pmcid: 'PMC000', isOpenAccess: 'N' }] } }
  assert.deepEqual(parseEuropePmc(payload, 'pmid:123').map(l => l.url), ['https://pmc.ncbi.nlm.nih.gov/articles/PMC456/'])
  assert.equal(parseEuropePmc(payload, 'pmcid:PMC999').length, 1)
  assert.deepEqual(parseEuropePmc(payload, 'pmcid:PMC000'), [])
})

test('DOI-less biomedical lookup calls only Europe PMC and validates before fetching', async t => {
  const mock = t.mock.method(globalThis, 'fetch', async (_url: string) => new Response(JSON.stringify({ resultList: { result: [{ id: '9876', source: 'MED', pmcid: 'PMC54321', isOpenAccess: 'Y' }] } }), { status: 200 }))
  assert.deepEqual(await discoverBiomedicalFullText('pmid:123 OR 456'), [])
  const result = await discoverBiomedicalFullText('pmid:9876')
  assert.equal(result[0]?.status, 'found')
  assert.equal(mock.mock.callCount(), 1)
  const url = new URL(String(mock.mock.calls[0].arguments[0]))
  assert.equal(url.hostname, 'www.ebi.ac.uk')
  assert.equal(url.searchParams.get('query'), 'EXT_ID:9876 AND SRC:MED')
})

test('PSG publisher lookup uses exact DOI, official article location and effective VoR licence', () => {
  const doi = '10.63802/hn.v2.2026.308'
  const url = 'https://journals.panorama-sg.com/healthnexus/article/view/308'
  const now = 100000
  const license = { 'content-version': 'vor', start: { timestamp: 1000 }, URL: 'https://creativecommons.org/licenses/by/4.0/' }
  const work = { DOI: doi.toUpperCase(), type: 'journal-article', resource: { primary: { URL: url } }, license: [license] }
  assert.deepEqual(parsePsgPublisher({ message: work }, doi, now), [
    { url, format: 'landing', source: 'PSG Journals (Crossref)', license: 'cc-by-4.0', version: 'publishedVersion' },
  ])
  for (const message of [
    { ...work, DOI: '10.63802/other' },
    { ...work, resource: { primary: { URL: 'https://journals.panorama-sg.com.evil.example/article/view/308' } } },
    { ...work, license: [{ ...license, 'content-version': 'tdm' }] },
    { ...work, license: [{ ...license, start: { timestamp: now + 1 } }] },
    { ...work, license: [] },
    { ...work, license: [license, { ...license, URL: 'https://creativecommons.org/licenses/by-nc/4.0/' }] },
  ]) assert.deepEqual(parsePsgPublisher({ message }, doi, now), [])
})

test('PSG provider is queried only for the designated DOI prefix', async t => {
  const mock = t.mock.method(globalThis, 'fetch', async (_url: string) => new Response(null, { status: 404 }))
  await discoverFullText('10.1234/non-psg-test')
  assert.equal(mock.mock.calls.filter(call => String(call.arguments[0]).includes('api.crossref.org')).length, 0)
  await discoverFullText('10.63802/psg-scope-test')
  const calls = mock.mock.calls.filter(call => String(call.arguments[0]).includes('api.crossref.org'))
  assert.equal(calls.length, 1)
  assert.equal(new URL(String(calls[0].arguments[0])).pathname, '/works/10.63802/psg-scope-test')
})

test('successful HTTP responses with unknown provider schemas are not reported as empty searches', async t => {
  t.mock.method(globalThis, 'fetch', async (_url: string) => new Response(JSON.stringify({ unexpected: true }), { status: 200 }))
  const results = await discoverFullText('10.1234/schema-drift')
  assert.equal(results.length, 5)
  assert.ok(results.every(r => r.status === 'unavailable'))
})

test('search endpoint 404 means unavailable, unlike direct record lookup 404', async t => {
  t.mock.method(globalThis, 'fetch', async (_url: string) => new Response(null, { status: 404 }))
  const results = await discoverFullText('10.63802/endpoint-not-found')
  assert.equal(results.find(r => r.provider === 'PSG Journals (Crossref)')?.status, 'no-match')
  for (const provider of ['HAL', 'OpenAIRE', 'DOAJ', 'Europe PMC']) assert.equal(results.find(r => r.provider === provider)?.status, 'unavailable')
})

test('completed providers publish results before a slower provider finishes', async t => {
  let release!: (response: Response) => void
  const slow = new Promise<Response>(resolve => { release = resolve })
  t.mock.method(globalThis, 'fetch', async (url: string) => {
    if (url.includes('ebi.ac.uk')) return slow
    if (url.includes('doaj.org')) return new Response(JSON.stringify({ results: [] }), { status: 200 })
    return new Response(null, { status: 404 })
  })
  const seen: string[] = []
  let signal!: () => void
  const first = new Promise<void>(resolve => { signal = resolve })
  const lookup = discoverFullText('10.1234/progressive-discovery', false, result => {
    seen.push(result.provider)
    if (result.provider === 'DOAJ') signal()
  })
  await first
  assert.ok(seen.includes('DOAJ'))
  assert.ok(!seen.includes('Europe PMC'))
  release(new Response(JSON.stringify({ hitCount: 0 }), { status: 200 }))
  const final = await lookup
  assert.equal(final.length, 5)
  assert.ok(seen.includes('Europe PMC'))
  assert.equal(new Set(seen).size, 5)
})

test('PSG actual Crossref deposit with unspecified licence does not assert publication version', () => {
  const doi = '10.63802/hn.v2.2026.308'
  const url = 'https://journals.panorama-sg.com/index.php/HealthNexus/article/view/308'
  const license = { URL: 'https://creativecommons.org/licenses/by/4.0', 'content-version': 'unspecified', start: { timestamp: 1776556800000 } }
  const work = { DOI: doi, type: 'journal-article', resource: { primary: { URL: url } }, license: [license] }
  assert.deepEqual(parsePsgPublisher({ message: work }, doi, 1800000000000), [
    { url: 'https://journals.panorama-sg.com/HealthNexus/article/view/308', format: 'landing', source: 'PSG Journals (Crossref)', license: 'cc-by-4.0', version: null },
  ])
  assert.deepEqual(parsePsgPublisher({ message: { ...work, license: [license, { ...license, URL: 'https://example.org/restricted' }] } }, doi, 1800000000000), [])
})

test('DOAJ legacy Europe PMC link resolves only a known exact article identifier', () => {
  const doi = '10.1371/journal.pone.0000001'
  const payload = { results: [{ bibjson: { identifier: [{ type: 'doi', id: doi }], link: [
    { type: 'fulltext', url: 'http://europepmc.org/articles/PMC1762328?pdf=render' },
    { type: 'fulltext', url: 'http://europepmc.org.evil.example/articles/PMC1762328' },
    { type: 'fulltext', url: 'http://europepmc.org/articles/PMC1762328?redirect=http://evil.example' },
    { type: 'fulltext', url: 'http://example.org/article' },
    { type: 'fulltext', url: 'https://europepmc.org/articles/PMC1762328?pdf=render' },
  ] } }] }
  assert.deepEqual(parseDoaj(payload, doi).map(l => l.url), ['https://pmc.ncbi.nlm.nih.gov/articles/PMC1762328/'])
})

test('OA route comes from source classification, conflicts are not claimed', () => {
  const payload = { doi, is_oa: true, oa_status: 'bronze', best_oa_location: { url: 'https://example.org/paper' }, oa_locations: [] }
  assert.equal(parseUnpaywall(payload, doi)[0].oaStatus, 'bronze')
  assert.equal(parseUnpaywall({ ...payload, oa_status: 'closed' }, doi)[0].oaStatus, undefined)
  const merged = mergeFullTextLinks(
    resolveFullText({ open_access: { is_oa: true, oa_url: 'https://example.org/paper', oa_status: 'gold' } }),
    parseUnpaywall(payload, doi),
  )
  assert.equal(merged[0].oaStatus, undefined)
  assert.ok(merged[0].conflicts?.includes('oaStatus'))
})
