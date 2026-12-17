'use client'

// Compare up to four journals side by side (?issn=a,b,c). Reads the same
// static profile shards as the journal page; missing values show as —,
// never as zero, and each column carries its metric year and ranking
// status so different editions are not read as one.

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { getJournalProfile, journalHref, type JournalProfile } from '@/lib/journal-profile'
import { compareRows, MAX_COMPARE, parseCompareKeys } from '@/lib/journal-compare'
import type { Locale } from '@/i18n/config'
import { useLocale } from '@/i18n/LocaleProvider'
import { localizedHref } from '@/i18n/alternates'

const en = {
  title: 'Compare journals',
  intro: 'Add up to four journals by ISSN. A dash means POSI does not record that value for the journal — it is not a zero. Check the metric year and ranking status rows before comparing scores: editions and statuses differ.',
  add: 'Add by ISSN', addBtn: 'Add', remove: 'Remove', loading: 'Loading…',
  notFound: 'Not found in the index', empty: 'No journals selected yet. Open a journal and choose Compare, or add an ISSN above.',
  rows: {
    publisher: 'Publisher', country: 'Country', subject: 'Subject category', oa: 'Open access', doaj: 'DOAJ',
    years: 'Years active', works: 'Publications', citations: 'Citations', hIndex: 'h-index', apc: 'APC',
    pqf: 'PQF', ajr: 'AJR rating', pci: 'PCI', pnci: 'PNCI', pcs: 'PCS', quartile: 'Citation Quartile',
    zone: 'POSI Zone', rank: 'Citation rank in category', percentile: 'Citation percentile',
    coverage: 'Citation coverage', metricYear: 'Metric year', snapshot: 'Ranking snapshot', rankingStatus: 'Ranking status',
  } as Record<string, string>,
}
const WORDS: Record<Locale, typeof en> = {
  en,
  'zh-Hans': {
    title: '期刊对比',
    intro: '按 ISSN 最多添加四种期刊。破折号表示 POSI 未记录该期刊的此项数值，不等于零。比较分数前请先看指标年份与排名状态两行：不同年度与状态不可直接等同。',
    add: '按 ISSN 添加', addBtn: '添加', remove: '移除', loading: '加载中…',
    notFound: '索引中未找到', empty: '尚未选择期刊。可在期刊页选择「对比」，或在上方输入 ISSN 添加。',
    rows: {
      publisher: '出版商', country: '国家/地区', subject: '学科类别', oa: '开放获取', doaj: 'DOAJ',
      years: '出版年份', works: '发文量', citations: '被引量', hIndex: 'h 指数', apc: 'APC',
      pqf: 'PQF', ajr: 'AJR 评级', pci: 'PCI', pnci: 'PNCI', pcs: 'PCS', quartile: '引文四分位',
      zone: 'POSI Zone', rank: '学科内引文排名', percentile: '引文百分位',
      coverage: '引文覆盖率', metricYear: '指标年份', snapshot: '排名快照日期', rankingStatus: '排名状态',
    },
  },
}

export function JournalCompareView() {
  const locale = useLocale()
  const w = WORDS[locale]
  const href = (p: string) => localizedHref(locale, p)
  const sp = useSearchParams()
  const router = useRouter()
  const keys = parseCompareKeys(sp.get('issn'))
  const [input, setInput] = useState('')
  const [profiles, setProfiles] = useState<Record<string, JournalProfile | null>>({})

  useEffect(() => {
    const ctrl = new AbortController()
    for (const key of keys) {
      if (key in profiles) continue
      getJournalProfile(key, ctrl.signal)
        .then(p => setProfiles(prev => ({ ...prev, [key]: p })))
        .catch(e => { if (e.name !== 'AbortError') setProfiles(prev => ({ ...prev, [key]: null })) })
    }
    return () => ctrl.abort()
    // profiles is the cache being filled; re-running on it would refetch.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [keys.join(',')])

  const go = (next: string[]) => router.replace(href(next.length ? `/journals/compare/?issn=${next.join(',')}` : '/journals/compare/'))
  const loaded = keys.filter(k => profiles[k]).map(k => profiles[k]!)
  const rows = compareRows(loaded)

  return (
    <article className="py-8 pb-12">
      <h1 className="text-[24px] md:text-[32px] font-medium tracking-tight">{w.title}</h1>
      <p className="mt-2 max-w-3xl text-[15px] leading-relaxed" style={{ color: 'var(--ink-2)' }}>{w.intro}</p>

      <form className="mt-5 flex flex-wrap gap-2" onSubmit={e => {
        e.preventDefault()
        const key = input.trim().toUpperCase()
        if (key && !keys.includes(key) && keys.length < MAX_COMPARE) go([...keys, key])
        setInput('')
      }}>
        <label className="sr-only" htmlFor="compare-issn">{w.add}</label>
        <input id="compare-issn" value={input} onChange={e => setInput(e.target.value)} placeholder="ISSN"
          className="rounded-[var(--radius)] border px-3 py-2 font-mono text-[14px]" style={{ borderColor: 'var(--line)', background: 'var(--surface)' }} />
        <button type="submit" className="btn" disabled={keys.length >= MAX_COMPARE}>{w.addBtn}</button>
      </form>

      {keys.length === 0 && <p className="mt-8 text-[15px]" style={{ color: 'var(--muted)' }}>{w.empty}</p>}

      {keys.length > 0 && (
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[640px] text-[14px]" style={{ borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th className="p-3 text-left align-bottom" style={{ borderBottom: '1px solid var(--line)' }} />
                {keys.map(key => {
                  const p = profiles[key]
                  return (
                    <th key={key} className="p-3 text-left align-bottom" style={{ borderBottom: '1px solid var(--line)' }}>
                      {p === undefined ? <span style={{ color: 'var(--muted)' }}>{w.loading}</span>
                        : p === null ? <span style={{ color: 'var(--muted)' }}>{key} · {w.notFound}</span>
                        : <Link href={href(journalHref(p.k))} className="font-medium hover:underline" style={{ color: 'var(--teal)' }}>{p.t}</Link>}
                      <div className="mt-1 font-mono text-[12px] font-normal" style={{ color: 'var(--muted)' }}>{key}</div>
                      <button type="button" className="link mt-1 text-[12px] font-normal" onClick={() => go(keys.filter(k => k !== key))}>{w.remove}</button>
                    </th>
                  )
                })}
              </tr>
            </thead>
            <tbody>
              {rows.map(row => (
                <tr key={row.id}>
                  <th className="p-3 text-left font-normal" style={{ color: 'var(--muted)', borderBottom: '1px solid var(--line-soft)' }}>{w.rows[row.id] ?? row.id}</th>
                  {keys.map(key => {
                    const p = profiles[key]
                    const idx = p ? loaded.indexOf(p) : -1
                    const v = idx >= 0 ? row.values[idx] : null
                    return (
                      <td key={key} className="p-3" style={{ borderBottom: '1px solid var(--line-soft)', color: v == null ? 'var(--soft)' : 'var(--ink)' }}>
                        {v ?? '—'}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </article>
  )
}
