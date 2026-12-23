import { test } from 'node:test'
import assert from 'node:assert/strict'
import { resolveFullText, safeFullTextUrl, normalizeFullTextLicense, normalizeFullTextVersion, combineFullTextLink, linkNames } from './resolver.ts'
import { licenseLabel } from './licence.ts'

test('uses best open-access PDF and landing page with version and licence', () => {
  const links = resolveFullText({
    best_oa_location: {
      is_oa: true, pdf_url: 'https://example.org/paper.pdf',
      landing_page_url: 'https://example.org/paper', license: 'cc-by', version: 'acceptedVersion',
      source: { display_name: 'Repository' },
    },
    open_access: { is_oa: true, oa_url: 'https://example.org/paper.pdf' },
  })
  assert.equal(links.length, 2)
  assert.deepEqual(links[0], { url: 'https://example.org/paper.pdf', format: 'pdf', source: 'Repository', license: 'cc-by', version: 'acceptedVersion' })
})

test('never promotes an unconfirmed primary PDF or closed access URL', () => {
  assert.deepEqual(resolveFullText({
    primary_location: { pdf_url: 'https://example.org/paywall.pdf' },
    open_access: { is_oa: false, oa_url: 'https://example.org/paywall.pdf' },
  }), [])
})

test('keeps registry provenance for reported OA and handles missing metadata', () => {
  assert.equal(resolveFullText({ registry: 'Zenodo', open_access: { is_oa: true, oa_url: 'https://zenodo.org/records/1' } })[0].source, 'Zenodo')
  assert.deepEqual(resolveFullText({}), [])
})

test('rejects unsafe URL schemes, credentials and whitespace', () => {
  for (const value of ['javascript:alert(1)', 'data:text/html,x', 'http://example.org', 'https://u:p@example.org', '//example.org', 'https://example.org/a b']) assert.equal(safeFullTextUrl(value), null)
  assert.equal(safeFullTextUrl('https://example.org/a.pdf'), 'https://example.org/a.pdf')
})

test('normalises known licence and version aliases without inventing a version', () => {
  assert.equal(normalizeFullTextLicense('https://creativecommons.org/licenses/by/4.0/deed.en'), 'cc-by-4.0')
  assert.equal(normalizeFullTextLicense('CC BY'), 'cc-by')
  assert.equal(normalizeFullTextLicense('https://creativecommons.org/publicdomain/zero/1.0/'), 'cc0-1.0')
  assert.equal(normalizeFullTextLicense('https://example.org/custom'), 'https://example.org/custom')
  assert.equal(normalizeFullTextVersion('Version of Record'), 'publishedVersion')
  assert.equal(normalizeFullTextVersion('AAM'), 'acceptedVersion')
  assert.equal(normalizeFullTextVersion('unknown'), null)
})

test('more precise matching CC metadata is preserved; incompatible versions remain disputed', () => {
  const a = { url: 'https://example.org/paper', source: 'A', format: 'landing' as const, version: 'VoR', license: 'CC BY' }
  const b = { ...a, source: 'B', version: 'publishedVersion', license: 'https://creativecommons.org/licenses/by/4.0/' }
  const merged = combineFullTextLink(a, b)
  assert.equal(merged.license, 'cc-by-4.0')
  assert.equal(merged.version, 'publishedVersion')
  assert.equal(merged.conflicts, undefined)
  const disputed = combineFullTextLink(merged, { ...b, license: 'cc-by-3.0' })
  assert.equal(disputed.license, null)
  assert.deepEqual(disputed.conflicts, ['license'])
})

test('reject local destinations, IP literals and nonstandard HTTPS ports', () => {
  for (const url of ['https://localhost/a', 'https://127.0.0.1/a', 'https://2130706433/a', 'https://[::1]/a', 'https://192.168.0.1/a', 'https://host.local/a', 'https://host.internal/a', 'https://example.org:8443/a']) assert.equal(safeFullTextUrl(url), null)
  assert.equal(safeFullTextUrl('https://journals.panorama-sg.com/article/view/1'), 'https://journals.panorama-sg.com/article/view/1')
})

test('PSG canonical article paths deduplicate legacy index.php routes', () => {
  const legacy = 'https://journals.panorama-sg.com/index.php/HealthNexus/article/view/308'
  const canonical = 'https://journals.panorama-sg.com/HealthNexus/article/view/308'
  assert.equal(safeFullTextUrl(legacy), canonical)
  assert.equal(safeFullTextUrl(legacy + '?lang=en'), legacy + '?lang=en')
  assert.equal(safeFullTextUrl('https://other.example/index.php/HealthNexus/article/view/308'), 'https://other.example/index.php/HealthNexus/article/view/308')
  assert.equal(resolveFullText({ locations: [{ is_oa: true, landing_page_url: legacy }, { is_oa: true, landing_page_url: canonical }] }).length, 1)
})

test('separates where the text is from who reported it', () => {
  const link = { url: 'https://example.org/a', format: 'pdf' as const, source: 'Vestnik', license: null, version: null }
  assert.deepEqual(linkNames({ ...link, sources: ['Vestnik', 'Unpaywall'] }), { places: ['Vestnik'], reporters: ['Unpaywall'] })
  assert.deepEqual(linkNames({ ...link, source: 'Unpaywall' }), { places: ['Unpaywall'], reporters: [] })
})

test('writes Creative Commons licences in their usual form', () => {
  assert.equal(licenseLabel('cc-by'), 'CC BY')
  assert.equal(licenseLabel('cc-by-nc-nd-4.0'), 'CC BY-NC-ND 4.0')
  assert.equal(licenseLabel('cc0-1.0'), 'CC0 1.0')
  assert.equal(licenseLabel('cc-by-nc-nd'), 'CC BY-NC-ND')
  assert.equal(licenseLabel('cc-by-sa'), 'CC BY-SA')
  assert.equal(licenseLabel('CC-BY-NC-4.0'), 'CC BY-NC 4.0')
  assert.equal(licenseLabel('cc0'), 'CC0')
  assert.equal(licenseLabel('CC BY-NC-SA'), 'CC BY-NC-SA')
  assert.equal(licenseLabel('https://creativecommons.org/licenses/by-nc-nd/4.0/legalcode.en'), 'CC BY-NC-ND 4.0')
  assert.equal(licenseLabel('http://creativecommons.org/licenses/by/3.0/igo/'), 'CC BY 3.0 IGO')
  assert.equal(licenseLabel('https://creativecommons.org/publicdomain/zero/1.0/'), 'CC0 1.0')
})

test('names licences that are not Creative Commons codes', () => {
  assert.equal(licenseLabel('publisher-specific-oa'), 'Publisher-specific open licence')
  assert.equal(licenseLabel('other-oa'), 'Other open licence')
  assert.equal(licenseLabel('implied-oa', 'zh-Hans'), '默认开放获取（未注明许可）')
  assert.equal(licenseLabel('Open Access', 'zh-Hans'), '开放获取')
  assert.equal(licenseLabel('http://www.elsevier.com/open-access/userlicense/1.0/'), 'Licence terms (elsevier.com)')
  assert.equal(licenseLabel('Some publisher wording'), 'Some publisher wording')
})
