import { test } from 'node:test'
import assert from 'node:assert/strict'
import { normalizeLookupDoi, parseUnpaywall, parseEuropePmc, mergeFullTextLinks, discoverFullText } from './providers.ts'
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
  assert.deepEqual(a.map(r => r.status), ['found', 'unavailable'])
  assert.equal(fetchMock.mock.callCount(), 2)
  await discoverFullText('10.1234/mock')
  assert.equal(fetchMock.mock.callCount(), 2)
})
