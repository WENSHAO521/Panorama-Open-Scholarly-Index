'use client'

// Institutions (/institutions/): live search of the Research Organization
// Registry (ROR) in the visitor's browser. Records are shown as ROR
// records them — POSI adds no ranking and merges nothing; the ROR ID is
// the stable identifier. A ROR ID pasted into the box opens that record.

import { MagnifyingGlass } from '@phosphor-icons/react/dist/ssr'
import { PageHeader } from '@/components/db'
import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import {
  fetchInstitution, rorUriOf, searchInstitutions, type InstitutionRecord,
} from '@/lib/institutions'
import { useLocale } from '@/i18n/LocaleProvider'
import { localizedHref } from '@/i18n/alternates'
import { fill } from '@/i18n/format'
import { fmt } from '../db'
import { text as en } from '@/i18n/pages/en/InstitutionsView'
import { text as zhHans } from '@/i18n/pages/zh-Hans/InstitutionsView'
import { text as zhHant } from '@/i18n/pages/zh-Hant/InstitutionsView'
import { text as ko } from '@/i18n/pages/ko/InstitutionsView'
import { text as fr } from '@/i18n/pages/fr/InstitutionsView'
import { text as es } from '@/i18n/pages/es/InstitutionsView'
import { text as ja } from '@/i18n/pages/ja/InstitutionsView'
import type { Locale } from '@/i18n/config'

const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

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
    <article>
      <PageHeader tone="olive" art="hall" float locale={locale} title={w.title} crumbs={[{ label: 'POSI', href: localizedHref(locale, '/') }, { label: w.title }]}>
        <p>{w.intro}</p>
      </PageHeader>

      <form className="float-search" onSubmit={e => { e.preventDefault(); go(String(new FormData(e.currentTarget).get('q') ?? '').trim()) }}>
        <MagnifyingGlass aria-hidden />
        <label htmlFor="inst-q" className="sr-only">{w.placeholder}</label>
        <input key={q} id="inst-q" name="q" type="search" defaultValue={q}
          placeholder={w.placeholder} />
        <button type="submit" className="btn btn-primary">{w.search}</button>
      </form>

      <div className="mt-14" aria-live="polite">
        {state.kind === 'idle' && <p className="text-[15px]" style={{ color: 'var(--muted)' }}>{w.empty}</p>}
        {state.kind === 'loading' && <p className="text-[15px]" style={{ color: 'var(--muted)' }}>{w.loading}</p>}
        {state.kind === 'error' && <p className="text-[15px]" style={{ color: 'var(--muted)' }}>{w.error}</p>}
        {state.kind === 'one' && (state.item
          ? <InstitutionCard it={state.item} w={w} />
          : <p className="text-[15px]" style={{ color: 'var(--muted)' }}>{w.notFound}</p>)}
        {state.kind === 'list' && (
          state.items.length === 0
            ? <p className="text-[15px]" style={{ color: 'var(--muted)' }}>{w.none}</p>
            : (
              <>
                <p className="result-count mb-4">
                  {fill(w.results, { n: fmt(state.total, locale) })} · {fill(w.page, { page })}
                </p>
                <div className="entries">
                  {state.items.map(it => <InstitutionCard key={it.ror} it={it} w={w} />)}
                </div>
                <nav className="pager" aria-label={w.page}>
                  <button type="button" className="btn btn-sm" disabled={page === 1} onClick={() => go(q, page - 1)}>{w.previous}</button>
                  <button type="button" className="btn btn-sm" disabled={page * 20 >= state.total} onClick={() => go(q, page + 1)}>{w.next}</button>
                </nav>
              </>
            )
        )}
      </div>
      <p className="mt-8 text-[14px]" style={{ color: 'var(--posi-faint)' }}>{w.source}</p>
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
  if (it.website) rows.push([w.website, <a key="site" href={it.website} target="_blank" rel="noreferrer" className="tlink">{it.website}</a>])
  if (it.domains.length) rows.push([w.domains, it.domains.join(', ')])
  if (it.externalIds.length) rows.push([w.externalIds, it.externalIds.map(e => `${e.type}: ${e.value}`).join(' · ')])
  if (it.relationships.length) rows.push([w.relationships, it.relationships.map(r => `${r.type}: ${r.label}`).join(' · ')])
  return (
    <section className="record-group">
      <div>
      <h2 className="h3">
        <a href={it.ror} target="_blank" rel="noreferrer" className="name">{it.name}</a>
      </h2>
      <p className="break-all">{it.ror.replace('https://', '')}</p>
      </div>
      {rows.length > 0 && (
        <dl className="pairs">
          {rows.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  )
}
