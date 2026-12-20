'use client'

// Institutions (/institutions/): live search of the Research Organization
// Registry (ROR) in the visitor's browser. Records are shown as ROR
// records them — POSI adds no ranking and merges nothing; the ROR ID is
// the stable identifier. A ROR ID pasted into the box opens that record.

import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import {
  fetchInstitution, rorUriOf, searchInstitutions, type InstitutionRecord,
} from '@/lib/institutions'
import { useLocale } from '@/i18n/LocaleProvider'
import { localizedHref } from '@/i18n/alternates'
import { fill } from '@/i18n/format'
import { fmt } from '../db'

const en = {
  title: 'Institutions',
  intro: 'Search the Research Organization Registry (ROR) — universities, research institutes, funders and other research organizations, each with a persistent ROR ID. Records are shown as ROR records them; POSI does not rank institutions or merge records. You can also paste a ROR ID.',
  placeholder: 'Institution name or ROR ID', search: 'Search',
  loading: 'Searching ROR…', error: 'ROR did not answer. This is unknown, not an empty result — try again.',
  none: 'No ROR record matches that name.', notFound: 'No ROR record has that ID.',
  results: '{n} records in ROR', page: 'page {page}', previous: 'Previous', next: 'Next',
  empty: 'Enter an institution name to search ROR.',
  types: 'Type', place: 'Location', established: 'Established', status: 'Status',
  alsoKnown: 'Also recorded as', website: 'Website', domains: 'Domains',
  externalIds: 'Other identifiers', relationships: 'Relationships',
  source: 'Source: ROR (api.ror.org), CC0. The query is sent from your browser to ROR only.',
}
const WORDS: Record<'en' | 'zh-Hans', typeof en> = {
  en,
  'zh-Hans': {
    title: '机构',
    intro: '检索研究机构注册库（ROR）——大学、研究机构、资助机构等研究组织，每条记录都有持久的 ROR ID。记录按 ROR 原样展示；POSI 不对机构排名，也不合并记录。也可以直接粘贴 ROR ID。',
    placeholder: '机构名称或 ROR ID', search: '检索',
    loading: '正在检索 ROR…', error: 'ROR 未响应。这是未知状态，不等于无结果——请重试。',
    none: '没有 ROR 记录与该名称匹配。', notFound: '没有该 ID 的 ROR 记录。',
    results: 'ROR 中共 {n} 条记录', page: '第 {page} 页', previous: '上一页', next: '下一页',
    empty: '输入机构名称以检索 ROR。',
    types: '类型', place: '所在地', established: '成立年份', status: '状态',
    alsoKnown: '其他记录名称', website: '网站', domains: '域名',
    externalIds: '其他标识符', relationships: '关联机构',
    source: '来源：ROR（api.ror.org），CC0。查询由你的浏览器直接发送给 ROR。',
  },
}

type State =
  | { kind: 'idle' }
  | { kind: 'loading' }
  | { kind: 'error' }
  | { kind: 'list'; total: number; items: InstitutionRecord[] }
  | { kind: 'one'; item: InstitutionRecord | null }

