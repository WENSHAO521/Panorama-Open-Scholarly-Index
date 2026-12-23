import { test } from 'node:test'
import assert from 'node:assert/strict'
import { compareRows, parseCompareKeys } from './journal-compare.ts'
import type { JournalProfile } from './journal-profile.ts'

test('compare keys parse, de-duplicate and cap', () => {
  assert.deepEqual(parseCompareKeys('1234-5678, 1234-5678,8765-4321'), ['1234-5678', '8765-4321'])
  assert.equal(parseCompareKeys('a,b,c,d,e').length, 4)
  assert.deepEqual(parseCompareKeys(null), [])
})

test('missing values stay missing, never zero; metric year travels', () => {
  const full = { k: '1111-1111', pid: 'POSI-J-1', t: 'A', is: ['1111-1111'], ev: { y: 2026, pqf: 82.4, q: 'Q1', z: 1, zs: 'official', r: 3, rt: 40, st: 'official' } } as JournalProfile
  const bare = { k: '2222-2222', pid: 'POSI-J-2', t: 'B', is: ['2222-2222'] } as JournalProfile
  const rows = Object.fromEntries(compareRows([full, bare]).map(r => [r.id, r.values]))
  assert.deepEqual(rows.pqf, ['82.4', null])
  assert.deepEqual(rows.quartile, ['C-Q1', null])
  assert.deepEqual(rows.rank, ['3 / 40', null])
  assert.deepEqual(rows.metricYear, ['2026', null])
  assert.deepEqual(rows.citations, [null, null])
})

test('recorded negatives differ from missing; AJR carries status and date', () => {
  const neg = { k: '3333-3333', pid: 'POSI-J-3', t: 'C', is: ['3333-3333'], oa: false, dj: false, ev: { ajr: ['B', 'AJR-E', 61, 'provisional', '2026-02-01'] } } as JournalProfile
  const bare = { k: '2222-2222', pid: 'POSI-J-2', t: 'B', is: ['2222-2222'] } as JournalProfile
  const rows = Object.fromEntries(compareRows([neg, bare]).map(r => [r.id, r.values]))
  assert.deepEqual(rows.oa, ['Not OA', null])
  assert.deepEqual(rows.doaj, ['Not listed', null])
  assert.deepEqual(rows.ajr, ['B (provisional, 2026-02-01)', null])
})

test('values follow the wording of the page: words, names and thousands', () => {
  const j = { k: '3333-3333', pid: 'POSI-J-3', t: 'C', is: ['3333-3333'], oa: false, dj: true, cc: 'SG', s: 'P1.01', w: 12345, ev: { st: 'official' } } as JournalProfile
  const wording = { locale: 'es', values: { 'Not OA': 'No es de acceso abierto', Listed: 'Incluida', official: 'oficial' }, country: () => 'Singapur', subject: () => null } as const
  const rows = Object.fromEntries(compareRows([j], wording).map(r => [r.id, r.values[0]]))
  assert.deepEqual([rows.oa, rows.doaj, rows.rankingStatus, rows.country, rows.subject, rows.works], ['No es de acceso abierto', 'Incluida', 'oficial', 'Singapur', 'P1.01', '12\u202f345'])
})
