import test from 'node:test'
import assert from 'node:assert/strict'
import { parsePublisherManifest, discoverPublisherManifest, validPublisherReviewDate } from './publisher-manifest.ts'

const record = {
  doi: '10.63802/hn.v2.2026.308',
  landingUrl: 'https://journals.panorama-sg.com/HealthNexus/article/view/308',
  pdfUrls: ['https://journals.panorama-sg.com/HealthNexus/article/download/308/196/1521'],
  license: 'https://creativecommons.org/licenses/by/4.0/',
  verifiedAt: '2026-12-11',
}
const manifest = (records: unknown[]) => ({ schemaVersion: 1, publisher: 'PSG', records })

test('manifest accepts the exact DOI and publisher PDF belonging to the same article', () => {
  const links = parsePublisherManifest(manifest([record]), record.doi.toUpperCase())
  assert.equal(links.length, 2)
  assert.equal(links.find(l => l.format === 'pdf')?.url, record.pdfUrls[0])
  assert.ok(links.every(l => l.license === 'cc-by-4.0' && l.version === 'publishedVersion'))
})
test('manifest rejects untrusted hosts, absent rights, duplicate records and unrelated DOI', () => {
  assert.deepEqual(parsePublisherManifest(manifest([record, record]), record.doi), [])
  assert.deepEqual(parsePublisherManifest(manifest([record]), '10.63802/another'), [])
  for (const update of [{ landingUrl: 'https://evil.example/HealthNexus/article/view/308' }, { license: 'unknown' }, { verifiedAt: 'invalid' }]) {
    assert.deepEqual(parsePublisherManifest(manifest([{ ...record, ...update }]), record.doi), [])
  }
})
test('manifest rejects PDFs for another article, journal, host or query-bearing URL', () => {
  const links = parsePublisherManifest(manifest([{ ...record, pdfUrls: [
    'https://journals.panorama-sg.com/HealthNexus/article/download/309/196',
    'https://journals.panorama-sg.com/other/article/download/308/196/1521',
    'https://evil.example/HealthNexus/article/download/308/196/1521',
    record.pdfUrls[0] + '?redirect=example.org',
    record.pdfUrls[0],
  ] }]), record.doi)
  assert.equal(links.length, 2)
  assert.equal(links.find(l => l.format === 'pdf')?.url, record.pdfUrls[0])
})

test('pilot loader only queries same-origin manifest for PSG DOI', async t => {
  const mock = t.mock.method(globalThis, 'fetch', async (_url: string) => new Response(JSON.stringify(manifest([record])), { status: 200 }))
  assert.equal((await discoverPublisherManifest('10.1234/unrelated')).status, 'no-match')
  assert.equal(mock.mock.callCount(), 0)
  assert.equal((await discoverPublisherManifest(record.doi)).status, 'found')
  assert.equal(mock.mock.calls[0].arguments[0], '/fulltext/psg-publisher.json')
})
test('invalid manifest envelope is unavailable rather than a negative hit', async t => {
  t.mock.method(globalThis, 'fetch', async () => new Response(JSON.stringify({ records: [] }), { status: 200 }))
  assert.equal((await discoverPublisherManifest(record.doi)).status, 'unavailable')
})

test('review dates are UTC calendar days and reject impossible or future dates', () => {
  const now = Date.parse('2026-12-11T22:49:28Z')
  assert.equal(validPublisherReviewDate('2026-12-11', now), true)
  assert.equal(validPublisherReviewDate('2026-12-12', now), false)
  assert.equal(validPublisherReviewDate('2026-02-30', now), false)
  assert.equal(validPublisherReviewDate('2026-12-11T00:00:00Z', now), false)
})