export function InstitutionsView() {
  const locale = useLocale()
  const w = WORDS[locale]
  const href = (p: string) => localizedHref(locale, p)
  const sp = useSearchParams()
  const router = useRouter()
  const q = (sp.get('q') ?? '').trim()
  const page = Math.max(1, Number(sp.get('page')) || 1)
  const [result, setResult] = useState<{ key: string; state: State } | null>(null)
  // Resubmitting the same query after a failure must retry: the URL does not
  // change, so an explicit attempt counter re-triggers the fetch effect.
  const [attempt, setAttempt] = useState(0)
  const key = `${q}|${page}|${attempt}`
  const state: State = !q ? { kind: 'idle' } : result?.key === key ? result.state : { kind: 'loading' }

  useEffect(() => {
    if (!q) return
    const ctrl = new AbortController()
    const ror = rorUriOf(q)
    const run = ror
      ? fetchInstitution(ror, ctrl.signal).then(item => setResult({ key, state: { kind: 'one', item } }))
      : searchInstitutions(q, page, ctrl.signal).then(r => setResult({ key, state: { kind: 'list', ...r } }))
    run.catch(e => { if ((e as Error).name !== 'AbortError') setResult({ key, state: { kind: 'error' } }) })
    return () => ctrl.abort()
  }, [q, page, key])

  const go = (nextQ: string, nextPage = 1) => {
    if (nextQ === q && nextPage === page) setAttempt(a => a + 1)
    router.replace(href(nextQ ? `/institutions/?q=${encodeURIComponent(nextQ)}${nextPage > 1 ? `&page=${nextPage}` : ''}` : '/institutions/'))
  }

  return (
    <article className="py-8 pb-12">
      <h1 className="text-[24px] md:text-[32px] font-medium tracking-tight">{w.title}</h1>
      <p className="mt-2 max-w-3xl text-[15px] leading-relaxed" style={{ color: 'var(--ink-2)' }}>{w.intro}</p>

      <form className="mt-5 flex flex-wrap gap-2" onSubmit={e => { e.preventDefault(); go(String(new FormData(e.currentTarget).get('q') ?? '').trim()) }}>
        <label htmlFor="inst-q" className="sr-only">{w.placeholder}</label>
        <input key={q} id="inst-q" name="q" type="search" defaultValue={q}
          placeholder={w.placeholder} className="input h-10 flex-1 min-w-[240px]" />
        <button type="submit" className="btn">{w.search}</button>
      </form>

      <div className="mt-6" aria-live="polite">
        {state.kind === 'idle' && <p className="text-[14px]" style={{ color: 'var(--muted)' }}>{w.empty}</p>}
        {state.kind === 'loading' && <p className="text-[14px]" style={{ color: 'var(--muted)' }}>{w.loading}</p>}
        {state.kind === 'error' && <p className="text-[14px]" style={{ color: 'var(--muted)' }}>{w.error}</p>}
        {state.kind === 'one' && (state.item
          ? <InstitutionCard it={state.item} w={w} />
          : <p className="text-[14px]" style={{ color: 'var(--muted)' }}>{w.notFound}</p>)}
        {state.kind === 'list' && (
          state.items.length === 0
            ? <p className="text-[14px]" style={{ color: 'var(--muted)' }}>{w.none}</p>
            : (
              <>
                <p className="mb-3 text-[13px]" style={{ color: 'var(--muted)' }}>
                  {fill(w.results, { n: fmt(state.total) })} · {fill(w.page, { page })}
                </p>
                <div className="grid gap-4">
                  {state.items.map(it => <InstitutionCard key={it.ror} it={it} w={w} />)}
                </div>
                <nav className="mt-4 flex items-center justify-between text-[13px]" aria-label={w.page}>
                  <button type="button" className="btn btn-sm" disabled={page === 1} onClick={() => go(q, page - 1)}>{w.previous}</button>
                  <button type="button" className="btn btn-sm" disabled={page * 20 >= state.total} onClick={() => go(q, page + 1)}>{w.next}</button>
                </nav>
              </>
            )
        )}
      </div>
      <p className="mt-8 text-[13px]" style={{ color: 'var(--soft)' }}>{w.source}</p>
    </article>
  )
}

function InstitutionCard({ it, w }: { it: InstitutionRecord; w: typeof en }) {
  const place = [it.city, it.country].filter(Boolean).join(', ')
  const rows: [string, React.ReactNode][] = []
  if (it.types.length) rows.push([w.types, it.types.join(', ')])
  if (place) rows.push([w.place, it.countryCode ? `${place} (${it.countryCode})` : place])
  if (it.established) rows.push([w.established, String(it.established)])
  if (it.status && it.status !== 'active') rows.push([w.status, it.status])
  if (it.otherNames.length) rows.push([w.alsoKnown, it.otherNames.map(n => n.lang ? `${n.value} (${n.lang})` : n.value).join(' · ')])
  if (it.website) rows.push([w.website, <a key="site" href={it.website} target="_blank" rel="noreferrer" className="link">{it.website}</a>])
  if (it.domains.length) rows.push([w.domains, it.domains.join(', ')])
  if (it.externalIds.length) rows.push([w.externalIds, it.externalIds.map(e => `${e.type}: ${e.value}`).join(' · ')])
  if (it.relationships.length) rows.push([w.relationships, it.relationships.map(r => `${r.type}: ${r.label}`).join(' · ')])
  return (
    <section className="panel p-4">
      <h2 className="text-[16px] font-medium">
        <a href={it.ror} target="_blank" rel="noreferrer" className="hover:underline" style={{ color: 'var(--teal)' }}>{it.name}</a>
      </h2>
      <p className="mt-0.5 font-mono text-[13px]" style={{ color: 'var(--muted)' }}>{it.ror}</p>
      {rows.length > 0 && (
        <dl className="mt-3 grid gap-1.5 text-[14px]">
          {rows.map(([label, value]) => (
            <div key={label} className="flex flex-wrap gap-x-3">
              <dt className="min-w-[130px]" style={{ color: 'var(--muted)' }}>{label}</dt>
              <dd style={{ color: 'var(--ink-2)' }}>{value}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  )
}
