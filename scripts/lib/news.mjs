// Reads and checks the News items (content/announcements/*.json). Shared by update-news-index.mjs and the tests.
import { readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { LOCALES, DEFAULT_LOCALE } from '../../src/i18n/config.ts'

const DIR = new URL('../../content/announcements/', import.meta.url)
export const INDEX_FILE = fileURLToPath(new URL('../../src/i18n/news-languages.json', import.meta.url))

const isText = s => typeof s === 'string' && s.trim() !== ''
const isDate = s => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s)) && new Date(s).toISOString().startsWith(s)

/** What is wrong with one item, as a list of messages; empty when it is sound. */
export function checkItem(file, item) {
  const out = []
  const bad = m => out.push(`${file}: ${m}`)
  if (!/^[a-z0-9]+(-[a-z0-9]+)*\.json$/.test(file)) bad('the file name must be lower-case letters, digits and hyphens')
  if (!isDate(item.date)) bad('"date" must be a date, YYYY-MM-DD')
  if (item.order !== undefined && !Number.isInteger(item.order)) bad('"order" must be a whole number')
  if (!item[DEFAULT_LOCALE]) bad(`"${DEFAULT_LOCALE}" is missing`)
  for (const [key, text] of Object.entries(item)) {
    if (key === 'date' || key === 'order') continue
    if (!LOCALES.includes(key)) { bad(`"${key}" is not a language in src/i18n/config.ts`); continue }
    if (!isText(text?.title)) bad(`${key}: "title" is missing`)
    if (!isText(text?.summary)) bad(`${key}: "summary" is missing`)
    if (!Array.isArray(text?.body) || !text.body.length || !text.body.every(isText)) bad(`${key}: "body" must be a list of paragraphs`)
  }
  return out
}

export function readNews() {
  const items = [], problems = []
  for (const file of readdirSync(DIR).filter(f => f.endsWith('.json')).sort()) {
    try {
      const item = JSON.parse(readFileSync(new URL(file, DIR), 'utf8'))
      problems.push(...checkItem(file, item))
      items.push({ slug: file.slice(0, -'.json'.length), ...item })
    } catch (e) {
      problems.push(`${file}: ${e.message}`)
    }
  }
  return { items, problems }
}

export function newsIndex(items) {
  return Object.fromEntries(LOCALES.filter(l => l !== DEFAULT_LOCALE).map(l => [l, items.filter(i => i[l]).map(i => i.slug)]))
}
