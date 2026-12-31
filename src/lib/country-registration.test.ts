// node --test src/lib/  (npm test)
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { countryNameToIso } from '../../scripts/lib/country-codes.mjs'
import { isoCountry } from './country-codes.ts'

test('a stored country name gives the current ISO code, the same one the site reads', () => {
  const cases: [string, string][] = [
    ['Malaysia', 'MY'], ['China, Hong Kong SAR', 'HK'], ['Russia', 'RU'], ['United Kingdom', 'GB'], ['France', 'FR'],
    ['Czech Republic', 'CZ'], ['Côte d’Ivoire', 'CI'], ['Congo - Kinshasa', 'CD'], ['Turkey', 'TR'], ['Serbia', 'RS'],
  ]
  for (const [name, code] of cases) {
    assert.equal(countryNameToIso(name), code, name)
    assert.equal(isoCountry(name), code, name)
  }
  assert.equal(countryNameToIso('Not a country'), null)
  assert.equal(countryNameToIso(null), null)
})
