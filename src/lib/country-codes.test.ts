// node --test src/lib/  (npm test)
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { countryDisplayName, isoCountry } from './country-codes.ts'
import { ISO2, MARC2, MARC3 } from '../../scripts/lib/country-codes.mjs'

test('map shape names resolve to current ISO codes, not retired ones', () => {
  // Retired codes share these English names (UK, FX, SU, YU, ZR, VD, YD, RH, HV, DY, TP, NH).
  const cases: [string, string][] = [
    ['United Kingdom', 'GB'], ['France', 'FR'], ['Russia', 'RU'], ['Serbia', 'RS'], ['Dem. Rep. Congo', 'CD'],
    ['Vietnam', 'VN'], ['Yemen', 'YE'], ['Zimbabwe', 'ZW'], ['Burkina Faso', 'BF'], ['Benin', 'BJ'],
    ['Timor-Leste', 'TL'], ['Vanuatu', 'VU'], ['Germany', 'DE'], ['United States of America', 'US'],
  ]
  for (const [name, code] of cases) assert.equal(isoCountry(name), code, name)
})

test('ISO codes pass through', () => {
  for (const c of ['US', 'GB', 'ID', 'DE', 'CN', 'CH', 'NL', 'BR', 'SG', 'HK']) assert.equal(isoCountry(c), c)
  assert.equal(isoCountry(' gb '), 'GB')
})

test('a current ISO code is never read as the MARC code it collides with', () => {
  // MARC reads these as Croatia, Switzerland, Moldova, the Netherlands and Indonesia.
  for (const c of ['CI', 'SZ', 'MV', 'NE', 'IO']) assert.equal(isoCountry(c), c)
  assert.equal(countryDisplayName('CI'), 'Ivory Coast')
  assert.equal(countryDisplayName('MV'), 'Maldives')
})

test('MARC codes read as the country they name', () => {
  const cases: [string, string][] = [
    ['II', 'IN'], ['UN', 'UA'], ['BU', 'BG'], ['JA', 'JP'], ['SW', 'SE'], ['XR', 'CZ'], ['SU', 'RU'],
    ['ENK', 'GB'], ['STK', 'GB'], ['XXK', 'GB'], ['CAU', 'US'], ['NYU', 'US'], ['DEU', 'US'], ['XXU', 'US'],
    ['ONC', 'CA'], ['QUC', 'CA'], ['VRA', 'AU'], ['QEA', 'AU'],
  ]
  for (const [raw, code] of cases) assert.equal(isoCountry(raw), code, raw)
})

test('abbreviations and names', () => {
  assert.equal(isoCountry('UK'), 'GB')
  assert.equal(isoCountry('USA'), 'US')
  assert.equal(isoCountry('UAE'), 'AE')
  assert.equal(isoCountry('Indonesia'), 'ID')
  assert.equal(isoCountry('Czech Republic'), 'CZ')
  assert.equal(isoCountry('China, Hong Kong SAR'), 'HK')
  assert.equal(isoCountry(''), null)
  assert.equal(isoCountry(null), null)
  assert.equal(isoCountry('Atlantis'), null)
})

test('display names', () => {
  assert.equal(countryDisplayName('ID'), 'Indonesia')
  assert.equal(countryDisplayName('ENK'), 'United Kingdom')
  assert.equal(countryDisplayName('United Kingdom'), 'United Kingdom')
  assert.equal(countryDisplayName('Atlantis'), 'Atlantis')
  assert.equal(countryDisplayName(null), null)
})

test('agrees with the corpus decisions in scripts/lib/country-codes.mjs', () => {
  // The scripts store names, the site ISO codes; each decided code must land
  // on the same country. VRA (MARC: Victoria, Australia) is left unplaced
  // there for want of evidence; the site follows the MARC code list. A MARC
  // code that is also a current ISO code is left out: the site reads it as ISO.
  const tables = { MARC2, ISO2, MARC3 } as Record<string, Record<string, string | null>>
  for (const [table, entries] of Object.entries(tables)) {
    for (const [code, name] of Object.entries(entries)) {
      if (code === 'VRA' || (table === 'MARC2' && isoCountry(code) === code)) continue
      assert.equal(isoCountry(code), name ? isoCountry(name) : null, `${table} ${code} (${name})`)
    }
  }
})
