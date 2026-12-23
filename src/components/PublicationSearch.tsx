'use client'

// Publication search over OpenAlex, run from the browser. All state lives in
// the URL so every result page is shareable and bookmarkable.

import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { CaretLeft, CaretRight, DownloadSimple, MagnifyingGlass, Funnel, Sparkle, X } from '@phosphor-icons/react/dist/ssr'
import { openalexTotals } from '@/lib/openalex-totals'
import { searchWorks, typeFacets, openalexBlockedUntil, toBibtexList, toRis, toCsvRows, toCslJson, download, TYPE_LABEL, type WorkQuery, type WorkPage, type SortKey, type Facet, type JournalTotal, journalWorksTotal, RegistryError } from '@/lib/openalex'
import type { ProviderErrorKind } from '@/lib/scholarly-api/errors'
import { Note, fmt } from './db'
import { usePosiIssnMap, matchIssn } from '@/lib/use-posi-issn'
import { WorkItem } from './WorkItem'
import { openAssistant } from '@/lib/assistant/open'
import { scholarSearchUrl } from '@/lib/scholar-link'
import { recordHistory, saveSearch } from '@/lib/workspace'
import type { Locale } from '@/i18n/config'
import { useLocale } from '@/i18n/LocaleProvider'
import { localizedHref } from '@/i18n/alternates'
import { fill } from '@/i18n/format'
import { text as en } from '@/i18n/pages/en/PublicationSearch'
import { text as zhHans } from '@/i18n/pages/zh-Hans/PublicationSearch'
import { text as zhHant } from '@/i18n/pages/zh-Hant/PublicationSearch'
import { text as ko } from '@/i18n/pages/ko/PublicationSearch'
import { text as fr } from '@/i18n/pages/fr/PublicationSearch'
import { text as es } from '@/i18n/pages/es/PublicationSearch'
import { text as ja } from '@/i18n/pages/ja/PublicationSearch'

const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

const PER_PAGE = 20
const MAX_PAGE = 500 // OpenAlex basic paging stops at 10,000 results

function isoDaysAgo(days: number) {
  const d = new Date(Date.now() - days * 86400000)
  return d.toISOString().slice(0, 10)
}

const PRESETS = [
  { key: '7d', from: () => isoDaysAgo(7) },
  { key: '30d', from: () => isoDaysAgo(30) },
  { key: '1y', from: () => isoDaysAgo(365) },
  { key: '5y', from: () => `${new Date().getFullYear() - 5}-01-01` },
]

// Why the results below did not come from OpenAlex, in a few words. A spent request limit is not reported (see below).
function openalexDown(t: typeof en, why?: ProviderErrorKind): string {
  if (why === 'timeout') return t.down.timeout
  if (why === 'unreachable') return t.down.unreachable
  return t.down.other
}

const VIA_NAME = { crossref: 'Crossref', datacite: 'DataCite', zenodo: 'Zenodo' }

type Status = { kind: 'idle' } | { kind: 'loading' } | { kind: 'error'; message: string; why?: ProviderErrorKind } | ({ kind: 'ok' } & WorkPage)

