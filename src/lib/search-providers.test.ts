import { test } from 'node:test'
import assert from 'node:assert/strict'
import { europePmcProvider, europePmcUrl, semanticScholarProvider, semanticScholarUrl, EXTRA_PROVIDERS } from './search-providers.ts'
import type { WorkQuery } from './openalex.ts'

const qy: WorkQuery = { q: 'open access', page: 2, perPage: 5, sort: 'newest', from: '2020-01-01', to: '2024-12-31', oa: true }

test('Europe PMC URL carries query, date range, OA filter and sort', () => {
  const u = new URL(europePmcUrl(qy))
  assert.equal(u.hostname, 'www.ebi.ac.uk')
  assert.match(u.searchParams.get('query')!, /open access AND FIRST_PDATE:\[2020-01-01 TO 2024-12-31\] AND OPEN_ACCESS:Y/)
  assert.equal(u.searchParams.get('sort'), 'FIRST_PDATE_D desc')
  assert.equal(u.searchParams.get('page'), '2')
})

test('Europe PMC records map to Works with per-source citations and provenance', async () => {
  const getJson = async () => ({
    hitCount: 42,
    resultList: { result: [{
      id: '123', source: 'MED', pmid: '123', pmcid: 'PMC9', doi: '10.1000/XYZ',
      title: 'A study.', authorList: { author: [{ fullName: 'Doe J', firstName: 'Jane', lastName: 'Doe' }] },
      journalInfo: { journal: { title: 'J Test', issn: '1234-5678' }, volume: '3', issue: '1' },
      pubYear: '2023', firstPublicationDate: '2023-05-01', pageInfo: '10-20',
      abstractText: 'Hello world', isOpenAccess: 'Y', citedByCount: 7,
      pubTypeList: { pubType: ['Journal Article'] },
    }] },
  })
  const page = await europePmcProvider.search(qy, getJson as never)
  assert.equal(page.count, 42)
  const w = page.results[0]
  assert.equal(w.registry, 'Europe PMC')
  assert.equal(w.doi, 'https://doi.org/10.1000/xyz')
  assert.equal(w.title, 'A study')
  assert.equal(w.cited_by_count, 7)
  assert.equal(w.open_access.is_oa, true)
  assert.equal(w.ids?.pmcid, 'PMC9')
  assert.equal(w.biblio.first_page, '10')
})

test('Semantic Scholar URL carries year range and OA filter, no key', () => {
  const u = new URL(semanticScholarUrl(qy))
  assert.equal(u.hostname, 'api.semanticscholar.org')
  assert.equal(u.searchParams.get('year'), '2020-2024')
  assert.ok(u.searchParams.has('openAccessPdf'))
  assert.equal(u.searchParams.get('offset'), '5')
})

test('Semantic Scholar records map to Works; missing DOI keeps a source id', async () => {
  const getJson = async () => ({
    total: 3,
    data: [
      { paperId: 'abc', externalIds: { DOI: '10.2000/ABC', PubMed: '55' }, title: 'Paper', year: 2022,
        authors: [{ authorId: '1', name: 'Ann Lee' }], citationCount: 11, referenceCount: 30,
        isOpenAccess: true, openAccessPdf: { url: 'https://x/pdf' }, publicationTypes: ['JournalArticle'],
        journal: { name: 'J S2', volume: '2', pages: '1-9' }, url: 'https://www.semanticscholar.org/paper/abc' },
      { paperId: 'def', title: 'No DOI paper', year: 2021, authors: [], citationCount: 0 },
    ],
  })
  const page = await semanticScholarProvider.search(qy, getJson as never)
  assert.equal(page.count, 3)
  assert.equal(page.results[0].registry, 'Semantic Scholar')
  assert.equal(page.results[0].cited_by_count, 11)
  assert.equal(page.results[1].doi, null)
  assert.equal(page.results[1].id, 'semanticscholar:def')
})

test('a failing provider rejects so the caller can degrade that source only', async () => {
  const getJson = async () => { throw new Error('429') }
  await assert.rejects(() => semanticScholarProvider.search(qy, getJson as never))
  assert.deepEqual(EXTRA_PROVIDERS.map(p => p.name), ['Europe PMC', 'Semantic Scholar'])
})
