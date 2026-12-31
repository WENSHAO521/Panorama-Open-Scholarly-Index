// node --test src/lib/  (npm test)
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { LOCALES } from '../i18n/config.ts'

const require = createRequire(import.meta.url)
const registry = require('./source-registry.json') as { sources: { id: string; status: string; redistribute: string; terms_url: string | null }[] }
const editions = require('./data-editions.json') as { versions: Record<string, string> }

type Words = Record<string, unknown> & { status: Record<string, string>; redistribute: Record<string, string>; versionRows: Record<string, string>; limitationRows: string[][]; revisionRows: string[][] }
const words = async (l: string) => (await import(`../i18n/pages/${l}/TransparencyView.ts`)).text as Words

test('every value in the source registry and every recorded version has its words in every language', async () => {
  assert.ok(registry.sources.length > 0)
  for (const l of LOCALES) {
    const w = await words(l)
    for (const s of registry.sources) {
      assert.ok(w.status[s.status], `${l}: status ${s.status}`)
      assert.ok(w.redistribute[s.redistribute], `${l}: redistribute ${s.redistribute}`)
    }
    for (const k of Object.keys(editions.versions)) assert.ok(w.versionRows[k], `${l}: version ${k}`)
  }
})

test('every language lists the same revisions and limitations as English', async () => {
  const en = await words('en')
  for (const l of LOCALES) {
    const w = await words(l)
    assert.deepEqual(w.revisionRows.map(r => r[0]), en.revisionRows.map(r => r[0]), l)
    assert.equal(w.limitationRows.length, en.limitationRows.length, l)
    assert.equal(w.limitationRows.filter(r => r[1].includes('{n}')).length, 1, l)
  }
})

test('terms links are https', () => {
  for (const s of registry.sources) if (s.terms_url) assert.match(s.terms_url, /^https:\/\//, s.id)
})

test('the formal scoring scripts stay in posi-engine', () => {
  for (const f of ['rate-core-pqf', 'rate-early-stage', 'classify-psc']) {
    assert.throws(() => readFileSync(new URL(`../../scripts/${f}.mjs`, import.meta.url)), f)
  }
})
