'use client'

// Verifies a zone certificate: recomputes its number from the date of issue
// and the journal's current ranking record. ?c=<number>&d=<date>&issn=<ISSN>.

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { CheckCircle, WarningCircle } from '@phosphor-icons/react/dist/ssr'
import { getJournalProfile, journalHref, type JournalProfile } from '@/lib/journal-profile'
import { placements, zoneCertificateCode } from '@/lib/zone-certificate'
import { fmt, Note } from './db'
import { useLocale } from '@/i18n/LocaleProvider'
import { localizedHref } from '@/i18n/alternates'
import type { Locale } from '@/i18n/config'
import { subjectName } from '@/i18n/format'
import { text as en } from '@/i18n/pages/en/ZoneCertificateVerifier'
import { text as zhHans } from '@/i18n/pages/zh-Hans/ZoneCertificateVerifier'
import { text as zhHant } from '@/i18n/pages/zh-Hant/ZoneCertificateVerifier'
import { text as ko } from '@/i18n/pages/ko/ZoneCertificateVerifier'
import { text as fr } from '@/i18n/pages/fr/ZoneCertificateVerifier'
import { text as es } from '@/i18n/pages/es/ZoneCertificateVerifier'
import { text as ja } from '@/i18n/pages/ja/ZoneCertificateVerifier'

// The certificate itself is English; the page that verifies it follows the visitor's language (decided 2026-10-24).
const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

interface Result { key: string; profile: JournalProfile | null; expected: string | null; error?: boolean }

export function ZoneCertificateVerifier() {
  const locale = useLocale()
  const t = WORDS[locale]
  const href = (p: string) => localizedHref(locale, p)
  const sp = useSearchParams()
  const code = (sp.get('c') ?? '').trim().toUpperCase()
  const issued = sp.get('d') ?? ''
  const issn = sp.get('issn') ?? ''
  const key = sp.toString()
  const [result, setResult] = useState<Result | null>(null)

  useEffect(() => {
    if (!code || !issued || !issn) return
    const ctrl = new AbortController()
    getJournalProfile(issn, ctrl.signal)
      .then(async profile => {
        const expected = profile ? await zoneCertificateCode(issued, profile) : null
        if (!ctrl.signal.aborted) setResult({ key, profile, expected })
      })
      .catch(e => { if (e.name !== 'AbortError') setResult({ key, profile: null, expected: null, error: true }) })
    return () => ctrl.abort()
  }, [key, code, issued, issn])

  if (!code || !issued || !issn) {
    return <Note tone="warn">{t.incomplete}</Note>
  }
  const current = result?.key === key ? result : null
  if (!current) {
    return (
      <div className="verdict animate-pulse h-40" style={{ ['--v-bg' as string]: 'var(--posi-surface-sunken)' }} aria-busy="true" />
    )
  }
  if (current.error) return <Note tone="warn">{t.loadError}</Note>

  const j = current.profile
  const valid = !!current.expected && current.expected === code
  const zones = j ? placements(j) : []
  const m = valid
    ? { Icon: CheckCircle, color: 'var(--posi-success)', bg: 'var(--posi-success-bg)', title: t.validTitle, body: t.validBody }
    : { Icon: WarningCircle, color: 'var(--posi-caution)', bg: 'var(--posi-caution-bg)', title: t.mismatchTitle, body: j ? t.mismatchBody : t.noJournal }

  return (
    <div className="space-y-12">
      <div className="verdict" style={{ ['--v' as string]: m.color, ['--v-bg' as string]: m.bg }} role="status">
        <m.Icon aria-hidden />
        <div><h2>{m.title}</h2><p>{m.body}</p></div>
      </div>

      <dl className="pairs pairs--wide">
        <div><dt>{t.number}</dt>
        <dd className="font-mono font-medium">{code}</dd></div>
        <div><dt>{t.issued}</dt>
        <dd className="font-mono">{issued}</dd></div>
        {j && <>
          <div><dt>{t.journal}</dt>
          <dd><Link href={href(journalHref(j.k))} className="tlink">{j.t}</Link> <span className="font-mono text-[14px]" style={{ color: 'var(--muted)' }}>{j.pid}</span></dd></div>
          <div><dt>ISSN</dt>
          <dd className="font-mono">{j.is.join(', ')}</dd></div>
          <div><dt>{t.zoneToday}</dt>
          <dd>
            {zones.length ? (
              <ul className="space-y-0.5">
                {zones.map(p => (
                  <li key={p.scope}>
                    <strong>Zone {p.zone}</strong> ({t.share[p.zone]}){t.inA}{zoneCategory(locale, j, p.label)}
                    <span className="font-mono text-[14px]" style={{ color: 'var(--muted)' }}> · {t.rank} {fmt(p.rank, locale)} / {fmt(p.size, locale)}{j.ev?.y ? ` · ${j.ev.y}` : ''}</span>
                  </li>
                ))}
              </ul>
            ) : <span style={{ color: 'var(--muted)' }}>{t.noZone}</span>}
          </dd></div>
        </>}
      </dl>

      <p className="text-[14px] leading-relaxed max-w-[75ch]" style={{ color: 'var(--muted)' }}>
        {t.footer}<Link href={href('/docs/certificates/#zone-certificates')} className="tlink">{t.how}</Link>{t.end}
      </p>
    </div>
  )
}

/** "P5.01 Philosophy", with the category's name in the page's language. */
function zoneCategory(locale: Locale, j: JournalProfile, english: string): string {
  const code = j.ev?.cat
  return code ? `${code} ${subjectName(locale, code, english.slice(code.length).trim())}`.trim() : english
}
