import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseCrossrefUpdates, discoverIntegrityNotices } from './integrity.ts'

const doi = '10.1234/test'
test('Crossref updated-by notices parse, dedupe and rank retractions first', () => {
  const payload = { message: { DOI: doi, 'updated-by': [
    { type: 'correction', DOI: '10.1234/corr', source: 'publisher', updated: { 'date-parts': [[2024, 1, 2]] } },
    { type: 'retraction', DOI: '10.1234/retr', source: 'retraction-watch', updated: { 'date-time': '2025-03-04T00:00:00Z' } },
    { type: 'retraction', DOI: '10.1234/retr', source: 'retraction-watch', updated: { 'date-time': '2025-03-04T00:00:00Z' } },
    { type: 'expression of concern', DOI: '10.1234/eoc', source: 'publisher' },
    { type: 'something-else', DOI: '10.1234/x' },
  ] } }
  const notices = parseCrossrefUpdates(payload, doi)
  assert.deepEqual(notices.map(n => n.type), ['retraction', 'expression_of_concern', 'correction'])
  assert.equal(notices[0].noticeDoi, '10.1234/retr')
  assert.equal(notices[0].date, '2025-03-04')
  assert.equal(notices[2].date, '2024-01-02')
  assert.deepEqual(parseCrossrefUpdates(payload, '10.1234/other'), [])
  assert.deepEqual(parseCrossrefUpdates({ message: { DOI: doi } }, doi), [])
})

test('unreachable Crossref is unknown, not clean; 404 is no record', async t => {
  t.mock.method(globalThis, 'fetch', async (url: string) =>
    url.includes('missing') ? new Response(null, { status: 404 }) : new Response(null, { status: 503 }))
  assert.equal(await discoverIntegrityNotices('10.1234/down'), null)
  assert.deepEqual(await discoverIntegrityNotices('10.1234/missing'), [])
  assert.equal(await discoverIntegrityNotices('not a doi'), null)
})
