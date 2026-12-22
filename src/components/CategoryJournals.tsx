'use client'

// All journals in one subject category, loaded from the static directory
// files (/data/journals/<category>.json, or per-letter parts for very large
// groups). Filter, sort, page and export in the browser.

import Link from 'next/link'
import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { DownloadSimple, MagnifyingGlass } from '@phosphor-icons/react/dist/ssr'
import type { DirRecord } from '@/lib/global-journals'
import { fmt } from './db'
import { dataUrl } from '@/lib/data-base'
import { csvCell } from '@/lib/csv'
import { useLocale } from '@/i18n/LocaleProvider'
import { localizedHref } from '@/i18n/alternates'
import { fill } from '@/i18n/format'
import { countryNameIn } from '@/i18n/places'

const PAGE = 50
type Sort = 'title' | 'works'

const en = {
  byLetter: 'By first letter', filter: 'Filter journals', placeholder: 'Filter by title, publisher or ISSN',
  oa: 'Open access', doaj: 'In DOAJ', coreOnly: 'Core only', sort: 'Sort', mostWorks: 'Most works', titleAz: 'Title A to Z',
  count: ' journals', startingWith: ' starting with {letter}', digit: 'a digit or symbol', ofTotal: ' (of {total} in this category)',
  loadFailed: 'The journal list could not be loaded.', loading: 'Loading journals',
  cols: { journal: 'Journal', issn: 'ISSN', country: 'Country', works: 'Works', access: 'Access', status: 'Status' },
  core: 'Core', indexed: 'Indexed', none: 'No journal matches these filters.',
  pagination: 'Pagination', previous: 'Previous', next: 'Next', page: 'page {page} of {pages}',
}
const WORDS: Record<'en' | 'zh-Hans', typeof en> = {
  en,
  'zh-Hans': {
    byLetter: '按首字母', filter: '筛选期刊', placeholder: '按刊名、出版商或 ISSN 筛选',
    oa: '开放获取', doaj: '已收录于 DOAJ', coreOnly: '仅核心合集', sort: '排序', mostWorks: '发文量最多', titleAz: '刊名 A–Z',
    count: ' 种期刊', startingWith: '（首字母 {letter}）', digit: '数字或符号', ofTotal: '，本类别共 {total} 种',
    loadFailed: '期刊列表未能加载。', loading: '正在加载期刊',
    cols: { journal: '期刊', issn: 'ISSN', country: '国家/地区', works: '发文量', access: '获取方式', status: '状态' },
    core: '核心合集', indexed: '已收录', none: '没有符合筛选条件的期刊。',
    pagination: '分页', previous: '上一页', next: '下一页', page: '第 {page} 页，共 {pages} 页',
  },
}

function csv(rows: DirRecord[]) {
  const cell = csvCell
  return ['id,title,publisher,issn,country,open_access,doaj,works,status',
    ...rows.map(r => [r.id, r.t, r.p, r.i.join(' '), r.co, r.oa, r.dj, r.w, r.core ? 'core' : 'indexed'].map(cell).join(','))].join('\n')
}

