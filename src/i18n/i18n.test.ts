// node --test src/i18n/  (npm test)
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { LOCALES, DEFAULT_LOCALE, URL_PREFIX, localePath, stripLocale } from './config.ts'
import { getMessages } from './index.ts'
import { PRIMARY_STRUCTURE, UTILITY_STRUCTURE, FOOTER_STRUCTURE, primaryNav, utilityNav, footerNav } from '../lib/site-nav.ts'
import { DOCS_STRUCTURE, docsNav } from '../lib/docs-nav.ts'
import { PSC_ZH_HANS } from './psc-zh-Hans.ts'

test('English is the default and has no path prefix, so its addresses do not change', () => {
  assert.equal(DEFAULT_LOCALE, 'en')
  assert.equal(URL_PREFIX.en, '')
  assert.equal(localePath('en', '/journals/'), '/journals/')
  assert.equal(localePath('en', '/'), '/')
})

test('localePath leaves external, protocol-relative and relative addresses alone', () => {
  for (const href of ['https://example.org/x', '//example.org/x', 'mailto:a@b.c', '#top', 'journals/']) {
    for (const l of LOCALES) assert.equal(localePath(l, href), href)
  }
})

test('stripLocale returns paths without a language prefix unchanged', () => {
  for (const p of ['/', '/journals/', '/journal/abc/', '/zh-not-a-prefix/']) assert.equal(stripLocale(p), p)
})

test('every language has a message file for the whole structure, and nothing is left over', () => {
  for (const l of LOCALES) {
    const m = getMessages(l)
    const primary = m.nav.primary as Record<string, { label: string; intro: string; columns: Record<string, { title: string; links: Record<string, { label: string; description: string }> }> }>
    assert.deepEqual(Object.keys(primary), PRIMARY_STRUCTURE.map(g => g.id))
    for (const g of PRIMARY_STRUCTURE) {
      const { label, intro, columns } = primary[g.id]
      assert.ok(label && intro, `${l}: primary ${g.id}`)
      assert.deepEqual(Object.keys(columns), g.columns.map(c => c.id), `${l}: primary ${g.id} columns`)
      for (const c of g.columns) {
        assert.ok(columns[c.id].title, `${l}: primary ${g.id}.${c.id}`)
        assert.deepEqual(Object.keys(columns[c.id].links), c.links.map(x => x.id), `${l}: primary ${g.id}.${c.id} links`)
        for (const x of c.links) assert.ok(columns[c.id].links[x.id].label && columns[c.id].links[x.id].description, `${l}: primary ${g.id}.${x.id}`)
      }
    }
    const utility = m.nav.utility as Record<string, string>
    assert.deepEqual(Object.keys(utility), UTILITY_STRUCTURE.map(x => x.id))
    const footer = m.nav.footer as Record<string, { title: string; links: Record<string, string> }>
    assert.deepEqual(Object.keys(footer), FOOTER_STRUCTURE.map(c => c.id))
    for (const c of FOOTER_STRUCTURE) {
      assert.ok(footer[c.id].title)
      assert.deepEqual(Object.keys(footer[c.id].links), c.links.map(x => x.id), `${l}: footer ${c.id}`)
    }
    const docs = m.docs as Record<string, { title: string; blurb: string; links: Record<string, string> }>
    assert.deepEqual(Object.keys(docs), DOCS_STRUCTURE.map(s => s.id))
    for (const s of DOCS_STRUCTURE) {
      assert.ok(docs[s.id].title && docs[s.id].blurb)
      assert.deepEqual(Object.keys(docs[s.id].links), s.links.map(x => x.id), `${l}: docs ${s.id} links`)
    }
  }
})

test('the resolved navigation keeps the addresses of the structure, all internal and with a trailing slash', () => {
  for (const l of LOCALES) {
    const m = getMessages(l)
    const hrefs = [
      ...primaryNav(m.nav).flatMap(g => [...g.columns.flatMap(c => c.links.map(x => x.href)), ...g.match]),
      ...utilityNav(m.nav).map(x => x.href),
      ...footerNav(m.nav).flatMap(c => c.links.map(x => x.href)),
      ...docsNav(m.docs).flatMap(s => s.links.map(x => x.href)),
    ]
    assert.ok(hrefs.length > 50)
    for (const h of hrefs) assert.match(h, /^\/([a-z0-9-]+\/)*$/, h)
  }
})

test('every message is a non-empty string', () => {
  const walk = (v: unknown, path: string) => {
    if (typeof v === 'string') assert.ok(v.trim(), path)
    else for (const [k, x] of Object.entries(v as object)) walk(x, `${path}.${k}`)
  }
  for (const l of LOCALES) walk(getMessages(l), l)
})

test('every language has the same message keys as English, in the same order', () => {
  const keys = (v: unknown, path = ''): string[] =>
    typeof v === 'string' ? [path] : Object.entries(v as object).flatMap(([k, x]) => keys(x, `${path}.${k}`))
  for (const l of LOCALES) assert.deepEqual(keys(getMessages(l)), keys(getMessages(DEFAULT_LOCALE)), l)
})

test('placeholders in a translation are the ones in the English message', () => {
  const holes = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map(m => m[1]).sort()
  const walk = (en: unknown, other: unknown, path: string, l: string) => {
    if (typeof en === 'string') assert.deepEqual(holes(other as string), holes(en), `${l}${path}`)
    else for (const [k, x] of Object.entries(en as object)) walk(x, (other as Record<string, unknown>)[k], `${path}.${k}`, l)
  }
  for (const l of LOCALES) walk(getMessages(DEFAULT_LOCALE), getMessages(l), '', l)
})

test('every PSC domain and category has a Simplified Chinese name', async () => {
  const { readFileSync } = await import('node:fs')
  const psc = JSON.parse(readFileSync(new URL('../lib/psc-v1.0.snapshot.json', import.meta.url), 'utf8')) as { categories: { code: string }[] }
  for (const c of psc.categories) assert.ok(PSC_ZH_HANS[c.code], c.code)
})
