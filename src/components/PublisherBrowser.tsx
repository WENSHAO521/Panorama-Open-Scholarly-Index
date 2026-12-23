'use client'

import Link from 'next/link'
import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import { MagnifyingGlass } from '@phosphor-icons/react/dist/ssr'
import { publisherHref, type PublisherRow } from '@/lib/publishers'
import { fmt } from './db'
import { dataUrl } from '@/lib/data-base'
import type { Locale } from '@/i18n/config'
import { useLocale } from '@/i18n/LocaleProvider'
import { localizedHref } from '@/i18n/alternates'
import { fill } from '@/i18n/format'
import { formatPercent } from '@/i18n/number'
import { text as en } from '@/i18n/pages/en/PublisherBrowser'
import { text as zhHans } from '@/i18n/pages/zh-Hans/PublisherBrowser'
import { text as zhHant } from '@/i18n/pages/zh-Hant/PublisherBrowser'
import { text as ko } from '@/i18n/pages/ko/PublisherBrowser'
import { text as fr } from '@/i18n/pages/fr/PublisherBrowser'
import { text as es } from '@/i18n/pages/es/PublisherBrowser'
import { text as ja } from '@/i18n/pages/ja/PublisherBrowser'

const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

const PAGE = 50
type Sort = 'journals' | 'name' | 'works' | 'oa'

export function PublisherBrowser({ top }: { top: PublisherRow[] }) {
  const locale = useLocale()
  const w = WORDS[locale]
  const [rows, setRows] = useState<PublisherRow[]>(top)
  const [full, setFull] = useState(false)
  const [q, setQ] = useState('')
  const [sort, setSort] = useState<Sort>('journals')
  const dq = useDeferredValue(q)

  // The first rows are rendered at build time; the full list loads in the background.
  useEffect(() => {
    fetch(dataUrl('meta/publishers.json')).then(r => r.json()).then((all: PublisherRow[]) => { setRows(all); setFull(true) }).catch(() => {})
  }, [])
  const filterKey = `${q}|${sort}`
  const [pageState, setPageState] = useState({ key: filterKey, n: 1 })
  const page = pageState.key === filterKey ? pageState.n : 1
  const tableTop = useRef<HTMLDivElement>(null)
  // Page changes return to the top of the table so the new rows are in view.
  const setPage = (f: (p: number) => number) => { setPageState({ key: filterKey, n: f(page) }); tableTop.current?.scrollIntoView({ block: 'start' }) }

  const filtered = useMemo(() => {
    const n = dq.trim().toLowerCase()
    const out = n ? rows.filter(r => r.name.toLowerCase().includes(n)) : [...rows]
    if (sort === 'name') out.sort((a, b) => a.name.localeCompare(b.name))
    else if (sort === 'works') out.sort((a, b) => b.works - a.works)
    else if (sort === 'oa') out.sort((a, b) => b.oa / b.n - a.oa / a.n || b.n - a.n)
    else out.sort((a, b) => b.n - a.n)
    return out
  }, [rows, dq, sort])

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE))
  const shown = filtered.slice((page - 1) * PAGE, page * PAGE)

  return (
    <div>
      <div className="float-search">
        <MagnifyingGlass aria-hidden />
        <label htmlFor="pub-search" className="sr-only">{w.filter}</label>
        <input id="pub-search" type="search" value={q} onChange={e => setQ(e.target.value)} placeholder={w.placeholder} />
        <label htmlFor="pub-sort" className="sr-only">{w.sort}</label>
        <select id="pub-sort" value={sort} onChange={e => setSort(e.target.value as Sort)}>
          {(['journals', 'works', 'oa', 'name'] as const).map(k => <option key={k} value={k}>{w.sorts[k]}</option>)}
        </select>
      </div>

      <p className="result-count mt-10 mb-4" aria-live="polite">
        <b>{fmt(filtered.length, locale)}</b>{' '}{w.count}
        {!full && <span style={{ color: 'var(--posi-faint)' }}>{w.loading}</span>}
      </p>

      <div ref={tableTop} className="ledger-scroll" style={{ scrollMarginTop: 88 }}>
        <table className="ledger ledger--stack ledger--three min-w-[720px]">
          <thead>
            <tr>
              <th>{w.cols.publisher}</th>
              <th className="num">{w.cols.journals}</th>
              <th className="num">{w.cols.core}</th>
              <th className="num">{w.cols.oa}</th>
              <th className="num">{w.cols.doaj}</th>
              <th className="num">{w.cols.works}</th>
            </tr>
          </thead>
          <tbody>
            {shown.map(r => (
              <tr key={r.slug}>
                <td className="max-w-[360px]">
                  <Link href={localizedHref(locale, publisherHref(r))} prefetch={false} className="name">{r.name}</Link>
                </td>
                <td data-l={w.cols.journals} className="num">{fmt(r.n, locale)}</td>
                <td data-l={w.cols.core} className="num" style={{ color: r.core ? 'var(--ink)' : 'var(--posi-faint)' }}>{fmt(r.core, locale)}</td>
                <td data-l={w.cols.oa} className="num">{formatPercent(locale, (r.oa / r.n) * 100)}</td>
                <td data-l={w.cols.doaj} className="num" style={{ color: r.doaj ? 'var(--ink)' : 'var(--posi-faint)' }}>{fmt(r.doaj, locale)}</td>
                <td data-l={w.cols.works} className="num" style={{ color: 'var(--muted)' }}>{fmt(r.works, locale)}</td>
              </tr>
            ))}
            {!shown.length && (
              <tr><td colSpan={6} className="empty">{w.none}</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {pages > 1 && (
        <nav aria-label={w.pagination} className="pager">
          <button type="button" className="btn btn-sm" disabled={page === 1} onClick={() => setPage(p => p - 1)}>{w.previous}</button>
          <span>{fill(w.page, { page, pages: fmt(pages, locale) })}</span>
          <button type="button" className="btn btn-sm" disabled={page === pages} onClick={() => setPage(p => p + 1)}>{w.next}</button>
        </nav>
      )}
    </div>
  )
}
