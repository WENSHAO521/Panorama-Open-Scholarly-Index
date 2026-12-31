import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parsePublisherCandidates, publisherCandidatesUrl } from './publisher-identifiers.ts'

const resp = {
  results: [
    {
      id: 'https://openalex.org/P4310320990', display_name: 'Elsevier',
      alternate_titles: ['Elsevier BV', 'Elsevier Science'],
      ids: { openalex: 'https://openalex.org/P4310320990', ror: 'https://ror.org/02scfj030', wikidata: 'https://www.wikidata.org/entity/Q746413' },
      homepage_url: 'https://www.elsevier.com', country_codes: ['nl'], works_count: 100,
    },
    {
      id: 'https://openalex.org/P1', display_name: 'Elsevier-like Press', alternate_titles: [],
      ids: { ror: 'https://evil.example/02scfj030' }, homepage_url: 'javascript:alert(1)', works_count: 999,
    },
    { id: 'https://example.org/P2', display_name: 'Not OpenAlex' },
    { display_name: 'No id' },
  ],
}

test('candidates carry ids, match basis and only registry links', () => {
  const out = parsePublisherCandidates(resp, 'Elsevier B.V.')
  assert.equal(out.length, 2)
  // exact normalised-name match (legal form removed) ranks before a larger similar name
  assert.equal(out[0].openalexId, 'P4310320990')
  assert.equal(out[0].match, 'exact-name')
  assert.equal(out[0].ror, 'https://ror.org/02scfj030')
  assert.equal(out[0].wikidata, 'https://www.wikidata.org/entity/Q746413')
  assert.deepEqual(out[0].countryCodes, ['NL'])
  assert.equal(out[1].match, 'similar-name')
  assert.equal(out[1].ror, null) // non-ROR host dropped
  assert.equal(out[1].homepage, null) // non-http(s) dropped
})

test('alternate-name match is labelled, empty/garbage responses stay empty', () => {
  const out = parsePublisherCandidates(resp, 'Elsevier Science')
  assert.equal(out.find(c => c.openalexId === 'P4310320990')?.match, 'alternate-name')
  assert.deepEqual(parsePublisherCandidates(null, 'X'), [])
  assert.deepEqual(parsePublisherCandidates({ results: 'no' }, 'X'), [])
})

test('non-Latin names are preserved, not collapsed to a shared fallback', () => {
  const zh = {
    results: [
      { id: 'https://openalex.org/P10', display_name: '北京大学医学出版社', alternate_titles: [] },
      { id: 'https://openalex.org/P11', display_name: '北京大学出版社', alternate_titles: [] },
    ],
  }
  const out = parsePublisherCandidates(zh, '北京大学出版社')
  assert.equal(out[0].openalexId, 'P11')
  assert.equal(out[0].match, 'exact-name')
  assert.equal(out[1].match, 'similar-name')
})

test('search url targets the OpenAlex publishers registry only', () => {
  const u = new URL(publisherCandidatesUrl('A & B'))
  assert.equal(u.origin, 'https://api.openalex.org')
  assert.equal(u.pathname, '/publishers')
  assert.equal(u.searchParams.get('search'), 'A & B')
})

test('only fields OpenAlex publishers have are requested', () => {
  // OpenAlex answers 400 to an unknown field, which leaves the whole section empty (sources_count was one, 2026-12).
  const known = ['id', 'display_name', 'alternate_titles', 'ids', 'homepage_url', 'country_codes', 'works_count']
  assert.deepEqual(new URL(publisherCandidatesUrl('x')).searchParams.get('select')!.split(','), known)
})
