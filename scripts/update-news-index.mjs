#!/usr/bin/env node
/**
 * update-news-index.mjs (npm run news-index)
 *
 * Checks every News item in content/announcements/ and writes src/i18n/news-languages.json: for each language other
 * than English, the slugs of the items translated into it. The language switcher and the links in client components
 * need that list, and reading it from this file keeps the text of the news out of the browser bundle.
 */
import { writeFileSync } from 'node:fs'
import { INDEX_FILE, newsIndex, readNews } from './lib/news.mjs'

const { items, problems } = readNews()
if (problems.length) {
  console.error(problems.join('\n'))
  process.exit(1)
}
writeFileSync(INDEX_FILE, JSON.stringify(newsIndex(items), null, 2) + '\n')
console.log(`news-index: ${items.length} item(s) checked`)
