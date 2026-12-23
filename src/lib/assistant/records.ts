// Runs the assistant's searches with the site's own search code and keeps every record found, under a reference the
// model can point to. The page draws records from this book only, never from the model's text.

import { abstractOf, doiOf, searchWorks, type Work } from '@/lib/openalex'
import { fits, searchJournals, type JournalHit } from '@/lib/journal-search'
import { getJournalProfile, type JournalProfile } from '@/lib/journal-profile'
import { ACCESS_TEXT, findAccess, type Access } from './access'
import type { SearchQuery } from './tools'

const PER_SEARCH = 10

export type Found =
  | { ref: string; kind: 'work'; work: Work; grades: JournalProfile['ev'] | null; journalKey: string | null; access: Access }
  | { ref: string; kind: 'journal'; journal: JournalHit }

/** A record before it has its reference. */
type Entry = Found extends infer F ? F extends Found ? Omit<F, 'ref'> : never : never

const gradeText = (q?: string | null, qStatus?: string | null, zone?: number | null, zoneStatus?: string | null, ajr?: string | null) => [
  ajr && `AJR ${ajr}`,
  q && `Citation Quartile ${q}${qStatus === 'provisional' ? ' (provisional)' : ''}`,
  zone && zoneStatus !== 'not_assigned' && `POSI Zone ${zone}${zoneStatus === 'provisional' ? ' (provisional)' : ''}`,
].filter(Boolean).join(', ') || 'none'

export class RecordBook {
  private byKey = new Map<string, Found>()
  readonly byRef = new Map<string, Found>()
  readonly dois = new Set<string>()

  private add(key: string, entry: Entry): Found {
    const held = this.byKey.get(key)
    if (held) return held
    const found = { ...entry, ref: `R${this.byRef.size + 1}` } as Found
    this.byKey.set(key, found)
    this.byRef.set(found.ref, found)
    return found
  }

  async search(s: SearchQuery, signal: AbortSignal): Promise<string> {
    return s.kind === 'journals' ? this.journals(s, signal) : this.publications(s, signal)
  }

  private async publications(s: Extract<SearchQuery, { kind: 'publications' }>, signal: AbortSignal): Promise<string> {
    const first = await searchWorks({
      q: s.q, page: 1, perPage: PER_SEARCH, sort: s.sort, oa: s.oa, issn: s.issn,
      from: s.from ? `${s.from}-01-01` : undefined, to: s.to ? `${s.to}-12-31` : undefined, type: s.type ? [s.type] : [],
    }, signal)
    // The slower registries may hold the only match; `late` settles once each has answered or given up.
    const page = await (first.late ?? first)
    signal.throwIfAborted()
    if (!page.results.length) return 'No publications found.'
    const works = page.results.slice(0, PER_SEARCH)
    return `${page.count} publications match; the first ${works.length}:\n\n${await this.describe(works, signal)}`
  }

  /** Puts publications in the book and describes them for the model. */
  async describe(works: Work[], signal: AbortSignal): Promise<string> {
    const profiles = await Promise.all(works.map(w => {
      const src = w.primary_location?.source
      const issn = src?.issn_l ?? src?.issn?.[0]
      // Grades are an extra: a journal file that does not load must not lose the publication.
      return issn ? getJournalProfile(issn, signal).catch(() => null) : null
    }))
    const access = await Promise.all(works.map(w => findAccess(w, doiOf(w), signal)))
    const lines = works.map((work, i) => {
      const doi = doiOf(work)
      if (doi) this.dois.add(doi.toLowerCase())
      const ev = profiles[i]?.ev ?? null
      const { ref } = this.add(`w:${(doi ?? work.id).toLowerCase()}`, { kind: 'work', work, grades: ev, journalKey: profiles[i]?.k ?? null, access: access[i] })
      const names = work.authorships.map(a => a.author.display_name)
      return [
        `[${ref}] ${work.title ?? 'Untitled'}`,
        `Authors: ${names.slice(0, 3).join(', ') || 'not given'}${names.length > 3 ? ' and others' : ''}`,
        `Year: ${work.publication_year ?? 'not given'}; type: ${work.type ?? 'not given'}; journal or source: ${work.primary_location?.source?.display_name ?? 'not given'}; citations: ${work.cited_by_count}${work.is_retracted ? '; RETRACTED' : ''}`,
        `Access to the article: ${ACCESS_TEXT[access[i]]}`,
        `POSI grades of the journal: ${gradeText(ev?.q, ev?.st, ev?.z, ev?.zs, ev?.ajr?.[0])}`,
        `Abstract: ${abstractOf(work)?.slice(0, 1200) ?? 'not available'}`,
      ].join('\n')
    })
    return lines.join('\n\n')
  }

  private async journals(s: Extract<SearchQuery, { kind: 'journals' }>, signal: AbortSignal): Promise<string> {
    const { hits, total } = await searchJournals(s.q, Infinity, signal)
    const fit = hits.filter(h => fits(h, s))
    if (!fit.length) return total ? `${total} journals have these title words, but none meets the other conditions.` : 'No journal has all these words in its title.'
    const lines = fit.slice(0, PER_SEARCH).map(journal => {
      const { ref } = this.add(`j:${journal.key}`, { kind: 'journal', journal })
      return `[${ref}] ${journal.title}; ISSN ${journal.key}; publisher: ${journal.publisher ?? 'not given'}; works: ${journal.works}; fully open access: ${journal.oa ? 'yes' : 'not on record (it may still be open, hybrid or subscription)'}; POSI grades: ${gradeText(journal.quartile, journal.status, journal.zone, journal.zoneStatus, journal.ajr)}`
    })
    return `${fit.length} journals match; the first ${lines.length}:\n${lines.join('\n')}`
  }
}
