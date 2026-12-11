import test from 'node:test'
import assert from 'node:assert/strict'
import { parsePublisherManifest } from './publisher-manifest.ts'

const record = {
  doi: '10.63802/hn.v2.2026.308',
  landingUrl: 'https://journals.panorama-sg.com/HealthNexus/article/view/308',
  pdfUrls: ['https://journals.panorama-sg.com/HealthNexus/article/download/308/196'],
  license: 'https://creativecommons.org/licenses/by/4.0/',
  verifiedAt: '2026-12-12',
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
    'https://journals.panorama-sg.com/other/article/download/308/196',
    'https://evil.example/HealthNexus/article/download/308/196',
    record.pdfUrls[0] + '?redirect=example.org',
    record.pdfUrls[0],
  ] }]), record.doi)
  assert.equal(links.length, 2)
  assert.equal(links.find(l => l.format === 'pdf')?.url, record.pdfUrls[0])
})
