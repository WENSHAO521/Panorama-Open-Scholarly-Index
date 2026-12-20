import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  dedupeItems, detectImportFormat, filterItems, itemToWork, mergeItems, normalizeTags,
  parseBackup, parseBibtex, parseCslJson, parseRis, resolveItemEdit, sameWork, serializeBackup, workToItem,
  type WorkspaceItem,
} from './workspace.ts'
import type { Work } from './openalex.ts'
import { cslIssued } from './cite-text.ts'

const NOW = '2026-12-18T00:00:00.000Z'

const work = (patch: Partial<Work> = {}): Work => ({
  id: 'https://openalex.org/W123', doi: 'https://doi.org/10.1000/ABC',
  title: 'A Study of Things', publication_date: '2024-05-01', publication_year: 2024,
  type: 'article', language: 'en',
  open_access: { is_oa: true, oa_status: 'gold', oa_url: 'https://example.org/paper' },
  cited_by_count: 7,
  authorships: [
    { author: { id: 'A1', display_name: 'Jane Doe', orcid: null, given: 'Jane', family: 'Doe' }, institutions: [] },
    { author: { id: 'A2', display_name: 'John Roe', orcid: null }, institutions: [] },
  ],
  primary_location: {
    source: { id: 'S1', display_name: 'Journal of Things', issn_l: '1234-5678', issn: ['1234-5678'], host_organization_name: 'Things Press', type: 'journal' },
    landing_page_url: 'https://example.org/paper', pdf_url: null, license: 'cc-by',
  },
  biblio: { volume: '3', issue: '2', first_page: '10', last_page: '20' },
  abstract_inverted_index: { Hello: [0], world: [1] },
  ...patch,
})

test('work snapshot keeps identifiers, authors, source and abstract', () => {
  const item = workToItem(work(), NOW)
  assert.equal(item.id, 'doi:10.1000/abc')
  assert.equal(item.doi, '10.1000/abc')
  assert.equal(item.openalexId, 'W123')
  assert.deepEqual(item.authors[0], { name: 'Jane Doe', given: 'Jane', family: 'Doe' })
  assert.equal(item.source, 'Journal of Things')
  assert.equal(item.abstract, 'Hello world')
  assert.equal(item.status, 'unread')
})

test('tags normalise: trim, collapse, de-duplicate case-insensitively', () => {
  assert.deepEqual(normalizeTags(' Methods, methods ,  Deep  Learning ；'), ['Methods', 'Deep Learning'])
  assert.deepEqual(normalizeTags(['a', 'A', ' b ']), ['a', 'b'])
})

test('same work by DOI, by OpenAlex ID, and by title+year without identifiers', () => {
  const a = workToItem(work(), NOW)
  assert.ok(sameWork(a, { ...a, doi: '10.1000/abc', openalexId: null }))
  assert.ok(sameWork(a, { ...a, doi: null }))
  assert.ok(!sameWork(a, { ...a, doi: '10.1000/other', openalexId: 'W999' }))
  const bare = { doi: null, openalexId: null, title: 'No IDs Here', year: 2020 }
  assert.ok(sameWork(bare, { ...bare, title: ' no  ids here ' }))
  assert.ok(!sameWork(bare, { ...bare, year: 2021 }))
})

test('merge keeps reader tags/status/note and fills missing metadata', () => {
  const saved = { ...workToItem(work({ abstract_inverted_index: null }), NOW), tags: ['methods'], status: 'read' as const, note: 'mine' }
  const incoming = { ...workToItem(work(), NOW), tags: ['Methods', 'review'], note: 'imported' }
  const merged = mergeItems(saved, incoming, NOW)
  assert.deepEqual(merged.tags, ['methods', 'review'])
  assert.equal(merged.status, 'read')
  assert.equal(merged.note, 'mine\nimported')
  assert.equal(merged.abstract, 'Hello world')
})

test('dedupe merges copies that share only an OpenAlex ID', () => {
  const withDoi = workToItem(work(), NOW)
  const withoutDoi = { ...workToItem(work({ doi: null }), NOW), tags: ['x'] }
  const out = dedupeItems([withoutDoi, withDoi], NOW)
  assert.equal(out.length, 1)
  assert.equal(out[0].doi, '10.1000/abc')
  assert.deepEqual(out[0].tags, ['x'])
})

