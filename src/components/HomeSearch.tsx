'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState, type FormEvent } from 'react'
import { extractDoi } from '@/lib/utils'
import { getTotalWorks, getTotalJournals } from '@/lib/openalex'
import { OPENALEX_TOTALS } from '@/lib/openalex-totals'
import { useLocale, useMessages } from '@/i18n/LocaleProvider'
import { localizedHref } from '@/i18n/alternates'
import { formatNumber } from '@/i18n/number'

const SCOPES = ['sources', 'publications', 'publishers'] as const
type Scope = typeof SCOPES[number]

export function HomeSearch() {
  const locale = useLocale()
  const { search: t } = useMessages()
  const [q, setQ] = useState('')
  const [scope, setScope] = useState<Scope>('sources')
  const active = t.scopes[scope]
  const router = useRouter()
  const go = (href: string) => router.push(localizedHref(locale, href))

  function submit(e: FormEvent) {
    e.preventDefault()
    const v = q.trim()
    const enc = encodeURIComponent(v)
    if (scope === 'publications') {
      const doi = v ? extractDoi(v) : null
      go(doi ? `/work/?id=${encodeURIComponent(doi)}` : v ? `/publications/?q=${enc}` : '/publications/')
    } else if (scope === 'sources') {
      go(v ? `/journals/?q=${enc}` : '/journals/')
    } else {
      go('/publishers/')
    }
  }

  return (
    <form onSubmit={submit} role="search" className="hm-search">
      <span className="hm-search__field">
      <label htmlFor="home-scope">{t.scopeLabel}</label>
      <select id="home-scope" value={scope} onChange={e => setScope(e.target.value as Scope)}>
        {SCOPES.map(s => <option key={s} value={s}>{t.scopes[s].label}</option>)}
      </select>
      </span>
      <span className="hm-search__field">
      <label htmlFor="home-search">{active.placeholder}</label>
      <input id="home-search" type="search" value={q} onChange={e => setQ(e.target.value)} placeholder={active.example} />
      </span>
      <button type="submit" className="btn btn-primary">{t.submitScope[scope]}</button>
    </form>
  )
}

/** Live total of works in OpenAlex; shows the round figure until it arrives, or if it never does. */
export function LiveWorksCount() {
  const locale = useLocale()
  const { search: t } = useMessages()
  const [n, setN] = useState<number | null>(null)
  useEffect(() => {
    const c = new AbortController()
    getTotalWorks(c.signal).then(setN).catch(() => { if (!c.signal.aborted) setN(-1) })
    return () => c.abort()
  }, [])
  const snap = OPENALEX_TOTALS.works
  return n === null || n === -1 ? (n === -1 && snap ? <>{formatNumber(locale, snap)}</> : <>{t.worksFallback}</>) : <>{formatNumber(locale, n)}</>
}

/** Live total of journals in OpenAlex (every one is indexed by POSI). */
export function LiveJournalsCount() {
  const locale = useLocale()
  const { search: t } = useMessages()
  const [n, setN] = useState<number | null>(null)
  useEffect(() => {
    const c = new AbortController()
    getTotalJournals(c.signal).then(setN).catch(() => { if (!c.signal.aborted && OPENALEX_TOTALS.journals) setN(OPENALEX_TOTALS.journals) })
    return () => c.abort()
  }, [])
  return n === null
    ? <span className="inline-block h-6 w-24 align-middle rounded-[var(--radius)] animate-pulse" style={{ background: 'var(--posi-surface-sunken)' }} aria-label={t.loading} />
    : <>{formatNumber(locale, n)}</>
}
