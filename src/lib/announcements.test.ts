import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { ANNOUNCEMENTS, announcementText, announcementsIn } from './announcements.ts'
import { INDEX_FILE, checkItem, newsIndex, readNews } from '../../scripts/lib/news.mjs'

test('every News item is well formed', () => {
  const { items, problems } = readNews()
  assert.deepEqual(problems, [])
  assert.equal(items.length, ANNOUNCEMENTS.length)
})

test('the list of translated items is up to date (npm run news-index)', () => {
  assert.deepEqual(JSON.parse(readFileSync(INDEX_FILE, 'utf8')), newsIndex(readNews().items))
})

test('items are listed newest first, and "order" separates items of one date', () => {
  for (let i = 1; i < ANNOUNCEMENTS.length; i++) {
    const [a, b] = [ANNOUNCEMENTS[i - 1], ANNOUNCEMENTS[i]]
    assert.ok(a.date > b.date || (a.date === b.date && a.order > b.order), `${a.slug} and ${b.slug} need a different date or "order"`)
  }
})

test('an item without a translation falls back to English and says so', () => {
  const untranslated = ANNOUNCEMENTS.find(a => !a.text['zh-Hans'])!
  assert.equal(announcementText(untranslated, 'zh-Hans').lang, 'en')
  assert.equal(announcementText(announcementsIn('zh-Hans')[0], 'zh-Hans').lang, 'zh-Hans')
})

test('a malformed item is reported', () => {
  const text = { title: 'T', summary: 'S', body: ['P'] }
  assert.deepEqual(checkItem('a-b.json', { date: '2026-12-23', en: text }), [])
  assert.equal(checkItem('A b.json', { date: '2026-02-30', order: 1.5, xx: text }).length, 5)
  assert.equal(checkItem('a.json', { date: '2026-12-23', en: { title: '', summary: 'S', body: [] } }).length, 2)
})
