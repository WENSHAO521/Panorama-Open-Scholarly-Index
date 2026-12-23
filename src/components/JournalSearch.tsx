'use client'

// Search across every indexed journal by title, ISSN or OpenAlex id, over
// POSI's own journal index (no registry calls). Curated POSI records
// (Core Collection and others) are marked.

import Link from 'next/link'
import { PosiGrades } from './PosiGrades'
import { useEffect, useState, type FormEvent } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { MagnifyingGlass } from '@phosphor-icons/react/dist/ssr'
import { fits, searchJournals, type JournalHit } from '@/lib/journal-search'
import { journalHref } from '@/lib/journal-profile'
import { usePosiIssnMap, matchIssn } from '@/lib/use-posi-issn'
import { Binding } from './Binding'
import { fmt } from './db'
import type { Locale } from '@/i18n/config'
import { useLocale } from '@/i18n/LocaleProvider'
import { localizedHref } from '@/i18n/alternates'
import { fill } from '@/i18n/format'
import { text as en } from '@/i18n/pages/en/JournalSearch'
import { text as zhHans } from '@/i18n/pages/zh-Hans/JournalSearch'
import { text as zhHant } from '@/i18n/pages/zh-Hant/JournalSearch'
import { text as ko } from '@/i18n/pages/ko/JournalSearch'
import { text as fr } from '@/i18n/pages/fr/JournalSearch'
import { text as es } from '@/i18n/pages/es/JournalSearch'
import { text as ja } from '@/i18n/pages/ja/JournalSearch'

const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function JournalSearch() {
  const router = useRouter()
  const locale = useLocale()
  const w = WORDS[locale]
  const params = useSearchParams()
  const q = params.get('q') ?? ''
  // Set by links that carry conditions (the AI search assistant); a new search starts without them.
  const oa = params.get('oa') === '1'
  const quartile = /^Q[1-4]$/.test(params.get('quartile') ?? '') ? params.get('quartile') : null
  const key = `${q}|${oa}|${quartile}`
  const [draft, setDraft] = useState({ for: q, v: q })
  const value = draft.for === q ? draft.v : q
  const [result, setResult] = useState<{ key: string; hits: JournalHit[]; total: number; error?: boolean } | null>(null)
  const issnMap = usePosiIssnMap()

  useEffect(() => {
    if (!q.trim()) return
    const ctrl = new AbortController()
    searchJournals(q, Infinity, ctrl.signal)
      .then(r => { const hits = r.hits.filter(h => fits(h, { oa, quartile })); setResult({ key, hits: hits.slice(0, 50), total: hits.length }) })
      .catch(e => { if (e.name !== 'AbortError') setResult({ key, hits: [], total: 0, error: true }) })
    return () => ctrl.abort()
  }, [q, oa, quartile, key])

  function submit(e: FormEvent) {
    e.preventDefault()
    const v = value.trim()
    router.push(localizedHref(locale, v ? `/journals/?q=${encodeURIComponent(v)}` : '/journals/'), { scroll: false })
  }

  const current = result?.key === key ? result : null

  return (
    <div>
      <form onSubmit={submit} role="search" className="float-search">
        <label htmlFor="journal-q" className="sr-only">{w.label}</label>
        <MagnifyingGlass aria-hidden />
        <input id="journal-q" type="search" value={value} onChange={e => setDraft({ for: q, v: e.target.value })} placeholder={w.placeholder} />
        <button type="submit" className="btn btn-primary">{w.submit}</button>
      </form>

      {q.trim() && (
        <section aria-label={w.results} className="mt-12">
          {(oa || quartile) && (
            <p className="mb-2 text-[15px]">
              {[quartile && `C-${quartile}`, oa && w.openAccess].filter(Boolean).join(' · ')}{' '}
              <Link href={localizedHref(locale, `/journals/?q=${encodeURIComponent(q)}`)} scroll={false} className="tlink">{w.clearFilters}</Link>
            </p>
          )}
          {!current && (
            <div className="entries" aria-busy="true">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="py-6 space-y-3" style={{ borderBottom: '1px solid var(--line)' }}>
                  <div className="h-4 w-1/2 rounded-[var(--radius)] animate-pulse" style={{ background: 'var(--posi-surface-sunken)' }} />
                  <div className="h-3 w-1/3 rounded-[var(--radius)] animate-pulse" style={{ background: 'var(--posi-surface-soft)' }} />
                </div>
              ))}
            </div>
          )}
          {current?.error && <p className="text-[15px]" style={{ color: 'var(--posi-caution)' }}>{w.error}</p>}
          {current && !current.error && !current.hits.length && (
            <p className="text-[15px]" style={{ color: 'var(--muted)' }}>{fill(w.none, { q })}</p>
          )}
          {!!current?.hits.length && (
            <>
              <p className="mb-2 text-[14px]" style={{ color: 'var(--muted)' }}>
                {current.total > current.hits.length
                  ? fill(w.top, { shown: current.hits.length, total: fmt(current.total, locale) })
                  : current.total === 1 ? w.one : fill(w.many, { n: fmt(current.total, locale) })}
              </p>
              <ul className="entries">
                {current.hits.map(h => {
                  const curated = matchIssn(issnMap, [h.key])
                  return (
                    <li key={h.key} className="entry" data-cover="">
                      <Binding id={h.key} title={h.title} size="sm" />
                      <div className="min-w-0">
                        <Link href={localizedHref(locale, journalHref(h.key))} prefetch={false} className="entry__title">{h.title}</Link>
                        <p className="entry__meta">
                          {[h.publisher, `ISSN ${h.key}`, h.oa ? w.openAccess : null].filter(Boolean).map(x => <span key={x}>{x}</span>)}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[15px]" style={{ color: 'var(--muted)' }}>
                        {h.works > 0 && <span className="tnum">{fill(w.works, { n: fmt(h.works, locale) })}</span>}
                        <PosiGrades tier={curated?.k === 'core' ? 'core' : 'indexed'}
                          ajr={h.ajr} quartile={h.quartile} quartileProvisional={h.status === 'provisional'}
                          zone={h.zone} zoneStatus={h.zoneStatus ?? 'not_assigned'} locale={locale} />
                      </div>
                    </li>
                  )
                })}
              </ul>
            </>
          )}
        </section>
      )}
    </div>
  )
}
