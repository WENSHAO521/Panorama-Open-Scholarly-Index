// Research Workspace: a local-first library kept in the visitor's own
// browser (IndexedDB). No account, no cloud copy: POSI never receives
// saved items, tags, notes, saved searches or search history. The pure
// functions (snapshot, de-duplication, backup, BibTeX/RIS/CSL-JSON import)
// are separate from the IndexedDB wrapper so they can be tested without
// a browser; when IndexedDB is unavailable the wrapper throws instead of
// pretending a save succeeded.

import type { Work } from './openalex.ts'

export type ReadingStatus = 'unread' | 'reading' | 'read'
export const READING_STATUSES: ReadingStatus[] = ['unread', 'reading', 'read']

export interface WorkspaceAuthor {
  name: string
  given: string | null
  family: string | null
}

/** A bibliographic snapshot plus the reader's own tags, status and note. */
export interface WorkspaceItem {
  /** Stable local key: `doi:…`, `oa:…`, or `title:…|year` (see itemKey). */
  id: string
  doi: string | null
  openalexId: string | null
  title: string
  authors: WorkspaceAuthor[]
  year: number | null
  date: string | null
  source: string | null
  issnL: string | null
  publisher: string | null
  type: string | null
  url: string | null
  abstract: string | null
  volume: string | null
  issue: string | null
  firstPage: string | null
  lastPage: string | null
  language: string | null
  citedBy: number | null
  isOa: boolean | null
  tags: string[]
  status: ReadingStatus
  note: string
  savedAt: string
  updatedAt: string
}

export interface SavedSearch {
  id: string
  name: string
  /** Query string for /publications/ (without the leading `?`). */
  query: string
  createdAt: string
}

export interface HistoryEntry {
  id: string
  /** Query string for /publications/ (without the leading `?`). */
  query: string
  /** The search words, for display; empty for a filter-only search. */
  label: string
  at: string
}

export interface WorkspaceData {
  items: WorkspaceItem[]
  searches: SavedSearch[]
  history: HistoryEntry[]
}

export class WorkspaceError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'WorkspaceError'
  }
}

// ── Normalisation and identity ─────────────────────────────────

