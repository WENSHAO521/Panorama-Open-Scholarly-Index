import { test } from 'node:test'
import assert from 'node:assert/strict'
import { institutionSearchUrl, parseInstitutionSearch, rorUriOf } from './institutions.ts'

const record = {
  id: 'https://ror.org/042nb2s44',
  names: [
    { value: 'Massachusetts Institute of Technology', types: ['ror_display', 'label'], lang: 'en' },
    { value: 'MIT', types: ['acronym'], lang: null },
  ],
  types: ['education'], status: 'active', established: 1861,
  domains: ['mit.edu'],
  links: [{ type: 'website', value: 'https://www.mit.edu' }, { type: 'wikipedia', value: 'https://en.wikipedia.org/wiki/MIT' }],
  locations: [{ geonames_details: { name: 'Cambridge', country_name: 'United States', country_code: 'US' } }],
  external_ids: [{ type: 'wikidata', preferred: 'Q49108', all: ['Q49108'] }],
  relationships: [{ type: 'parent', label: 'Example Parent', id: 'https://ror.org/000000000' }],
}

test('ROR record parses with display name, place, ids and relationships', () => {
  const { total, items } = parseInstitutionSearch({ number_of_results: 34, items: [record, { id: 'https://evil.example/x', names: [{ value: 'Bad' }] }] })
  assert.equal(total, 34)
  assert.equal(items.length, 1)
  const it = items[0]
  assert.equal(it.name, 'Massachusetts Institute of Technology')
  assert.deepEqual(it.otherNames, [{ value: 'MIT', kind: 'acronym', lang: null }])
  assert.equal(it.city, 'Cambridge')
  assert.equal(it.countryCode, 'US')
  assert.equal(it.website, 'https://www.mit.edu/')
  assert.deepEqual(it.externalIds, [{ type: 'wikidata', value: 'Q49108' }])
  assert.equal(it.relationships[0].ror, 'https://ror.org/000000000')
})

test('missing fields stay missing; garbage stays empty', () => {
  const { items } = parseInstitutionSearch({ items: [{ id: 'https://ror.org/042nb2s44', names: [{ value: 'X' }] }] })
  assert.equal(items[0].established, null)
  assert.equal(items[0].website, null)
  assert.deepEqual(parseInstitutionSearch(null), { total: 0, items: [] })
})

test('search url quotes the name and stays on api.ror.org; ROR ids normalise', () => {
  const u = new URL(institutionSearchUrl('University of "X"', 2))
  assert.equal(u.origin, 'https://api.ror.org')
  assert.equal(u.searchParams.get('query'), '"University of  X"')
  assert.equal(u.searchParams.get('page'), '2')
  assert.equal(rorUriOf('042nb2s44'), 'https://ror.org/042nb2s44')
  assert.equal(rorUriOf('https://ror.org/042NB2S44'), 'https://ror.org/042nb2s44')
  assert.equal(rorUriOf('MIT'), null)
})