export function CategoryJournals({ code, files, total }: { code: string; files: string[]; total: number }) {
  const locale = useLocale()
  const t = WORDS[locale]
  const params = useSearchParams()
  const split = files.length > 1
  const letters = files.map(f => f.replace(/^.*--/, '').replace('.json', ''))
  const [letter, setLetter] = useState(letters[0])
  const file = split ? `${code}--${letter}.json` : files[0]

  const [data, setData] = useState<{ file: string; rows: DirRecord[] } | { file: string; error: true } | null>(null)
  const [q, setQ] = useState('')
  const dq = useDeferredValue(q)
  const [oa, setOa] = useState(params.get('oa') === '1')
  const [doaj, setDoaj] = useState(false)
  const [coreOnly, setCoreOnly] = useState(false)
  const [sort, setSort] = useState<Sort>('works')
  const key = `${file}|${q}|${oa}|${doaj}|${coreOnly}|${sort}`
  const [pageState, setPageState] = useState({ key, n: 1 })
  const page = pageState.key === key ? pageState.n : 1
  const tableTop = useRef<HTMLDivElement>(null)
  // Page changes return to the top of the table so the new rows are in view.
  const goTo = (n: number) => { setPageState({ key, n }); tableTop.current?.scrollIntoView({ block: 'start' }) }

  useEffect(() => {
    const ctrl = new AbortController()
    fetch(dataUrl(`journals/${file}`), { signal: ctrl.signal })
      .then(r => { if (!r.ok) throw new Error(); return r.json() })
      .then((rows: DirRecord[]) => setData({ file, rows }))
      .catch(e => { if (e.name !== 'AbortError') setData({ file, error: true }) })
    return () => ctrl.abort()
  }, [file])

  const current = data?.file === file ? data : null
  const rows = current && 'rows' in current ? current.rows : null

  const filtered = useMemo(() => {
    if (!rows) return []
    const n = dq.trim().toLowerCase()
    const out = rows.filter(r =>
      (!oa || r.oa) && (!doaj || r.dj) && (!coreOnly || r.core) &&
      (!n || r.t.toLowerCase().includes(n) || (r.p ?? '').toLowerCase().includes(n) || r.i.some(i => i.includes(n.toUpperCase()))))
    if (sort === 'works') out.sort((a, b) => (b.w ?? -1) - (a.w ?? -1))
    return out
  }, [rows, dq, oa, doaj, coreOnly, sort])

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE))
  const shown = filtered.slice((page - 1) * PAGE, page * PAGE)

  function download() {
    const u = URL.createObjectURL(new Blob([csv(filtered)], { type: 'text/csv' }))
    const a = document.createElement('a'); a.href = u; a.download = `posi-journals-${code}${split ? `-${letter}` : ''}.csv`; a.click()
    setTimeout(() => URL.revokeObjectURL(u), 1000)
  }

  return (
    <div>
      <div className="float-search">
        <MagnifyingGlass aria-hidden />
        <label htmlFor="cat-q" className="sr-only">{t.filter}</label>
        <input id="cat-q" type="search" value={q} onChange={e => setQ(e.target.value)} placeholder={t.placeholder} />
        <label htmlFor="cat-sort" className="sr-only">{t.sort}</label>
        <select id="cat-sort" value={sort} onChange={e => setSort(e.target.value as Sort)}>
          <option value="works">{t.mostWorks}</option>
          <option value="title">{t.titleAz}</option>
        </select>
      </div>

      {split && (
        <nav aria-label={t.byLetter} className="letters">
          {letters.map(l => (
            <button key={l} type="button" onClick={() => setLetter(l)} aria-pressed={letter === l}>{l === '0' ? '#' : l}</button>
          ))}
        </nav>
      )}

      <div className="toolbar">
        <div className="toggles">
          {([[t.oa, oa, setOa], [t.doaj, doaj, setDoaj], [t.coreOnly, coreOnly, setCoreOnly]] as const).map(([label, val, set]) => (
            <label key={label}><input type="checkbox" checked={val} onChange={() => set(!val)} /> {label}</label>
          ))}
        </div>
        <button type="button" className="btn" onClick={download} disabled={!filtered.length}><DownloadSimple className="h-4 w-4" /> CSV</button>
      </div>

      <p className="mt-4 mb-2 text-[14px]" style={{ color: 'var(--muted)' }} aria-live="polite">
        {rows
          ? <><span className="font-medium tnum" style={{ color: 'var(--ink)' }}>{fmt(filtered.length)}</span>{t.count}{split ? fill(t.startingWith, { letter: letter === '0' ? t.digit : letter.toUpperCase() }) : ''}{fill(t.ofTotal, { total: fmt(total) })}</>
          : current ? t.loadFailed : t.loading}
      </p>

      <div ref={tableTop} className="ledger-scroll" style={{ scrollMarginTop: 88 }}>
        <table className="ledger ledger--stack min-w-[760px]">
          <thead>
            <tr><th>{t.cols.journal}</th><th>{t.cols.issn}</th><th>{t.cols.country}</th><th className="num">{t.cols.works}</th><th>{t.cols.access}</th><th>{t.cols.status}</th></tr>
          </thead>
          <tbody>
            {!rows && Array.from({ length: 10 }).map((_, i) => (
              <tr key={i} aria-hidden="true">{Array.from({ length: 6 }).map((__, j) => <td key={j}><div className="h-3.5 rounded-[var(--radius)] animate-pulse" style={{ background: 'var(--posi-surface-sunken)' }} /></td>)}</tr>
            ))}
            {shown.map(r => (
              <tr key={r.id}>
                <td className="max-w-[420px]">
                  <Link href={localizedHref(locale, r.h)} prefetch={false} className="name">{r.t}</Link>
                  {r.p && <div className="text-[14px] xl:truncate" title={r.p} style={{ color: 'var(--muted)' }}>{r.p}</div>}
                </td>
                <td data-l={t.cols.issn} className="font-mono text-[14px] whitespace-nowrap">{r.i[0] ?? ''}</td>
                <td data-l={t.cols.country} className="text-[14px]">{countryNameIn(locale, r.co) ?? ''}</td>
                <td data-l={t.cols.works} className="num">{r.w != null ? fmt(r.w) : ''}</td>
                <td data-l={t.cols.access} className="text-[14px]">{[r.oa ? t.oa : null, r.dj ? 'DOAJ' : null].filter(Boolean).join(locale === 'zh-Hans' ? '、' : ', ')}</td>
                <td data-l={t.cols.status}>
                  <span className={r.core ? 'tag tag--brand' : 'tag'}>
                    {r.core ? t.core : t.indexed}
                  </span>
                </td>
              </tr>
            ))}
            {rows && !shown.length && (
              <tr><td colSpan={6} className="empty">{t.none}</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {pages > 1 && (
        <nav aria-label={t.pagination} className="pager">
          <button type="button" className="btn btn-sm" disabled={page === 1} onClick={() => goTo(page - 1)}>{t.previous}</button>
          <span>{fill(t.page, { page, pages: fmt(pages) })}</span>
          <button type="button" className="btn btn-sm" disabled={page === pages} onClick={() => goTo(page + 1)}>{t.next}</button>
        </nav>
      )}
    </div>
  )
}