export function PublicationSearch() {
  const router = useRouter()
  const sp = useSearchParams()
  const locale = useLocale()
  const t = WORDS[locale]

  const q = sp.get('q') ?? ''
  const page = Math.min(MAX_PAGE, Math.max(1, Number(sp.get('page')) || 1))
  const sort = (sp.get('sort') as SortKey) || 'relevance'
  const preset = sp.get('range') ?? ''
  const fromYear = sp.get('from') ?? ''
  const toYear = sp.get('to') ?? ''
  const types = useMemo(() => sp.get('type')?.split(',').filter(Boolean) ?? [], [sp])
  const oa = sp.get('oa') === '1'
  const issn = sp.get('issn') ?? ''
  const expand = sp.get('expand') === '1'

  // Drafts follow the URL until the user edits them (derived, not synced by an effect).
  const [draftState, setDraftState] = useState({ for: q, v: q })
  const draft = draftState.for === q ? draftState.v : q
  const setDraft = (v: string) => setDraftState({ for: q, v })
  const yearKey = `${fromYear}|${toYear}`
  const [yearState, setYearState] = useState({ for: yearKey, v: { from: fromYear, to: toYear } })
  const yearDraft = yearState.for === yearKey ? yearState.v : { from: fromYear, to: toYear }
  const setYearDraft = (f: (d: { from: string; to: string }) => { from: string; to: string }) => setYearState({ for: yearKey, v: f(yearDraft) })
  const [filtersOpen, setFiltersOpen] = useState(false)
  const issnMap = usePosiIssnMap()


  const query: WorkQuery = useMemo(() => {
    const p = PRESETS.find(x => x.key === preset)
    // A range typed the wrong way round ("2024" to "2020") is read the right way round.
    const [y0, y1] = fromYear && toYear && fromYear > toYear ? [toYear, fromYear] : [fromYear, toYear]
    return {
      q, page, perPage: PER_PAGE, sort,
      from: p ? p.from() : y0 ? `${y0}-01-01` : undefined,
      to: !p && y1 ? `${y1}-12-31` : undefined,
      type: types, oa, issn: issn || undefined,
    }
  }, [q, page, sort, preset, fromYear, toYear, types, oa, issn])

  // Results and facets are keyed by the query they answer; anything else reads as loading.
  const queryKey = JSON.stringify(query)
  const [res, setRes] = useState<{ key: string; status: Status } | null>(null)
  const [attempt, setAttempt] = useState(0)
  const [fac, setFac] = useState<{ key: string; facets: Facet[] } | null>(null)
  const status: Status = res?.key === queryKey ? res.status : { kind: 'loading' }
  // OpenAlex cannot answer and nothing narrows the query: keep OpenAlex's own total and type counts (a weekly snapshot)
  // rather than showing Crossref's.
  const totals = openalexTotals()
  const unnarrowed = !q && !preset && !fromYear && !toYear && !types.length && !oa && !issn
  const snapshot = status.kind === 'ok' && status.via && unnarrowed && totals ? totals : null
  const limited = status.kind === 'ok' && !!status.via && (status.viaWhy === 'rate-limited' || !!openalexBlockedUntil())
  const facets = snapshot ? snapshot.types : fac?.key === queryKey ? fac.facets : null

  useEffect(() => {
    const ctrl = new AbortController()
    searchWorks(query, ctrl.signal)
      .then(r => {
        setRes({ key: queryKey, status: { kind: 'ok', ...r } })
        r.late?.then(page => { if (!ctrl.signal.aborted) setRes({ key: queryKey, status: { kind: 'ok', ...page } }) }).catch(() => {})
        // The type counts come from OpenAlex too: when it just failed, asking again only spends its request budget.
        if (r.via) { setFac({ key: queryKey, facets: [] }); return }
        typeFacets(query, ctrl.signal).then(f => setFac({ key: queryKey, facets: f })).catch(e => { if (e.name !== 'AbortError') setFac({ key: queryKey, facets: [] }) })
      })
      .catch(e => { if (e.name !== 'AbortError') setRes({ key: queryKey, status: { kind: 'error', message: String(e.message || e), why: e instanceof RegistryError ? e.kind : undefined } }) })
    return () => ctrl.abort()
  }, [query, queryKey, attempt])

  // The journal's merged total, asked once per journal (answers are cached, and shared with the journal page).
  const [merged, setMerged] = useState<{ issn: string; total: JournalTotal | null } | null>(null)
  useEffect(() => {
    if (!issn) return
    const ctrl = new AbortController()
    journalWorksTotal(issn, ctrl.signal)
      .then(total => setMerged({ issn, total }))
      .catch(e => { if (e.name !== 'AbortError') setMerged({ issn, total: null }) })
    return () => ctrl.abort()
  }, [issn, attempt])

  // A successful search is recorded in the local workspace history (IndexedDB only).
  const okKey = status.kind === 'ok' ? queryKey : null
  useEffect(() => {
    if (!okKey || !sp.toString()) return
    recordHistory(sp.toString(), q).catch(() => { /* storage unavailable: history is best-effort */ })
  }, [okKey, sp, q])

  const [savedFor, setSavedFor] = useState<string | null>(null)
  const [failedFor, setFailedFor] = useState<string | null>(null)
  const searchSaved = savedFor !== null && savedFor === sp.toString()
  const searchSaveFailed = failedFor !== null && failedFor === sp.toString()
  async function onSaveSearch() {
    try {
      await saveSearch(q || sp.toString(), sp.toString())
      setSavedFor(sp.toString())
      setFailedFor(null)
    } catch {
      setFailedFor(sp.toString())
    }
  }

  function update(patch: Record<string, string | null>, resetPage = true) {
    const n = new URLSearchParams(sp.toString())
    for (const [k, v] of Object.entries(patch)) { if (v === null || v === '') n.delete(k); else n.set(k, v) }
    if (resetPage) n.delete('page')
    router.push(localizedHref(locale, `/publications/?${n}`), { scroll: resetPage ? false : true })
  }

  function submit(e: FormEvent) { e.preventDefault(); update({ q: draft.trim() }) }

  function toggleType(t: string) {
    const next = types.includes(t) ? types.filter(x => x !== t) : [...types, t]
    update({ type: next.join(',') })
  }

  const activeFilters = (preset ? 1 : 0) + (fromYear || toYear ? 1 : 0) + types.length + (oa ? 1 : 0) + (issn ? 1 : 0)
  const results = status.kind === 'ok' ? status.results : []
  // A journal's listing with nothing narrowing it shows the journal's total with every registry merged, the figure
  // the journal page shows (journalWorksTotal); the registries' live totals still decide how many pages there are.
  const wholeJournal = status.kind === 'ok' && !!issn && !q && !preset && !fromYear && !toYear && !types.length && !oa
  const journalTotal = wholeJournal && status.kind === 'ok' ? (merged?.issn === issn && merged.total ? merged.total.total : status.journalCount ?? null) : null
  const count = snapshot ? snapshot.works : journalTotal ?? (status.kind === 'ok' ? status.count : null)
  const list = (names: string[]) => names.length > 1 ? `${names.slice(0, -1).join(t.listSep)}${t.and}${names[names.length - 1]}` : names.join('')
  const pageable = status.kind === 'ok' ? Math.max(count ?? 0, status.count) : count
  const lastPage = pageable !== null ? Math.min(MAX_PAGE, Math.max(1, Math.ceil(pageable / PER_PAGE))) : page
  // Selected types stay listed (and can be cleared) even when the type counts are missing or rank them lower.
  const typeOptions = facets === null ? null : [...facets.slice(0, 10), ...types.filter(k => !facets.slice(0, 10).some(f => f.key === k)).map(k => facets.find(f => f.key === k) ?? { key: k, label: k, count: null })]

  const filterPanel = (
    <div className="space-y-6 text-[15px]">
      <div className="flex items-center justify-between">
        <h2 className="h3">{t.filters}</h2>
        {activeFilters > 0 && (
          <button type="button" className="tlink text-[14px]" onClick={() => update({ range: null, from: null, to: null, type: null, oa: null, issn: null })}>
            {t.clearAll}
          </button>
        )}
      </div>

      <fieldset>
        <legend>{t.published}</legend>
        <div className="space-y-1.5">
          {PRESETS.map(p => (
            <label key={p.key} className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="range" checked={preset === p.key} onChange={() => update({ range: p.key, from: null, to: null })} />
              {t.presets[p.key]}
            </label>
          ))}
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="radio" name="range" checked={!preset} onChange={() => update({ range: null })} />
            {t.anyTime}
          </label>
        </div>
        <form
          className="mt-3 grid grid-cols-[1fr_1fr_auto] gap-2 items-end"
          onSubmit={e => { e.preventDefault(); update({ range: null, from: yearDraft.from, to: yearDraft.to }) }}
        >
          <div className="flex flex-col gap-1">
            <label htmlFor="yf" className="text-[14px]" style={{ color: 'var(--muted)' }}>{t.fromYear}</label>
            <input id="yf" inputMode="numeric" pattern="[0-9]{4}" className="input input-sm" value={yearDraft.from} onChange={e => setYearDraft(d => ({ ...d, from: e.target.value }))} />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="yt" className="text-[14px]" style={{ color: 'var(--muted)' }}>{t.toYear}</label>
            <input id="yt" inputMode="numeric" pattern="[0-9]{4}" className="input input-sm" value={yearDraft.to} onChange={e => setYearDraft(d => ({ ...d, to: e.target.value }))} />
          </div>
          <button type="submit" className="btn h-10 min-h-10 px-4">{t.apply}</button>
        </form>
      </fieldset>

      <fieldset>
        <legend>{t.access}</legend>
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" checked={oa} onChange={() => update({ oa: oa ? null : '1' })} />
          {t.oaOnly}
        </label>
      </fieldset>

      {typeOptions?.length !== 0 && <fieldset>
        <legend>{t.type}</legend>
        {typeOptions === null ? (
          <div className="space-y-2" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => <div key={i} className="h-3.5 rounded-[var(--radius)] animate-pulse" style={{ background: 'var(--posi-surface-sunken)', width: `${80 - i * 10}%` }} />)}
          </div>
        ) : (
          <ul className="space-y-1.5">
            {typeOptions.map(f => (
              <li key={f.key}>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={types.includes(f.key)} onChange={() => toggleType(f.key)} />
                  <span className="flex-1">{t.types?.[f.key] ?? TYPE_LABEL[f.key] ?? f.label}</span>
                  {f.count !== null && <span className="font-mono text-[13px] tnum" style={{ color: 'var(--posi-faint)' }}>{fmt(f.count, locale)}</span>}
                </label>
              </li>
            ))}
          </ul>
        )}
      </fieldset>}

      {issn && (
        <div className="callout">
          {t.issnLimit}<span className="font-mono">{issn}</span>{t.issnEnd}{' '}
          <button type="button" className="tlink" onClick={() => update({ issn: null })}>{t.remove}</button>
        </div>
      )}

      <p className="text-[13px] leading-relaxed" style={{ color: 'var(--posi-faint)' }}>
        {t.source}
      </p>
    </div>
  )

  return (
    <div>
      <form onSubmit={submit} role="search" className="float-search">
        <MagnifyingGlass aria-hidden />
        <label htmlFor="pub-q" className="sr-only">{t.label}</label>
        <input id="pub-q" type="search" value={draft} onChange={e => setDraft(e.target.value)} placeholder={t.placeholder} />
        <button type="submit" className="btn btn-primary">{t.submit}</button>
      </form>

      <div className="mt-14 grid gap-x-16 gap-y-8 lg:grid-cols-[232px_minmax(0,1fr)]">
        <aside className="filters hidden lg:block">{filterPanel}</aside>

        <section aria-label={t.results} className="min-w-0">
          <div className="flex flex-wrap items-center gap-3 pb-5">
            <button type="button" className="btn lg:hidden" onClick={() => setFiltersOpen(o => !o)} aria-expanded={filtersOpen}>
              {filtersOpen ? <X className="h-4 w-4" /> : <Funnel className="h-4 w-4" />} {t.filters}{activeFilters ? fill(t.filtersCount, { n: activeFilters }) : ''}
            </button>
            <p className="result-count" aria-live="polite">
              {count === null
                ? status.kind === 'error' ? t.failed : t.searching
                : <><b>{fmt(count, locale)}</b>{' '}{t.publications.trim()}</>}
            </p>
            <div className="ml-auto flex flex-wrap items-center gap-2">
              <label className="flex items-center gap-2 text-[14px] cursor-pointer" style={{ color: 'var(--ink-2)' }}>
                <input type="checkbox" checked={expand} onChange={() => update({ expand: expand ? null : '1' }, false)} />
                {t.abstracts}
              </label>
              <label htmlFor="sort" className="sr-only">{t.sort}</label>
              <select id="sort" value={sort} onChange={e => update({ sort: e.target.value === 'relevance' ? null : e.target.value })} className="input input-sm">
                <option value="relevance">{t.sorts.relevance}</option>
                <option value="newest">{t.sorts.newest}</option>
                <option value="cited">{t.sorts.cited}</option>
              </select>
              <button type="button" className="btn btn-sm" disabled={!sp.toString() || searchSaved} onClick={onSaveSearch}>
                {searchSaved ? t.searchSaved : searchSaveFailed ? t.searchSaveFailed : t.saveSearch}
              </button>
              <button type="button" className="btn btn-sm" disabled={!results.length} onClick={() => openAssistant({ q: q.trim(), works: results })}>
                <Sparkle className="h-4 w-4" /> {t.aiReview}
              </button>
              <details className="relative" onKeyDown={e => { if (e.key === 'Escape') (e.currentTarget as HTMLDetailsElement).open = false }}>
                <summary className="btn btn-sm list-none cursor-pointer"><DownloadSimple className="h-4 w-4" /> {t.export}</summary>
                <div className="absolute right-0 mt-1 z-20 menu w-48">
                  {[
                    ['CSV', () => download('posi-publications.csv', toCsvRows(results), 'text/csv')],
                    ['BibTeX', () => download('posi-publications.bib', toBibtexList(results), 'application/x-bibtex')],
                    ['RIS', () => download('posi-publications.ris', results.map(toRis).join('\n'), 'application/x-research-info-systems')],
                    ['CSL-JSON', () => download('posi-publications.json', toCslJson(results), 'application/json')],
                  ].map(([label, fn]) => (
                    <button key={label as string} type="button" disabled={!results.length} onClick={e => { (fn as () => void)(); e.currentTarget.closest('details')?.removeAttribute('open') }}>
                      {fill(t.thisPage, { format: label as string })}
                    </button>
                  ))}
                </div>
              </details>
            </div>
          </div>

          {filtersOpen && <div className="filters lg:hidden mb-8">{filterPanel}</div>}

          {q.trim() && (
            <p className="mb-3 text-[14px]">
              <a href={scholarSearchUrl(q)} target="_blank" rel="noopener noreferrer" className="tlink">{t.scholar}</a>
            </p>
          )}

          {status.kind === 'loading' && (
            <div aria-hidden="true" className="entries">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="py-6 space-y-3" style={{ borderBottom: '1px solid var(--line)' }}>
                  <div className="h-3 w-40 rounded-[var(--radius)] animate-pulse" style={{ background: 'var(--posi-surface-sunken)' }} />
                  <div className="h-4 w-4/5 rounded-[var(--radius)] animate-pulse" style={{ background: 'var(--posi-surface-sunken)' }} />
                  <div className="h-3 w-3/5 rounded-[var(--radius)] animate-pulse" style={{ background: 'var(--posi-surface-soft)' }} />
                  <div className="h-3 w-2/5 rounded-[var(--radius)] animate-pulse" style={{ background: 'var(--posi-surface-soft)' }} />
                </div>
              ))}
            </div>
          )}

          {status.kind === 'error' && (
            <div className="callout callout--warn">
              <p className="font-medium">{t.unavailable}</p>
              <p className="mt-1 text-[15px]" style={{ color: 'var(--muted)' }}>
                {status.why === 'rate-limited'
                  ? t.errRate
                  : status.why === 'timeout'
                    ? t.errTimeout
                    : status.why === 'unreachable'
                      ? t.errUnreachable
                      : fill(t.errOther, { message: status.message })}
              </p>
              <button type="button" className="btn btn-sm mt-4" onClick={() => { setRes(null); setAttempt(a => a + 1) }}>{t.again}</button>
            </div>
          )}

          {/* A spent OpenAlex request limit is routine: the other registries answer, and only the source is named. */}
          {status.kind === 'ok' && status.via && limited && (!status.sources?.length || snapshot?.fetched_at) && (
            <p className="mt-2 mb-3 text-[14px]" style={{ color: 'var(--muted)' }}>
              {!status.sources?.length && fill(t.from, { source: VIA_NAME[status.via] })}
              {snapshot?.fetched_at && fill(t.totalsAsOf, { date: snapshot.fetched_at })}
            </p>
          )}

          {status.kind === 'ok' && status.via && !limited && (
            <div className="mt-2 mb-3">
              <Note>
                {fill(t.via, { source: VIA_NAME[status.via], why: openalexDown(t, status.viaWhy) })}
                {snapshot?.fetched_at && fill(t.totalsAsOf, { date: snapshot.fetched_at })}{' '}
                <button type="button" className="tlink" onClick={() => { setRes(null); setAttempt(a => a + 1) }}>{t.retry}</button>
              </Note>
            </div>
          )}

          {status.kind === 'ok' && !!status.sources && (status.sources.filter(s => !s.failed).length > 1 || status.sources.some(s => s.failed)) && (
            <p className="mt-2 mb-3 text-[14px]" style={{ color: 'var(--muted)' }}>
              {fill(t.merged, { names: list(status.sources.filter(s => !s.failed && !s.pending).map(s => s.source)) })}
              {status.sources.some(s => s.pending) && fill(t.waiting, { names: list(status.sources.filter(s => s.pending).map(s => s.source)) })}
              {status.sources.some(s => s.failed) && fill(t.noAnswer, { names: list(status.sources.filter(s => s.failed).map(s => s.source)) })}
            </p>
          )}

          {status.kind === 'ok' && !results.length && (
            <div className="empty">
              {page > 1 && pageable ? (
                <>
                  <p className="font-medium">{fill(t.beyond, { page })}</p>
                  <button type="button" className="btn btn-sm mt-4" onClick={() => update({ page: null }, false)}>{t.firstPage}</button>
                </>
              ) : (
                <>
                  <p className="font-medium">{t.none}</p>
                  <p className="mt-1 text-[15px]" style={{ color: 'var(--muted)' }}>{t.noneHint}</p>
                </>
              )}
            </div>
          )}

          {status.kind === 'ok' && !!results.length && <h2 className="sr-only">{t.results}</h2>}
          {status.kind === 'ok' && !!results.length && <ul className="entries">{results.map(w => (
            <WorkItem
              key={w.id}
              w={w}
              expand={expand}
              posi={matchIssn(issnMap, w.primary_location?.source?.issn ?? (w.primary_location?.source?.issn_l ? [w.primary_location.source.issn_l] : null))}
            />
          ))}</ul>}

          {status.kind === 'ok' && (pageable! > PER_PAGE || page > 1) && (
            <nav aria-label={t.pagination} className="pager">
              <button type="button" className="btn btn-sm" disabled={page <= 1} onClick={() => update({ page: String(page - 1) }, false)}>
                <CaretLeft className="h-4 w-4" /> {t.previous}
              </button>
              <span className="whitespace-nowrap">
                {fill(t.page, { page, pages: fmt(lastPage, locale) })}
              </span>
              <button type="button" className="btn btn-sm" disabled={page >= lastPage} onClick={() => update({ page: String(page + 1) }, false)}>
                {t.next} <CaretRight className="h-4 w-4" />
              </button>
            </nav>
          )}
        </section>
      </div>
    </div>
  )
}
