import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

// Round 8 UI/UX fixes, pinned at source level (no DOM test harness):
// duplicate header-search ids, non-toggling nav dropdown, unsynced theme
// toggles, an unlabelled icon button, and coarse-pointer target sizes.
const read = (p: string) => readFileSync(new URL(p, import.meta.url), 'utf8')
const header = read('../components/SiteHeader.tsx')
const theme = read('../components/ThemeToggle.tsx')
const cite = read('../components/views/CiteView.tsx')
const globals = read('../app/globals.css')

test('header search ids are unique per instance (desktop + mobile copies)', () => {
  assert.match(header, /useId\(\)/)
  assert.doesNotMatch(header, /id="header-search"/)
})

test('nav dropdown toggles closed on second click and declares popup', () => {
  assert.match(header, /aria-haspopup="true"/)
  assert.match(header, /hoverOpened\.current = false/)
  assert.match(header, /aria-controls="mobile-menu"/)
})

test('theme toggles stay in sync and support radio arrow keys', () => {
  assert.match(theme, /posi-theme/)
  assert.match(theme, /ArrowRight/)
  assert.match(theme, /tabIndex=\{on \? 0 : -1\}/)
})

test('remove-author icon button is labelled in both languages', () => {
  assert.match(read('../i18n/pages/en/CiteView.ts'), /removeAuthor: 'Remove author'/)
  assert.match(read('../i18n/pages/zh-Hans/CiteView.ts'), /removeAuthor: '删除作者'/)
  assert.match(cite, /aria-label=\{`\$\{w\.removeAuthor\}/)
})

test('coarse pointers get larger small-control targets', () => {
  assert.match(globals, /@media \(pointer: coarse\)/)
  assert.match(globals, /\.btn-sm \{ min-height: 40px; \}/)
})