test('filter by tag, status and free text', () => {
  const a = { ...workToItem(work(), NOW), tags: ['methods'], status: 'reading' as const }
  const b = workToItem(work({
    id: 'https://openalex.org/W9', doi: null, title: 'Other Paper',
    authorships: [{ author: { id: 'A9', display_name: 'Sam Poe', orcid: null }, institutions: [] }],
    primary_location: null,
  }), NOW)
  assert.deepEqual(filterItems([a, b], { tag: 'METHODS' }).map(i => i.title), ['A Study of Things'])
  assert.equal(filterItems([a, b], { status: 'unread' }).length, 1)
  assert.equal(filterItems([a, b], { text: 'jane things' }).length, 1)
  assert.equal(filterItems([a, b], { text: 'jane absent' }).length, 0)
})

test('backup round-trips items, searches and history', () => {
  const item = { ...workToItem(work(), NOW), tags: ['methods'], status: 'read' as const, note: 'keep' }
  const text = serializeBackup({
    items: [item],
    searches: [{ id: 'search:q=x', name: 'x', query: 'q=x', createdAt: NOW }],
    history: [{ id: 'history:q=x', query: 'q=x', label: 'x', at: NOW }],
  }, NOW)
  const back = parseBackup(text)
  assert.equal(back.items.length, 1)
  assert.equal(back.items[0].doi, '10.1000/abc')
  assert.deepEqual(back.items[0].tags, ['methods'])
  assert.equal(back.items[0].note, 'keep')
  assert.equal(back.searches[0].query, 'q=x')
  assert.equal(back.history[0].label, 'x')
})

test('illegal backups are rejected, never half-restored', () => {
  assert.throws(() => parseBackup('not json'), /invalid-backup/)
  assert.throws(() => parseBackup('{"app":"other","version":1,"items":[],"searches":[],"history":[]}'), /invalid-backup-app/)
  assert.throws(() => parseBackup('{"app":"posi-workspace","version":99,"items":[],"searches":[],"history":[]}'), /invalid-backup-version/)
  assert.throws(() => parseBackup('{"app":"posi-workspace","version":1,"items":{},"searches":[],"history":[]}'), /invalid-backup-shape/)
  assert.throws(() => parseBackup('{"app":"posi-workspace","version":1,"items":[{"title":""}],"searches":[],"history":[]}'), /invalid-backup-item/)
})

test('BibTeX import parses fields, authors, pages and keywords', () => {
  const items = parseBibtex(`@article{doe2024,
  title = {A {Study} of Things},
  author = {Doe, Jane and John Roe},
  journal = {Journal of Things},
  year = {2024}, volume = {3}, number = {2}, pages = {10--20},
  doi = {10.1000/abc}, keywords = {methods; review},
  abstract = {Hello world}
}`, NOW)
  assert.equal(items.length, 1)
  const [item] = items
  assert.equal(item.title, 'A Study of Things')
  assert.deepEqual(item.authors[0], { name: 'Jane Doe', given: 'Jane', family: 'Doe' })
  assert.equal(item.firstPage, '10')
  assert.equal(item.lastPage, '20')
  assert.deepEqual(item.tags, ['methods', 'review'])
  assert.equal(item.id, 'doi:10.1000/abc')
})

test('RIS import parses records, keywords and notes', () => {
  const items = parseRis([
    'TY  - JOUR', 'TI  - A Study of Things', 'AU  - Doe, Jane', 'PY  - 2024',
    'JO  - Journal of Things', 'VL  - 3', 'SP  - 10', 'EP  - 20',
    'DO  - 10.1000/abc', 'KW  - methods', 'N1  - my note', 'ER  - ',
  ].join('\n'), NOW)
  assert.equal(items.length, 1)
  assert.equal(items[0].type, 'article')
  assert.equal(items[0].authors[0].family, 'Doe')
  assert.deepEqual(items[0].tags, ['methods'])
  assert.equal(items[0].note, 'my note')
})