export function normalizeDoi(value: string | null | undefined): string | null {
  if (!value) return null
  const doi = value.trim().replace(/^https?:\/\/(dx\.)?doi\.org\//i, '').replace(/^doi:\s*/i, '').toLowerCase()
  return doi.startsWith('10.') ? doi : null
}

export function normalizeOpenalexId(value: string | null | undefined): string | null {
  if (!value) return null
  const id = value.trim().replace(/^https?:\/\/openalex\.org\//i, '')
  return /^W\d+$/i.test(id) ? id.toUpperCase() : null
}

/** Tags: trimmed, inner whitespace collapsed, de-duplicated case-insensitively, first spelling kept. */
export function normalizeTags(input: string | readonly string[]): string[] {
  const parts = typeof input === 'string' ? input.split(/[,;，；]/) : input
  const seen = new Set<string>()
  const out: string[] = []
  for (const part of parts) {
    const tag = part.trim().replace(/\s+/g, ' ')
    if (!tag || seen.has(tag.toLowerCase())) continue
    seen.add(tag.toLowerCase())
    out.push(tag)
  }
  return out
}

const titleKey = (title: string, year: number | null) =>
  `title:${title.trim().toLowerCase().replace(/\s+/g, ' ')}|${year ?? ''}`

export function itemKey(item: Pick<WorkspaceItem, 'doi' | 'openalexId' | 'title' | 'year'>): string {
  const doi = normalizeDoi(item.doi)
  if (doi) return `doi:${doi}`
  const oa = normalizeOpenalexId(item.openalexId)
  if (oa) return `oa:${oa}`
  return titleKey(item.title, item.year)
}

/** Two items are the same work when any shared identifier agrees (DOI, then OpenAlex ID, then title+year). */
export function sameWork(
  a: Pick<WorkspaceItem, 'doi' | 'openalexId' | 'title' | 'year'>,
  b: Pick<WorkspaceItem, 'doi' | 'openalexId' | 'title' | 'year'>,
): boolean {
  const da = normalizeDoi(a.doi)
  const db = normalizeDoi(b.doi)
  if (da && db) return da === db
  const oa = normalizeOpenalexId(a.openalexId)
  const ob = normalizeOpenalexId(b.openalexId)
  if (oa && ob) return oa === ob
  if (da || db || oa || ob) {
    // One side has an identifier the other lacks: only a DOI/OpenAlex
    // cross-check above can prove identity, so fall through to title
    // only when neither side carries any identifier at all.
    if ((da || oa) && (db || ob)) return false
    return titleKey(a.title, a.year) === titleKey(b.title, b.year) && a.title.trim() !== ''
  }
  return titleKey(a.title, a.year) === titleKey(b.title, b.year) && a.title.trim() !== ''
}

function abstractText(w: Work): string | null {
  const inv = w.abstract_inverted_index
  if (!inv) return null
  const words: string[] = []
  for (const [word, positions] of Object.entries(inv)) for (const p of positions) words[p] = word
  return words.filter(Boolean).join(' ').trim() || null
}

/** Snapshot a search result / publication page into a workspace item. */
export function workToItem(w: Work, now: string = new Date().toISOString()): WorkspaceItem {
  const item: WorkspaceItem = {
    id: '',
    doi: normalizeDoi(w.doi),
    openalexId: normalizeOpenalexId(w.id),
    title: w.title?.trim() || 'Untitled',
    authors: w.authorships.map(a => ({
      name: a.author.display_name,
      given: a.author.given ?? null,
      family: a.author.family ?? null,
    })).filter(a => a.name),
    year: w.publication_year,
    date: w.publication_date,
    source: w.primary_location?.source?.display_name ?? null,
    issnL: w.primary_location?.source?.issn_l ?? null,
    publisher: w.primary_location?.source?.host_organization_name ?? null,
    type: w.type,
    url: w.primary_location?.landing_page_url ?? w.doi ?? (w.id.startsWith('http') ? w.id : null),
    abstract: abstractText(w),
    volume: w.biblio?.volume ?? null,
    issue: w.biblio?.issue ?? null,
    firstPage: w.biblio?.first_page ?? null,
    lastPage: w.biblio?.last_page ?? null,
    language: w.language,
    citedBy: w.cited_by_count ?? null,
    isOa: w.open_access?.is_oa ?? null,
    tags: [],
    status: 'unread',
    note: '',
    savedAt: now,
    updatedAt: now,
  }
  item.id = itemKey(item)
  return item
}

/**
 * Merge a newly seen copy into the saved one: the reader's tags, status
 * and note survive (tags union, notes joined when both differ), missing
 * metadata is filled from the new copy, and the earliest save date wins.
 */
export function mergeItems(existing: WorkspaceItem, incoming: WorkspaceItem, now: string = new Date().toISOString()): WorkspaceItem {
  const fill = <T,>(a: T | null, b: T | null): T | null => (a === null || a === '' ? b : a)
  const note = existing.note && incoming.note && existing.note !== incoming.note
    ? `${existing.note}\n${incoming.note}`
    : existing.note || incoming.note
  const merged: WorkspaceItem = {
    ...existing,
    doi: fill(existing.doi, incoming.doi),
    openalexId: fill(existing.openalexId, incoming.openalexId),
    title: existing.title && existing.title !== 'Untitled' ? existing.title : incoming.title,
    authors: existing.authors.length ? existing.authors : incoming.authors,
    year: fill(existing.year, incoming.year),
    date: fill(existing.date, incoming.date),
    source: fill(existing.source, incoming.source),
    issnL: fill(existing.issnL, incoming.issnL),
    publisher: fill(existing.publisher, incoming.publisher),
    type: fill(existing.type, incoming.type),
    url: fill(existing.url, incoming.url),
    abstract: fill(existing.abstract, incoming.abstract),
    volume: fill(existing.volume, incoming.volume),
    issue: fill(existing.issue, incoming.issue),
    firstPage: fill(existing.firstPage, incoming.firstPage),
    lastPage: fill(existing.lastPage, incoming.lastPage),
    language: fill(existing.language, incoming.language),
    citedBy: incoming.citedBy ?? existing.citedBy,
    isOa: incoming.isOa ?? existing.isOa,
    tags: normalizeTags([...existing.tags, ...incoming.tags]),
    status: existing.status !== 'unread' ? existing.status : incoming.status,
    note,
    savedAt: existing.savedAt <= incoming.savedAt ? existing.savedAt : incoming.savedAt,
    updatedAt: now,
  }
  merged.id = itemKey(merged)
  return merged
}

/** De-duplicate a list, merging copies of the same work (first copy is the base). */
export function dedupeItems(items: readonly WorkspaceItem[], now?: string): WorkspaceItem[] {
  const out: WorkspaceItem[] = []
  for (const item of items) {
    const matches = out.filter(o => sameWork(o, item))
    if (!matches.length) out.push({ ...item, tags: normalizeTags(item.tags), id: itemKey(item) })
    else {
      // A copy carrying both DOI and OpenAlex id can match two records that
      // could not match each other; merge every match so no reader data is lost.
      let merged = item
      for (const m of matches) merged = mergeItems(m, merged, now)
      for (const m of matches) out.splice(out.indexOf(m), 1)
      out.push(merged)
    }
  }
  return out
}

export function allTags(items: readonly WorkspaceItem[]): string[] {
  return normalizeTags(items.flatMap(i => i.tags)).sort((a, b) => a.localeCompare(b))
}

export interface ItemFilter { text?: string; tag?: string; status?: ReadingStatus | '' }

export function filterItems(items: readonly WorkspaceItem[], filter: ItemFilter): WorkspaceItem[] {
  const text = (filter.text ?? '').trim().toLowerCase()
  return items.filter(item => {
    if (filter.tag && !item.tags.some(t => t.toLowerCase() === filter.tag!.toLowerCase())) return false
    if (filter.status && item.status !== filter.status) return false
    if (!text) return true
    const hay = [item.title, item.source ?? '', item.doi ?? '', item.note, item.tags.join(' '),
      item.authors.map(a => a.name).join(' ')].join(' ').toLowerCase()
    return text.split(/\s+/).every(word => hay.includes(word))
  })
}

/** Back to the Work shape, so the existing BibTeX/RIS/CSL-JSON/CSV exporters apply unchanged. */
export function itemToWork(item: WorkspaceItem): Work {
  const inv: Record<string, number[]> = Object.create(null)
  if (item.abstract) item.abstract.split(/\s+/).forEach((word, i) => { if (word) (inv[word] ??= []).push(i) })
  return {
    id: item.openalexId ? `https://openalex.org/${item.openalexId}` : item.doi ?? item.url ?? item.id,
    doi: item.doi ? `https://doi.org/${item.doi}` : null,
    title: item.title,
    publication_date: item.date,
    publication_year: item.year,
    type: item.type,
    language: item.language,
    open_access: { is_oa: item.isOa ?? false, oa_status: item.isOa ? 'unknown' : 'closed', oa_url: item.isOa ? item.url : null },
    cited_by_count: item.citedBy ?? 0,
    authorships: item.authors.map(a => ({
      author: { id: '', display_name: a.name, orcid: null, given: a.given ?? undefined, family: a.family ?? undefined },
      institutions: [],
    })),
    primary_location: {
      source: item.source || item.publisher
        ? { id: '', display_name: item.source ?? '', issn_l: item.issnL, issn: item.issnL ? [item.issnL] : null, host_organization_name: item.publisher, type: 'journal' }
        : null,
      landing_page_url: item.url, pdf_url: null, license: null,
    },
    biblio: { volume: item.volume, issue: item.issue, first_page: item.firstPage, last_page: item.lastPage },
    abstract_inverted_index: item.abstract ? { ...inv } : null,
  }
}

// ── Backup (JSON, versioned) ───────────────────────────────────

export const BACKUP_VERSION = 1

export function serializeBackup(data: WorkspaceData, now: string = new Date().toISOString()): string {
  return JSON.stringify({ app: 'posi-workspace', version: BACKUP_VERSION, exportedAt: now, ...data }, null, 2)
}

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v)
const str = (v: unknown): string | null => (typeof v === 'string' && v.trim() ? v : null)
const num = (v: unknown): number | null => (typeof v === 'number' && Number.isFinite(v) ? v : null)

function parseItem(raw: unknown): WorkspaceItem {
  if (!isRecord(raw) || !str(raw.title)) throw new WorkspaceError('invalid-backup-item')
  const authors = Array.isArray(raw.authors)
    ? raw.authors.flatMap(a => {
        if (typeof a === 'string') return a.trim() ? [{ name: a, given: null, family: null }] : []
        if (isRecord(a) && str(a.name)) return [{ name: a.name as string, given: str(a.given), family: str(a.family) }]
        return []
      })
    : []
  const item: WorkspaceItem = {
    id: '',
    doi: normalizeDoi(str(raw.doi)),
    openalexId: normalizeOpenalexId(str(raw.openalexId)),
    title: (raw.title as string).trim(),
    authors,
    year: num(raw.year),
    date: str(raw.date),
    source: str(raw.source),
    issnL: str(raw.issnL),
    publisher: str(raw.publisher),
    type: str(raw.type),
    url: str(raw.url),
    abstract: str(raw.abstract),
    volume: str(raw.volume) ?? (num(raw.volume)?.toString() ?? null),
    issue: str(raw.issue) ?? (num(raw.issue)?.toString() ?? null),
    firstPage: str(raw.firstPage),
    lastPage: str(raw.lastPage),
    language: str(raw.language),
    citedBy: num(raw.citedBy),
    isOa: typeof raw.isOa === 'boolean' ? raw.isOa : null,
    tags: normalizeTags(Array.isArray(raw.tags) ? raw.tags.filter((t): t is string => typeof t === 'string') : []),
    status: READING_STATUSES.includes(raw.status as ReadingStatus) ? (raw.status as ReadingStatus) : 'unread',
    note: typeof raw.note === 'string' ? raw.note : '',
    savedAt: str(raw.savedAt) ?? new Date().toISOString(),
    updatedAt: str(raw.updatedAt) ?? str(raw.savedAt) ?? new Date().toISOString(),
  }
  item.id = itemKey(item)
  return item
}

/** Parse and validate a backup file. Anything unrecognised is rejected, never half-restored. */
export function parseBackup(text: string): WorkspaceData {
  let raw: unknown
  try { raw = JSON.parse(text) } catch { throw new WorkspaceError('invalid-backup-json') }
  if (!isRecord(raw) || raw.app !== 'posi-workspace') throw new WorkspaceError('invalid-backup-app')
  if (raw.version !== BACKUP_VERSION) throw new WorkspaceError('invalid-backup-version')
  if (!Array.isArray(raw.items) || !Array.isArray(raw.searches) || !Array.isArray(raw.history)) {
    throw new WorkspaceError('invalid-backup-shape')
  }
  const searches = raw.searches.map(s => {
    if (!isRecord(s) || !str(s.query)) throw new WorkspaceError('invalid-backup-search')
    return {
      id: str(s.id) ?? `search:${s.query as string}`,
      name: str(s.name) ?? (s.query as string),
      query: s.query as string,
      createdAt: str(s.createdAt) ?? new Date().toISOString(),
    }
  })
  const history = raw.history.map(h => {
    if (!isRecord(h) || !str(h.query)) throw new WorkspaceError('invalid-backup-history')
    return {
      id: str(h.id) ?? `history:${h.query as string}`,
      query: h.query as string,
      label: typeof h.label === 'string' ? h.label : '',
      at: str(h.at) ?? new Date().toISOString(),
    }
  })
  return { items: dedupeItems(raw.items.map(parseItem)), searches, history }
}

// ── Import: BibTeX / RIS / CSL-JSON (Zotero-compatible) ────────

function blankItem(now: string): WorkspaceItem {
  return {
    id: '', doi: null, openalexId: null, title: 'Untitled', authors: [], year: null, date: null,
    source: null, issnL: null, publisher: null, type: null, url: null, abstract: null,
    volume: null, issue: null, firstPage: null, lastPage: null, language: null,
    citedBy: null, isOa: null, tags: [], status: 'unread', note: '', savedAt: now, updatedAt: now,
  }
}

function finish(item: WorkspaceItem): WorkspaceItem {
  item.doi = normalizeDoi(item.doi)
  item.openalexId = normalizeOpenalexId(item.openalexId)
  item.tags = normalizeTags(item.tags)
  item.id = itemKey(item)
  return item
}

const cleanBib = (v: string) => v.replace(/[{}]/g, '').replace(/\\([&%$#_])/g, '$1').replace(/\s+/g, ' ').trim()

function parseAuthor(name: string): WorkspaceAuthor {
    const comma = name.indexOf(',')
    if (comma > 0) {
      const family = name.slice(0, comma).trim()
      const given = name.slice(comma + 1).trim()
      return { name: [given, family].filter(Boolean).join(' '), given: given || null, family: family || null }
    }
    const parts = name.split(' ')
    return { name, given: parts.length > 1 ? parts.slice(0, -1).join(' ') : null, family: parts.length > 1 ? parts[parts.length - 1] : null }
}

function bibAuthors(value: string): WorkspaceAuthor[] {
  // Split only at unprotected "and": {{Research and Development Group}} is one
  // brace-protected corporate author, kept literal.
  const parts: string[] = []
  let depth = 0
  let start = 0
  for (let i = 0; i < value.length; i++) {
    if (value[i] === '{') depth++
    else if (value[i] === '}') depth = Math.max(0, depth - 1)
    else if (depth === 0 && /^\s+and\s+/i.test(value.slice(i))) {
      const sep = value.slice(i).match(/^\s+and\s+/i)![0]
      parts.push(value.slice(start, i))
      i += sep.length - 1
      start = i + 1
    }
  }
  parts.push(value.slice(start))
  return parts.map(part => part.trim()).filter(Boolean).map(part => {
    const protectedName = /^\{([\s\S]*)\}$/.test(part) && part.indexOf('}') === part.length - 1
    if (protectedName) return { name: cleanBib(part.slice(1, -1)), given: null, family: null }
    return parseAuthor(cleanBib(part))
  }).filter(a => a.name)
}

const BIB_TYPE: Record<string, string> = {
  article: 'article', inproceedings: 'conference-paper', conference: 'conference-paper', book: 'book',
  inbook: 'book-chapter', incollection: 'book-chapter', phdthesis: 'dissertation', mastersthesis: 'dissertation',
  techreport: 'report', misc: 'other', unpublished: 'preprint', dataset: 'dataset', software: 'software',
}

export function parseBibtex(text: string, now: string = new Date().toISOString()): WorkspaceItem[] {
  const items: WorkspaceItem[] = []
  const macros = new Map<string, string>()
  const entry = /@(\w+)\s*\{/g
  let m: RegExpExecArray | null
  while ((m = entry.exec(text))) {
    const type = m[1].toLowerCase()
    // Scan the entry body with brace balancing first, so comma-free
    // directives (@string/@comment/@preamble) are skipped within their own
    // boundaries and never swallow the following reference.
    let depth = 1
    let i = entry.lastIndex
    const start = i
    while (i < text.length && depth > 0) {
      if (text[i] === '{') depth++
      else if (text[i] === '}') depth--
      i++
    }
    entry.lastIndex = i
    const full = text.slice(start, i - 1)
    if (type === 'string') {
      const def = /^\s*([A-Za-z][\w-]*)\s*=\s*([\s\S]*)$/.exec(full)
      if (def) {
        // Same balanced, concatenation-aware value grammar as fields.
        const rest = def[2]
        let value = ''
        let j = 0
        for (;;) {
          while (j < rest.length && /\s/.test(rest[j])) j++
          if (rest[j] === '{') {
            let d = 0
            const from = j
            while (j < rest.length) {
              if (rest[j] === '{') d++
              else if (rest[j] === '}' && --d === 0) { j++; break }
              j++
            }
            value += rest.slice(from + 1, j - 1)
          } else if (rest[j] === '"') {
            let d = 0
            let end = j + 1
            while (end < rest.length) {
              if (rest[end] === '{') d++
              else if (rest[end] === '}') d--
              else if (rest[end] === '"' && d === 0) break
              end++
            }
            value += rest.slice(j + 1, end)
            j = end + 1
          } else {
            const m2 = /^[^#]+/.exec(rest.slice(j))
            const raw = m2 ? m2[0] : ''
            j += raw.length
            value += macros.get(raw.trim().toLowerCase()) ?? raw.trim()
          }
          const concat = /^\s*#\s*/.exec(rest.slice(j))
          if (!concat) break
          j += concat[0].length
        }
        macros.set(def[1].toLowerCase(), value)
      }
      continue
    }
    if (type === 'preamble' || type === 'comment') continue
    const comma = full.indexOf(',')
    const body = comma >= 0 ? full.slice(comma + 1) : ''
    const fields = new Map<string, string>()
    // Field values parsed with brace balancing so commas inside nested
    // braces (e.g. title = {{A {Complex, Nested} Title}}) do not truncate.
    let j = 0
    while (j < body.length) {
      const nameMatch = /^\s*,?\s*(\w+)\s*=\s*/.exec(body.slice(j))
      if (!nameMatch) break
      j += nameMatch[0].length
      // Consume a complete value, including #-concatenated fragments.
      const parts: string[] = []
      for (;;) {
      let raw: string
      if (body[j] === '{') {
        let d = 0
        const from = j
        while (j < body.length) {
          if (body[j] === '{') d++
          else if (body[j] === '}' && --d === 0) { j++; break }
          j++
        }
        raw = body.slice(from + 1, j - 1)
      } else if (body[j] === '"') {
        // Only an unprotected quote terminates: brace-protected TeX
        // accents such as Schr{\"o}dinger keep their quote inside.
        let d = 0
        let end = j + 1
        while (end < body.length) {
          if (body[end] === '{') d++
          else if (body[end] === '}') d--
          else if (body[end] === '"' && d === 0) break
          end++
        }
        raw = body.slice(j + 1, end)
        j = end + 1
      } else {
        const m2 = /^[^,#]+/.exec(body.slice(j))
        raw = m2 ? m2[0] : ''
        j += raw.length
        raw = macros.get(raw.trim().toLowerCase()) ?? raw
      }
      parts.push(raw)
      const concat = /^\s*#\s*/.exec(body.slice(j))
      if (!concat) break
      j += concat[0].length
      }
      fields.set(nameMatch[1].toLowerCase(), parts.join('').trim())
    }
    const get = (k: string) => { const v = fields.get(k); return v ? cleanBib(v) || null : null }
    const item = blankItem(now)
    item.type = BIB_TYPE[type] ?? 'other'
    item.title = get('title') ?? 'Untitled'
    if (fields.get('author')) item.authors = bibAuthors(fields.get('author')!)
    item.source = get('journal') ?? get('booktitle')
    item.publisher = get('publisher') ?? get('school') ?? get('institution')
    const year = get('year') ?? get('date')?.match(/\d{4}/)?.[0]
    item.year = year ? Number(year) || null : null
    item.date = get('date')
    item.volume = get('volume')
    item.issue = get('number') ?? get('issue')
    const pages = get('pages')?.split(/--|-/)
    item.firstPage = pages?.[0]?.trim() || null
    item.lastPage = pages?.[1]?.trim() || null
    item.doi = get('doi')
    item.url = get('url')
    item.abstract = get('abstract')
    item.language = get('language')
    item.issnL = get('issn')
    if (get('keywords')) item.tags = normalizeTags(get('keywords')!)
    if (get('annote') || get('note')) item.note = get('annote') ?? get('note') ?? ''
    items.push(finish(item))
  }
  return items
}

const RIS_TYPE: Record<string, string> = {
  JOUR: 'article', MGZN: 'article', CONF: 'conference-paper', CPAPER: 'conference-paper', BOOK: 'book',
  CHAP: 'book-chapter', THES: 'dissertation', RPRT: 'report', DATA: 'dataset', COMP: 'software', GEN: 'other', ELEC: 'other',
}

export function parseRis(text: string, now: string = new Date().toISOString()): WorkspaceItem[] {
  const items: WorkspaceItem[] = []
  let item: WorkspaceItem | null = null
  // Continuation lines belong to the preceding field (multi-line abstracts/notes).
  const logical: string[] = []
  for (const line of text.split(/\r?\n/)) {
    if (/^[A-Z][A-Z0-9]\s+-/.test(line) || logical.length === 0) logical.push(line)
    else if (line.trim()) logical[logical.length - 1] += `\n${line.trim()}`
  }
  for (const line of logical) {
    const m = line.match(/^([A-Z][A-Z0-9])\s+-\s?([\s\S]*)$/)
    if (!m) continue
    const tag = m[1]
    const raw = m[2].trim()
    const value = raw.replace(/\s*\n\s*/g, ' ')
    if (tag === 'TY') { item = blankItem(now); item.type = RIS_TYPE[value.toUpperCase()] ?? 'other'; continue }
    if (!item) continue
    if (tag === 'ER') { items.push(finish(item)); item = null; continue }
    switch (tag) {
      case 'TI': case 'T1': item.title = value || item.title; break
      case 'AU': case 'A1': if (value) item.authors.push(parseAuthor(value)); break
      case 'PY': case 'Y1': { const y = value.match(/\d{4}/); if (y) item.year = Number(y[0]); item.date = value || item.date; break }
      case 'JO': case 'JF': case 'JA': case 'T2': item.source = value || item.source; break
      case 'PB': item.publisher = value || item.publisher; break
      case 'VL': item.volume = value || null; break
      case 'IS': item.issue = value || null; break
      case 'SP': item.firstPage = value || null; break
      case 'EP': item.lastPage = value || null; break
      case 'DO': item.doi = value || null; break
      case 'UR': item.url = value || item.url; break
      case 'AB': case 'N2': item.abstract = raw || item.abstract; break
      case 'KW': if (value) item.tags.push(value); break
      case 'SN': item.issnL = value || null; break
      case 'LA': item.language = value || null; break
      case 'N1': item.note = item.note ? `${item.note}\n${raw}` : raw; break
    }
  }
  if (item) items.push(finish(item))
  return items
}

const CSL_TYPE: Record<string, string> = {
  'article-journal': 'article', article: 'article', 'paper-conference': 'conference-paper', book: 'book',
  chapter: 'book-chapter', thesis: 'dissertation', report: 'report', dataset: 'dataset', software: 'software',
}

export function parseCslJson(text: string, now: string = new Date().toISOString()): WorkspaceItem[] {
  let raw: unknown
  try { raw = JSON.parse(text) } catch { throw new WorkspaceError('invalid-csl-json') }
  const list = Array.isArray(raw) ? raw : [raw]
  return list.filter(isRecord).map(entry => {
    const item = blankItem(now)
    item.type = CSL_TYPE[str(entry.type) ?? ''] ?? 'other'
    item.title = str(entry.title) ?? 'Untitled'
    if (Array.isArray(entry.author)) {
      item.authors = entry.author.filter(isRecord).map(a => {
        const given = str(a.given)
        const family = str(a.family)
        return { name: str(a.literal) ?? [given, family].filter(Boolean).join(' '), given, family }
      }).filter(a => a.name)
    }
    item.source = str(entry['container-title'])
    item.publisher = str(entry.publisher)
    const issued = isRecord(entry.issued) ? entry.issued['date-parts'] : null
    const parts = Array.isArray(issued) && Array.isArray(issued[0]) ? issued[0] : []
    item.year = num(parts[0]) ?? (str(entry.issued) ? Number((entry.issued as string).match(/\d{4}/)?.[0]) || null : null)
    if (num(parts[0])) {
      const pad = (n: unknown) => String(num(n)).padStart(2, '0')
      item.date = num(parts[1]) ? `${parts[0]}-${pad(parts[1])}${num(parts[2]) ? `-${pad(parts[2])}` : ''}` : String(parts[0])
    } else if (str(entry.issued)) item.date = entry.issued as string
    item.volume = str(entry.volume) ?? num(entry.volume)?.toString() ?? null
    item.issue = str(entry.issue) ?? num(entry.issue)?.toString() ?? null
    const pages = str(entry.page)?.split(/[-–]/)
    item.firstPage = pages?.[0]?.trim() || null
    item.lastPage = pages?.[1]?.trim() || null
    item.doi = str(entry.DOI)
    item.url = str(entry.URL)
    item.abstract = str(entry.abstract)
    item.language = str(entry.language)
    item.issnL = str(entry.ISSN)
    if (str(entry.keyword)) item.tags = normalizeTags(entry.keyword as string)
    if (str(entry.note)) item.note = entry.note as string
    return finish(item)
  })
}

export type ImportFormat = 'bibtex' | 'ris' | 'csl-json'

export function detectImportFormat(filename: string, text: string): ImportFormat | null {
  const name = filename.toLowerCase()
  if (name.endsWith('.bib')) return 'bibtex'
  if (name.endsWith('.ris')) return 'ris'
  if (name.endsWith('.json')) return 'csl-json'
  const head = text.trimStart()
  if (head.startsWith('@')) return 'bibtex'
  if (/^TY\s+-/m.test(head)) return 'ris'
  if (head.startsWith('[') || head.startsWith('{')) return 'csl-json'
  return null
}

export function parseImport(format: ImportFormat, text: string, now?: string): WorkspaceItem[] {
  return format === 'bibtex' ? parseBibtex(text, now) : format === 'ris' ? parseRis(text, now) : parseCslJson(text, now)
}

// ── IndexedDB storage ──────────────────────────────────────────

const DB_NAME = 'posi-workspace'
const STORES = ['items', 'searches', 'history'] as const
type Store = (typeof STORES)[number]

function openDb(): Promise<IDBDatabase> {
  if (typeof indexedDB === 'undefined') return Promise.reject(new WorkspaceError('indexeddb-unavailable'))
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1)
    req.onupgradeneeded = () => {
      for (const store of STORES) {
        if (!req.result.objectStoreNames.contains(store)) req.result.createObjectStore(store, { keyPath: 'id' })
      }
    }
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(new WorkspaceError('indexeddb-unavailable'))
    req.onblocked = () => reject(new WorkspaceError('indexeddb-blocked'))
  })
}

const request = <T,>(req: IDBRequest<T>): Promise<T> =>
  new Promise((resolve, reject) => {
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(new WorkspaceError('indexeddb-failed'))
  })

async function withStore<T>(store: Store, mode: IDBTransactionMode, run: (s: IDBObjectStore) => Promise<T>): Promise<T> {
  const db = await openDb()
  try {
    const tx = db.transaction(store, mode)
    const done = new Promise<void>((resolve, reject) => {
      tx.oncomplete = () => resolve()
      tx.onerror = () => reject(new WorkspaceError('indexeddb-failed'))
      tx.onabort = () => reject(new WorkspaceError('indexeddb-failed'))
    })
    const result = await run(tx.objectStore(store))
    await done
    return result
  } finally {
    db.close()
  }
}

const getAll = <T,>(store: Store) => withStore(store, 'readonly', s => request(s.getAll() as IDBRequest<T[]>))
const put = <T extends { id: string }>(store: Store, value: T) => withStore(store, 'readwrite', s => request(s.put(value)))
const remove = (store: Store, id: string) => withStore(store, 'readwrite', s => request(s.delete(id)))

export async function listItems(): Promise<WorkspaceItem[]> {
  const items = await getAll<WorkspaceItem>('items')
  return items.sort((a, b) => b.savedAt.localeCompare(a.savedAt))
}

/** Save one item, merging into the existing copy when the work is already saved. */
export async function saveItem(incoming: WorkspaceItem): Promise<{ item: WorkspaceItem; created: boolean }> {
  // Read, merge and write in one read-write transaction: concurrent saves
  // (e.g. imports in two tabs) serialize instead of merging against a stale
  // snapshot and overwriting each other's tags/notes. Delete + replacement
  // in the same transaction also rolls back together on a failed put.
  return withStore('items', 'readwrite', async s => {
    const matches = (await request(s.getAll() as IDBRequest<WorkspaceItem[]>)).filter(i => sameWork(i, incoming))
    let item: WorkspaceItem = { ...incoming, id: itemKey(incoming), tags: normalizeTags(incoming.tags) }
    for (const m of matches) item = mergeItems(m, item)
    for (const m of matches) if (m.id !== item.id) await request(s.delete(m.id))
    await request(s.put(item))
    return { item, created: !matches.length }
  })
}

/**
 * Resolve where a stale edit lands: the record with the same key, or — when
 * another tab re-keyed it (e.g. an identifier-less copy gained a DOI) — the
 * matching record, so the edit merges instead of resurrecting the stale copy.
 * Only fields changed relative to the caller's snapshot are applied.
 */
export function resolveItemEdit(stored: readonly WorkspaceItem[], item: WorkspaceItem, base?: WorkspaceItem): WorkspaceItem {
  const current = stored.find(i => i.id === item.id) ?? (base ? stored.find(i => sameWork(i, base)) : undefined)
  if (!current || !base) return { ...item }
  const next = { ...current }
  for (const key of Object.keys(item) as (keyof WorkspaceItem)[]) {
    if (key === 'id') continue
    if (JSON.stringify(item[key]) !== JSON.stringify(base[key])) {
      ;(next as unknown as Record<string, unknown>)[key] = item[key]
    }
  }
  next.id = itemKey(next)
  return next
}

export async function updateItem(item: WorkspaceItem, base?: WorkspaceItem): Promise<WorkspaceItem> {
  return withStore('items', 'readwrite', async s => {
    const stored = await request(s.getAll() as IDBRequest<WorkspaceItem[]>)
    const next = { ...resolveItemEdit(stored, item, base), updatedAt: new Date().toISOString() }
    next.tags = normalizeTags(next.tags)
    for (const old of stored) if (old.id !== next.id && sameWork(old, next)) await request(s.delete(old.id))
    await request(s.put(next))
    return next
  })
}

export const deleteItem = (id: string) => remove('items', id)

/** Import many items at once; returns how many were new and how many merged into existing copies. */
export async function importItems(incoming: readonly WorkspaceItem[]): Promise<{ added: number; merged: number }> {
  let added = 0
  let merged = 0
  for (const item of dedupeItems(incoming)) {
    const { created } = await saveItem(item)
    if (created) added++
    else merged++
  }
  return { added, merged }
}

/** Whether this work is already in the library (for the save button's state). */
export async function isSaved(work: Pick<WorkspaceItem, 'doi' | 'openalexId' | 'title' | 'year'>): Promise<boolean> {
  return (await listItems()).some(i => sameWork(i, work))
}

export async function listSearches(): Promise<SavedSearch[]> {
  const searches = await getAll<SavedSearch>('searches')
  return searches.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}

export async function saveSearch(name: string, query: string): Promise<{ search: SavedSearch; created: boolean }> {
  const existing = (await listSearches()).find(s => s.query === query)
  if (existing) return { search: existing, created: false }
  const search: SavedSearch = {
    id: `search:${query}`, name: name.trim() || query, query, createdAt: new Date().toISOString(),
  }
  await put('searches', search)
  return { search, created: true }
}

export const deleteSearch = (id: string) => remove('searches', id)

export const HISTORY_LIMIT = 50

export async function listHistory(): Promise<HistoryEntry[]> {
  const history = await getAll<HistoryEntry>('history')
  return history.sort((a, b) => b.at.localeCompare(a.at))
}

/** Record a successful search; repeats move to the top instead of piling up. */
export async function recordHistory(query: string, label: string): Promise<void> {
  if (!query) return
  await put('history', { id: `history:${query}`, query, label, at: new Date().toISOString() } satisfies HistoryEntry)
  const history = await listHistory()
  for (const stale of history.slice(HISTORY_LIMIT)) await remove('history', stale.id)
}

export async function clearHistory(): Promise<void> {
  await withStore('history', 'readwrite', s => request(s.clear()))
}

export async function readWorkspace(): Promise<WorkspaceData> {
  const [items, searches, history] = await Promise.all([listItems(), listSearches(), listHistory()])
  return { items, searches, history }
}

/** Replace the whole workspace with a validated backup, in one transaction. */
export async function restoreWorkspace(data: WorkspaceData): Promise<void> {
  const db = await openDb()
  try {
    const tx = db.transaction([...STORES], 'readwrite')
    const done = new Promise<void>((resolve, reject) => {
      tx.oncomplete = () => resolve()
      tx.onerror = () => reject(new WorkspaceError('indexeddb-failed'))
      tx.onabort = () => reject(new WorkspaceError('indexeddb-failed'))
    })
    for (const store of STORES) tx.objectStore(store).clear()
    for (const item of data.items) tx.objectStore('items').put(item)
    for (const search of data.searches) tx.objectStore('searches').put(search)
    for (const entry of data.history) tx.objectStore('history').put(entry)
    await done
  } finally {
    db.close()
  }
}
