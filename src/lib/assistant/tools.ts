// What the model may do: search publications and search journals, nothing else. Its input is checked here before it is used.

import type Anthropic from '@anthropic-ai/sdk'

const TYPES = ['article', 'review', 'preprint', 'book', 'book-chapter', 'dataset', 'dissertation', 'report'] as const
const SORTS = ['relevance', 'newest', 'cited'] as const
const QUARTILES = ['Q1', 'Q2', 'Q3', 'Q4'] as const

export interface PublicationQuery {
  kind: 'publications'
  q: string
  from?: number
  to?: number
  type?: (typeof TYPES)[number]
  oa: boolean
  sort: (typeof SORTS)[number]
  issn?: string
}
export interface JournalQuery { kind: 'journals'; q: string; oa: boolean; quartile?: (typeof QUARTILES)[number] }
export type SearchQuery = PublicationQuery | JournalQuery

export const TOOLS: Anthropic.Tool[] = [
  {
    name: 'search_publications',
    description: 'Searches scholarly publications in OpenAlex, Crossref, DataCite, Zenodo, Europe PMC and Semantic Scholar. Returns up to 10 records, each with a reference such as [R1], and the grades POSI gives its journal. Use a few English keywords unless the topic is written about mainly in another language; a long sentence finds little.',
    input_schema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Keywords, or a DOI' },
        from_year: { type: 'integer', description: 'Earliest publication year' },
        to_year: { type: 'integer', description: 'Latest publication year' },
        type: { type: 'string', enum: [...TYPES] },
        open_access: { type: 'boolean', description: 'Only open-access publications' },
        sort: { type: 'string', enum: [...SORTS], description: 'relevance (default), newest, or cited (most cited first)' },
        journal_issn: { type: 'string', description: 'Only this journal, by ISSN' },
      },
      required: ['query'],
      additionalProperties: false,
    },
  },
  {
    name: 'search_journals',
    description: 'Searches the journals POSI indexes by the words of their title, or by ISSN. It does not search subjects: every word must occur in the title, so use one or two title words, in the language of the title. Returns up to 10 journals with a reference such as [R1] and their POSI grades.',
    input_schema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'One or two title words, or an ISSN' },
        open_access: { type: 'boolean', description: 'Only open-access journals' },
        quartile: { type: 'string', enum: [...QUARTILES], description: 'Only this POSI Citation Quartile' },
      },
      required: ['query'],
      additionalProperties: false,
    },
  },
]

const oneOf = <T extends string>(list: readonly T[], v: unknown): T | undefined => list.find(x => x === v)
const year = (v: unknown): number | undefined => {
  const n = Number(v)
  return Number.isInteger(n) && n >= 1000 && n <= 2100 ? n : undefined
}

/** The model's tool call as a query, or null when it names no known tool or has no search words. */
export function parseCall(name: string, input: unknown): SearchQuery | null {
  const i = (input && typeof input === 'object' ? input : {}) as Record<string, unknown>
  const q = typeof i.query === 'string' ? i.query.replace(/\s+/g, ' ').trim().slice(0, 300) : ''
  if (!q) return null
  if (name === 'search_journals') {
    // "Q1 education": no title holds the quartile, so it is taken as the filter it was meant to be.
    const words = q.replace(/\b(?:C-)?Q[1-4]\b/gi, ' ').replace(/\s+/g, ' ').trim()
    const quartile = oneOf(QUARTILES, i.quartile) ?? oneOf(QUARTILES, /\bQ[1-4]\b/i.exec(q)?.[0].toUpperCase())
    return words ? { kind: 'journals', q: words, oa: i.open_access === true, quartile } : null
  }
  if (name !== 'search_publications') return null
  let from = year(i.from_year), to = year(i.to_year)
  if (from && to && from > to) [from, to] = [to, from]
  const issn = typeof i.journal_issn === 'string' && /^\d{4}-?\d{3}[\dXx]$/.test(i.journal_issn.trim()) ? i.journal_issn.trim() : undefined
  return { kind: 'publications', q, from, to, type: oneOf(TYPES, i.type), oa: i.open_access === true, sort: oneOf(SORTS, i.sort) ?? 'relevance', issn }
}

/** The same search on the site's own page, so that a visitor can check it and see every result. */
export function searchPath(s: SearchQuery): string {
  const p = new URLSearchParams({ q: s.q })
  if (s.kind === 'journals') {
    if (s.oa) p.set('oa', '1')
    if (s.quartile) p.set('quartile', s.quartile)
    return `/journals/?${p}`
  }
  if (s.from) p.set('from', String(s.from))
  if (s.to) p.set('to', String(s.to))
  if (s.type) p.set('type', s.type)
  if (s.oa) p.set('oa', '1')
  if (s.sort !== 'relevance') p.set('sort', s.sort)
  if (s.issn) p.set('issn', s.issn)
  return `/publications/?${p}`
}