test('CSL-JSON import parses Zotero-style records', () => {
  const items = parseCslJson(JSON.stringify([{
    id: 'doe2024', type: 'article-journal', title: 'A Study of Things',
    author: [{ family: 'Doe', given: 'Jane' }, { literal: 'Things Consortium' }],
    'container-title': 'Journal of Things', issued: { 'date-parts': [[2024, 5, 1]] },
    volume: '3', issue: '2', page: '10-20', DOI: '10.1000/abc',
    URL: 'https://example.org/paper', keyword: 'methods, review', abstract: 'Hello world',
  }]), NOW)
  assert.equal(items.length, 1)
  assert.equal(items[0].year, 2024)
  assert.equal(items[0].authors[1].name, 'Things Consortium')
  assert.deepEqual(items[0].tags, ['methods', 'review'])
  assert.throws(() => parseCslJson('{oops'), /invalid-csl-json/)
})

test('import format detection by extension and by content', () => {
  assert.equal(detectImportFormat('library.bib', ''), 'bibtex')
  assert.equal(detectImportFormat('library.ris', ''), 'ris')
  assert.equal(detectImportFormat('library.json', ''), 'csl-json')
  assert.equal(detectImportFormat('library.txt', '@article{x,'), 'bibtex')
  assert.equal(detectImportFormat('library.txt', 'TY  - JOUR'), 'ris')
  assert.equal(detectImportFormat('library.txt', '[{"title":"x"}]'), 'csl-json')
  assert.equal(detectImportFormat('library.txt', 'plain words'), null)
})

test('item converts back to a Work carrying the export fields', () => {
  const item: WorkspaceItem = { ...workToItem(work(), NOW), tags: ['methods'] }
  const w = itemToWork(item)
  assert.equal(w.id, 'https://openalex.org/W123')
  assert.equal(w.doi, 'https://doi.org/10.1000/abc')
  assert.equal(w.title, 'A Study of Things')
  assert.equal(w.authorships[0].author.family, 'Doe')
  assert.equal(w.primary_location?.source?.display_name, 'Journal of Things')
  assert.equal(w.primary_location?.source?.issn_l, '1234-5678')
  assert.equal(w.biblio.volume, '3')
  assert.equal(w.publication_year, 2024)
  assert.deepEqual(w.abstract_inverted_index, { Hello: [0], world: [1] })
})

test('BibTeX nested-brace field with inner comma is not truncated', () => {
  const items = parseBibtex('@article{x, title = {{A {Complex, Nested} Title}}, year = {2024}}', NOW)
  assert.equal(items[0].title, 'A Complex, Nested Title')
  assert.equal(items[0].year, 2024)
})

test('URL-only imported item keeps its URL as the export identifier', () => {
  const [item] = parseBibtex('@book{x, title = {Example Book}, year = {2024}, url = {https://example.org/book}}', NOW)
  assert.equal(itemToWork(item).id, 'https://example.org/book')
})

test('BibTeX brace-protected corporate author stays one literal author', () => {
  const items = parseBibtex('@book{x, title = {T}, author = {{Research and Development Group} and Doe, Jane}, year = {2024}}', NOW)
  assert.deepEqual(items[0].authors.map(a => a.name), ['Research and Development Group', 'Jane Doe'])
  assert.equal(items[0].authors[0].family, null)
})

test('CSL-JSON import retains the full publication date', () => {
  const items = parseCslJson(JSON.stringify([{ type: 'book', title: 'T', issued: { 'date-parts': [[2024, 5, 17]] } }]), NOW)
  assert.equal(items[0].year, 2024)
  assert.equal(items[0].date, '2024-05-17')
  assert.equal(itemToWork(items[0]).publication_date, '2024-05-17')
  assert.deepEqual(cslIssued(items[0].date, items[0].year), { 'date-parts': [[2024, 5, 17]] })
  assert.deepEqual(cslIssued(null, 2024), { 'date-parts': [[2024]] })
  assert.deepEqual(cslIssued('2024/05/17/', 2024), { 'date-parts': [[2024, 5, 17]] })
})

test('BibTeX school/institution map to publisher metadata', () => {
  const thesis = parseBibtex('@phdthesis{x, title = {A Thesis}, school = {Example University}, year = {2024}}', NOW)
  assert.equal(thesis[0].publisher, 'Example University')
  const report = parseBibtex('@techreport{x, title = {A Report}, institution = {Example Institute}, year = {2024}}', NOW)
  assert.equal(report[0].publisher, 'Example Institute')
})

