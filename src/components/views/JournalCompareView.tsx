'use client'

// Compare up to four journals side by side (?issn=a,b,c). Reads the same
// static profile shards as the journal page; missing values show as —,
// never as zero, and each column carries its metric year and ranking
// status so different editions are not read as one.

import { Binding } from '@/components/Binding'
import { PageHeader } from '@/components/db'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { getJournalProfile, journalHref, type JournalProfile } from '@/lib/journal-profile'
import { compareRows, MAX_COMPARE, parseCompareKeys } from '@/lib/journal-compare'
import psc from '@/lib/psc-v1.0.snapshot.json'
import type { Locale } from '@/i18n/config'
import { subjectName } from '@/i18n/format'
import { countryNameIn } from '@/i18n/places'
import { useLocale } from '@/i18n/LocaleProvider'
import { localizedHref } from '@/i18n/alternates'
import { text as en } from '@/i18n/pages/en/JournalCompareView'
import { text as zhHans } from '@/i18n/pages/zh-Hans/JournalCompareView'
import { text as zhHant } from '@/i18n/pages/zh-Hant/JournalCompareView'
import { text as ko } from '@/i18n/pages/ko/JournalCompareView'
import { text as fr } from '@/i18n/pages/fr/JournalCompareView'
import { text as es } from '@/i18n/pages/es/JournalCompareView'
import { text as ja } from '@/i18n/pages/ja/JournalCompareView'

const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

const PSC_NAME: Record<string, string> = Object.fromEntries(psc.categories.map(c => [c.code, c.name]))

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
  const rows = compareRows(loaded, {
    locale, values: w.values,
    country: code => countryNameIn(locale, code) ?? null,
    subject: code => (PSC_NAME[code] ? subjectName(locale, code, PSC_NAME[code]) : null),
  })

  return (
    <article>
      <PageHeader tone="sand" art="pair" float locale={locale} title={w.title} crumbs={[{ label: 'POSI', href: localizedHref(locale, '/') }, { label: w.title }]}>
        <p>{w.intro}</p>
      </PageHeader>

      <form className="float-search" onSubmit={e => {
        e.preventDefault()
        const key = input.trim().toUpperCase()
        if (key && !keys.includes(key) && keys.length < MAX_COMPARE) go([...keys, key])
        setInput('')
      }}>
        <label className="sr-only" htmlFor="compare-issn">{w.add}</label>
        <input id="compare-issn" value={input} onChange={e => setInput(e.target.value)} placeholder="ISSN" />
        <button type="submit" className="btn btn-primary" disabled={keys.length >= MAX_COMPARE}>{w.addBtn}</button>
      </form>

      {keys.length === 0 && <p className="empty">{w.empty}</p>}

      {keys.length > 0 && (
        <div className="ledger-scroll mt-16">
          <table className="ledger ledger--compare min-w-[640px]">
            <thead>
              <tr>
                <th />
                {keys.map(key => {
                  const p = profiles[key]
                  return (
                    <th key={key}>
                      {p && <Binding id={p.k} title={p.t} size="sm" />}
                      {p === undefined ? <span style={{ color: 'var(--muted)' }}>{w.loading}</span>
                        : p === null ? <span style={{ color: 'var(--muted)' }}>{key} · {w.notFound}</span>
                        : <Link href={href(journalHref(p.k))} className="name">{p.t}</Link>}
                      <div className="mt-1 font-mono text-[13px] font-normal" style={{ color: 'var(--muted)' }}>{key}</div>
                      <button type="button" className="tlink mt-1 text-[13px] font-normal" onClick={() => go(keys.filter(k => k !== key))}>{w.remove}</button>
                    </th>
                  )
                })}
              </tr>
            </thead>
            <tbody>
              {rows.map(row => (
                <tr key={row.id}>
                  <th scope="row">{w.rows[row.id] ?? row.id}</th>
                  {keys.map(key => {
                    const p = profiles[key]
                    const idx = p ? loaded.indexOf(p) : -1
                    const v = idx >= 0 ? row.values[idx] : null
                    return (
                      <td key={key} style={v == null ? { color: 'var(--posi-faint)' } : undefined}>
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
