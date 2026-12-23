'use client'

// Issues the zone certificate for one journal, from its profile record.
// ?issn=<any ISSN of the journal>.

import Link from 'next/link'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { DownloadSimple } from '@phosphor-icons/react/dist/ssr'
import { getJournalProfile, journalHref, type JournalProfile } from '@/lib/journal-profile'
import { buildZoneCertificate, type ZoneCertificateData } from '@/lib/zone-certificate'
import { todayIso } from '@/lib/certificate'
import { downloadCertificatePdf } from '@/lib/certificate-download'
import { ZoneCertificateDocument } from './ZoneCertificateDocument'
import { Note } from './db'
import type { Locale } from '@/i18n/config'
import { useLocale } from '@/i18n/LocaleProvider'
import { localizedHref } from '@/i18n/alternates'
import { fill } from '@/i18n/format'
import { text as en } from '@/i18n/pages/en/ZoneCertificateTool'
import { text as zhHans } from '@/i18n/pages/zh-Hans/ZoneCertificateTool'
import { text as zhHant } from '@/i18n/pages/zh-Hant/ZoneCertificateTool'
import { text as ko } from '@/i18n/pages/ko/ZoneCertificateTool'
import { text as fr } from '@/i18n/pages/fr/ZoneCertificateTool'
import { text as es } from '@/i18n/pages/es/ZoneCertificateTool'
import { text as ja } from '@/i18n/pages/ja/ZoneCertificateTool'

// The tool's words. The certificate itself (ZoneCertificateDocument) stays in English in every language.
const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

type State = { key: string; profile: JournalProfile | null; cert: ZoneCertificateData | null; error?: boolean }

function IssnForm({ t }: { t: typeof en }) {
  const router = useRouter()
  const locale = useLocale()
  const [v, setV] = useState('')
  function go(e: FormEvent) {
    e.preventDefault()
    if (v.trim()) router.push(localizedHref(locale, `/certificate/zone/?issn=${encodeURIComponent(v.trim())}`))
  }
  return (
    <form onSubmit={go} className="field max-w-[960px]">
      <label htmlFor="zissn">{t.issn}</label>
      <input id="zissn" className="input font-mono" value={v} onChange={e => setV(e.target.value)} placeholder="1234-5678" />
      <p className="help">
        {t.issnHelpA}<em>{t.issnHelpB}</em>{t.issnHelpC}
      </p>
      <div><button type="submit" className="btn btn-primary mt-3">{t.issue}</button></div>
    </form>
  )
}

export function ZoneCertificateTool() {
  const locale = useLocale()
  const t = WORDS[locale]
  const sp = useSearchParams()
  const key = sp.get('issn') ?? ''
  const [state, setState] = useState<State | null>(null)
  const sheet = useRef<HTMLDivElement | null>(null)
  const [pdfState, setPdfState] = useState<'idle' | 'working' | 'error'>('idle')

  useEffect(() => {
    if (!key) return
    const ctrl = new AbortController()
    getJournalProfile(key, ctrl.signal)
      .then(async profile => {
        const cert = profile ? await buildZoneCertificate(profile, todayIso(), window.location.origin) : null
        if (!ctrl.signal.aborted) setState({ key, profile, cert })
      })
      .catch(e => { if (e.name !== 'AbortError') setState({ key, profile: null, cert: null, error: true }) })
    return () => ctrl.abort()
  }, [key])

  if (!key) return <IssnForm t={t} />
  const current = state?.key === key ? state : null
  if (!current) return <div className="h-[480px] max-w-[794px] rounded-[8px] animate-pulse" style={{ background: 'var(--posi-surface-soft)' }} aria-busy="true" aria-label={t.loading} />
  if (current.error) return <Note tone="warn">{t.error}</Note>
  if (!current.profile) return <><Note tone="warn">{fill(t.noMatch, { key })}</Note><div className="mt-5"><IssnForm t={t} /></div></>

  const { profile: j, cert } = current
  if (!cert) {
    return (
      <Note tone="warn">
        <strong>{j.t}</strong>{t.noZone}<Link href={localizedHref(locale, journalHref(j.k))} className="tlink">{t.status}</Link>{t.statusEnd}
      </Note>
    )
  }

  async function downloadPdf() {
    const el = sheet.current?.querySelector<HTMLElement>('.cert')
    if (!el || !cert) return
    setPdfState('working')
    try {
      await downloadCertificatePdf(el, {
        code: cert.code, issued: cert.issued, subject: 'Certificate of journal zone', fileName: `POSI-zone-certificate-${cert.code}.pdf`, singlePage: true, landscape: true,
      })
      setPdfState('idle')
    } catch {
      setPdfState('error')
    }
  }

  return (
    <section aria-labelledby="cert-heading">
      <div className="no-print flex flex-wrap items-center justify-between gap-3 mb-4">
        <h2 id="cert-heading" className="h2">
          <Link href={localizedHref(locale, journalHref(j.k))} className="hover:underline">{j.t}</Link>
        </h2>
        <div className="flex gap-2">
          <a href={cert.verifyUrl} target="_blank" rel="noopener noreferrer" className="btn">{t.verify}</a>
          <button type="button" className="btn btn-primary" onClick={downloadPdf} disabled={pdfState === 'working'} aria-busy={pdfState === 'working'}>
            <DownloadSimple className="h-4 w-4" /> {pdfState === 'working' ? t.preparing : t.download}
          </button>
        </div>
      </div>
      {pdfState === 'error' && (
        <p className="no-print mb-3 text-[15px]" style={{ color: 'var(--posi-caution)' }}>{t.pdfError}</p>
      )}
      {t.note && <p className="no-print mb-3 text-[14px]" style={{ color: 'var(--muted)' }}>{t.note}</p>}
      <div ref={sheet} lang="en" className="overflow-x-auto"><ZoneCertificateDocument data={cert} /></div>
    </section>
  )
}