test('BibTeX directives do not swallow the following reference', () => {
  const items = parseBibtex([
    '@string{abbr = "Journal of Tests"}',
    '@comment{Exported bibliography}',
    '@article{a, title = {First}, year = {2023}}',
    '@article{b, title = {Second}, year = {2024}}',
  ].join('\n'), NOW)
  assert.deepEqual(items.map(i => i.title), ['First', 'Second'])
})

test('BibTeX #-concatenated values keep following fields', () => {
  const items = parseBibtex('@article{x, title = "First" # " Second", year = {2024}, doi = {10.1000/abc}}', NOW)
  assert.equal(items[0].title, 'First Second')
  assert.equal(items[0].year, 2024)
  assert.equal(items[0].doi, '10.1000/abc')
})

test('BibTeX @string macros resolve in field values', () => {
  const items = parseBibtex([
    '@string{jot = {Journal of {Applied} Tests}}',
    '@string{yr = 2024}',
    '@article{x, title = {Paper}, journal = jot, year = yr}',
    '@article{y, title = {Other}, journal = jot # " (special issue)", year = {2024}}',
  ].join('\n'), NOW)
  assert.equal(items[0].source, 'Journal of Applied Tests')
  assert.equal(items[0].year, 2024)
  assert.equal(items[1].source, 'Journal of Applied Tests (special issue)')
})

test('RIS corporate author is one author and continuation lines are kept', () => {
  const items = parseRis([
    'TY  - JOUR', 'TI  - Paper', 'AU  - Research and Development Group',
    'N1  - First note line.', 'Second note line.',
    'AB  - First abstract line.', 'Second abstract line.', 'ER  - ',
  ].join('\n'), NOW)
  assert.deepEqual(items[0].authors.map(a => a.name), ['Research and Development Group'])
  assert.equal(items[0].note, 'First note line.\nSecond note line.')
  assert.equal(items[0].abstract, 'First abstract line.\nSecond abstract line.')
})

test('RIS T2 carries the publication title', () => {
  const items = parseRis(['TY  - JOUR', 'TI  - Paper', 'T2  - Journal of Things', 'ER  - '].join('\n'), NOW)
  assert.equal(items[0].source, 'Journal of Things')
})

test('abstract words colliding with Object.prototype export safely', () => {
  const item: WorkspaceItem = { ...workToItem(work(), NOW), abstract: 'A constructor for this class' }
  const w = itemToWork(item)
  assert.deepEqual(w.abstract_inverted_index?.constructor, [1])
})

test('BibTeX quoted value keeps brace-protected accent quotes', () => {
  const items = parseBibtex('@article{x, title = "Schr{\\"o}dinger equation", year = {2024}, doi = {10.1000/xyz}}', NOW)
  assert.match(items[0].title, /dinger equation/)
  assert.equal(items[0].year, 2024)
  assert.equal(items[0].doi, '10.1000/xyz')
})

test('dedupe merges every record a both-identifier copy matches', () => {
  const base = workToItem(work(), NOW)
  const oaOnly = { ...base, id: 'openalex:W123', doi: null, note: 'oa note', tags: ['a'] }
  const doiOnly = { ...base, id: 'doi:10.1000/abc', openalexId: null, note: 'doi note', tags: ['b'], status: 'read' as const }
  const both = { ...base, note: '', tags: [] as string[] }
  const out = dedupeItems([oaOnly, doiOnly, both], NOW)
  assert.equal(out.length, 1)
  assert.deepEqual(out[0].tags.sort(), ['a', 'b'])
  assert.match(out[0].note, /oa note/)
  assert.match(out[0].note, /doi note/)
  assert.equal(out[0].status, 'read')
})


test('stale edit lands on the re-keyed record instead of resurrecting the old copy', () => {
  const base = { ...workToItem(work(), NOW), id: 'title:a-study-of-things', doi: null, openalexId: null }
  const rekeyed = { ...base, id: 'doi:10.1000/abc', doi: '10.1000/abc', note: 'from import' }
  const edited = { ...base, status: 'read' as const }
  const next = resolveItemEdit([rekeyed], edited, base)
  assert.equal(next.id, 'doi:10.1000/abc')
  assert.equal(next.status, 'read')
  assert.equal(next.note, 'from import')
})
