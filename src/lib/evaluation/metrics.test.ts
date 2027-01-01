import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { itemWindow, metricReliability, metricStatements, pcsFromEdition } from './metrics.ts'
import { mismatches } from '../openapi-check.ts'

const require = createRequire(import.meta.url)
const pcsAll = require('../pcs.json')
const pciAll = require('../pci.json')
const evaluation = (citations: object, ranking: object = {}) => ({
  citations: { metricYear: 2026, pnci: 1.2, pnciModel: 'PNCI-1.0', eligibleItems: 40, coverage: 1, pcs: 2.5, ...citations },
  ranking: { snapshot: '2026-09-28', reason: null, ...ranking },
}) as unknown as Parameters<typeof metricStatements>[0]['ev']

test('the stated window is the one every PCS record carries', () => {
  for (const r of pcsAll) {
    if (r.pcs_window_start_year === null) continue
    assert.deepEqual(itemWindow(r.metric_year), { start: r.pcs_window_start_year, end: r.pcs_window_end_year }, r.journal_id)
  }
  assert.equal(itemWindow(null), null)
})

test('reliability changes at 5 and 20 items and under 90% coverage', () => {
  assert.deepEqual([4, 5, 19, 20].map(n => metricReliability(1, n, 1)), ['illustrative', 'limited', 'limited', 'adequate'])
  assert.equal(metricReliability(1, 40, 0.89), 'incomplete_coverage')
  assert.equal(metricReliability(1, 40, 0.9), 'adequate')
  assert.equal(metricReliability(null, 40, 1), null)
})

test('a missing value stays null with its reason, and a measured zero stays zero', () => {
  const [pnci] = metricStatements({ ev: evaluation({ pnci: null }, { reason: 'insufficient_sample' }), core: false })
  assert.equal(pnci.value, null)
  assert.equal(pnci.reason, 'insufficient_sample')
  const [zero] = metricStatements({ ev: evaluation({ pnci: 0 }, { reason: 'insufficient_sample' }), core: false })
  assert.equal(zero.value, 0)
  assert.equal(zero.reason, null)
  assert.deepEqual(metricStatements({ ev: evaluation({ metricYear: null }, { snapshot: null }), core: false }), [])
})

test('PCI is stated for Core Collection journals only', () => {
  const ids = (core: boolean) => metricStatements({ ev: evaluation({}), core, pci: pciAll[0] }).map(m => m.id)
  assert.deepEqual(ids(true), ['pnci', 'pcs', 'pci'])
  assert.deepEqual(ids(false), ['pnci', 'pcs'])
})

test('every statement fits the published schema', () => {
  const spec = require('../../../public/openapi.json')
  const pcs = new Map(pcsAll.map((r: { journal_id: string }) => [r.journal_id, r]))
  for (const pci of pciAll) {
    const all = metricStatements({ ev: evaluation({}), core: true, pci, pcs: pcs.get(pci.journal_id) as never })
    for (const m of all) assert.deepEqual(mismatches(spec, 'MetricStatement', m), [])
  }
  assert.notDeepEqual(mismatches(spec, 'MetricStatement', { id: 'pnci', value: '1' }), [])
})

test('a record page and a directory profile state the same PCS', () => {
  const r = { journal_id: 'X', metric_year: 2026, pcs: 2.5, pcs_methodology_version: 'PCS-1.0', eligible_citable_items: 40, citation_coverage: 1 }
  const ev = evaluation({ pcs: r.pcs })
  const record = metricStatements({ ev, core: false, pcs: pcsFromEdition(r, '2026-09-28') })
  const profile = metricStatements({ ev, core: false, pcsEdition: { version: 'PCS-1.0', date: '2026-09-28' } })
  assert.deepEqual(record, profile)
  assert.equal(pcsFromEdition({ ...r, pcs: null }, null).pcs, null)
  assert.equal(pcsFromEdition({ ...r, pcs: 0 }, null).pcs, 0)
})
