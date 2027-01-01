import { test } from 'node:test'
import assert from 'node:assert/strict'
import { BENCHMARK as B, DIMENSIONS, groupsOf } from './benchmark.ts'
import { LOCALES } from '../i18n/config.ts'

type Words = Record<string, unknown> & Record<'populationRows' | 'use' | 'steps' | 'reasons' | 'dimensions' | 'groups', Record<string, string>> & { experimental: string; limitRows: string[][] }
const words = async (l: string) => (await import(`../i18n/pages/${l}/BenchmarkView.ts`)).text as Words
const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0)

test('the populations nest and the parts add up to them', () => {
  const p = B.populations
  assert.ok(p.registry >= p.active && p.active >= p.evaluation_eligible && p.evaluation_eligible >= p.benchmark && p.benchmark >= p.ranking_eligible)
  assert.equal(p.benchmark_standard + p.benchmark_provisional, p.benchmark)
  assert.equal(sum(B.categories.map(c => c.benchmark)), p.benchmark)
  assert.equal(p.registry - sum(B.exclusions.map(x => x.left_here)), p.benchmark)
  for (const d of DIMENSIONS) assert.equal(sum(B.composition[d].map(g => g.benchmark)), p.benchmark, d)
})

test('every value of the snapshot has its words in every language', async () => {
  const placeholders = (w: object) => [...JSON.stringify(w).matchAll(/\{\w+\}/g)].map(m => m[0]).sort()
  const en = await words('en')
  for (const l of LOCALES) {
    const w = await words(l)
    for (const c of B.categories) assert.ok(w.use[c.use], `${l}: ${c.use}`)
    for (const x of B.exclusions) assert.ok(w.reasons[x.id] && w.steps[x.step], `${l}: ${x.id}`)
    for (const d of DIMENSIONS) {
      assert.ok(w.dimensions[d], `${l}: ${d}`)
      if (d !== 'country' && d !== 'language') for (const g of groupsOf(d).rows) assert.ok(w.groups[g.id], `${l}: ${g.id}`)
    }
    assert.deepEqual(Object.keys(w.groups).sort(), Object.keys(en.groups).sort(), l)
    assert.deepEqual(placeholders(w), placeholders(en), l)
    assert.equal(w.limitRows.length, en.limitRows.length, l)
  }
})
