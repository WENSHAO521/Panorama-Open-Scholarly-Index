'use client'

import Link from 'next/link'
import { useEffect, useState, type FormEvent } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { CheckCircle, XCircle, WarningCircle } from '@phosphor-icons/react/dist/ssr'
import { SNAPSHOT, STATUS_TEXT, checkAll, certificateCode, scholarUrl, type CertItem } from '@/lib/certificate'
import { useLocale } from '@/i18n/LocaleProvider'
import { localizedHref } from '@/i18n/alternates'
import type { Locale } from '@/i18n/config'
import { text as en } from '@/i18n/pages/en/CertificateVerifier'
import { text as zhHans } from '@/i18n/pages/zh-Hans/CertificateVerifier'
import { text as zhHant } from '@/i18n/pages/zh-Hant/CertificateVerifier'
import { text as ko } from '@/i18n/pages/ko/CertificateVerifier'
import { text as fr } from '@/i18n/pages/fr/CertificateVerifier'
import { text as es } from '@/i18n/pages/es/CertificateVerifier'
import { text as ja } from '@/i18n/pages/ja/CertificateVerifier'
import { type Verdict } from '@/i18n/pages/en/CertificateVerifier'

// The certificate itself is English; the page that verifies it follows the visitor's language (decided 2026-10-24).
const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

interface Result { key: string; codeOk: boolean; items: CertItem[] }

function Banner({ verdict, t }: { verdict: Verdict; t: typeof en }) {
  const m = {
    valid: { Icon: CheckCircle, color: 'var(--posi-success)', bg: 'var(--posi-success-bg)' },
    changed: { Icon: WarningCircle, color: 'var(--posi-caution)', bg: 'var(--posi-caution-bg)' },
    tampered: { Icon: XCircle, color: 'var(--posi-danger)', bg: 'var(--posi-danger-bg)' },
  }[verdict]
  const w = t.verdict[verdict]
  return (
    <div className="verdict" style={{ ['--v' as string]: m.color, ['--v-bg' as string]: m.bg }} role="status">
      <m.Icon aria-hidden />
      <div><h2>{w.title}</h2><p>{w.body}</p></div>
    </div>
  )
}

function ManualEntry({ locale }: { locale: Locale }) {
  const t = WORDS[locale]
  const router = useRouter()
  const [url, setUrl] = useState('')
  const [err, setErr] = useState('')
  function go(e: FormEvent) {
    e.preventDefault()
    try {
      const u = new URL(url.trim())
      if (!u.searchParams.get('c')) throw new Error()
      router.push(`${localizedHref(locale, '/certificate/verify/')}?${u.searchParams}`)
    } catch { setErr(t.badAddress) }
  }
  return (
    <form onSubmit={go} className="field max-w-[960px]">
      <label htmlFor="vurl">{t.address}</label>
      <input id="vurl" className="input font-mono" value={url} onChange={e => setUrl(e.target.value)} placeholder="https://posi.panorama-sg.com/certificate/verify/?c=PC-..." aria-describedby="vurl-help" />
      <p id="vurl-help" className="help">
        {t.addressHelp}
      </p>
      {err && <p className="text-[14px]" style={{ color: 'var(--posi-danger)' }}>{err}</p>}
      <div><button type="submit" className="btn btn-primary mt-3">{t.verify}</button></div>
    </form>
  )
}

export function CertificateVerifier() {
  const locale = useLocale()
  const t = WORDS[locale]
  const sp = useSearchParams()
  const code = sp.get('c') ?? ''
  const issued = sp.get('d') ?? ''
  const snapshot = sp.get('s') ?? ''
  const dois = (sp.get('doi') ?? '').split(',').map(s => s.trim()).filter(Boolean)
  const key = sp.toString()
  const [result, setResult] = useState<Result | null>(null)
  const [partial, setPartial] = useState<{ key: string; items: (CertItem | null)[] } | null>(null)

  useEffect(() => {
    if (!code || !issued || !snapshot || !dois.length) return
    const ctrl = new AbortController()
    ;(async () => {
      const expected = await certificateCode(issued, snapshot, dois)
      const items: CertItem[] = []
      try {
        await checkAll(dois, (i, it) => {
          items[i] = it
          setPartial(p => { const arr = p?.key === key ? [...p.items] : dois.map(() => null); arr[i] = it; return { key, items: arr } })
        }, ctrl.signal)
      } catch { return }
      setResult({ key, codeOk: expected === code, items })
    })()
    return () => ctrl.abort()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  if (!code) return <ManualEntry locale={locale} />

  const current = result?.key === key ? result : null
  const rows = current?.items ?? (partial?.key === key ? partial.items : dois.map(() => null))
  const verdict: Verdict | null = current
    ? !current.codeOk ? 'tampered' : current.items.every(i => i.status === 'indexed') ? 'valid' : 'changed'
    : null

  return (
    <div className="space-y-12">
      {verdict ? <Banner verdict={verdict} t={t} /> : (
        <div className="verdict animate-pulse" style={{ ['--v-bg' as string]: 'var(--posi-surface-sunken)' }} aria-busy="true">
          <div><h2>{t.checking}</h2></div>
        </div>
      )}

      <dl className="pairs pairs--wide">
        <div><dt>{t.number}</dt>
        <dd className="font-mono font-medium">{code}</dd></div>
        <div><dt>{t.issued}</dt>
        <dd className="font-mono">{issued || t.missing}</dd></div>
        <div><dt>{t.snapshot}</dt>
        <dd className="font-mono">
          {snapshot || t.missing}
          {snapshot && snapshot !== SNAPSHOT && <span className="ml-2 font-sans text-[14px]" style={{ color: 'var(--muted)' }}>{t.recheckedA}{SNAPSHOT}{t.recheckedB}</span>}
        </dd></div>
        <div><dt>{t.integrity}</dt>
        <dd>{current ? (current.codeOk ? t.integrityOk : t.integrityBad) : t.checking}</dd></div>
      </dl>

      <div className="ledger-scroll">
        <table className="ledger min-w-[680px]">
          <thead><tr><th>{t.publication}</th><th>{t.accession}</th><th>{t.statusToday}</th></tr></thead>
          <tbody>
            {dois.map((d, i) => {
              const it = rows[i]
              const st = it ? { ok: STATUS_TEXT[it.status].ok, text: t.status[it.status] } : null
              return (
                <tr key={d}>
                  <td className="text-[15px]">
                    {it?.work ? <><span className="font-medium">{it.work.title}</span><br /><span style={{ color: 'var(--muted)' }}>{it.work.container}{it.work.year ? `, ${it.work.year}` : ''}</span><br /></> : null}
                    <span className="font-mono text-[13px]" style={{ color: 'var(--muted)' }}>{d}</span>
                  </td>
                  <td className="font-mono text-[13px]">{it?.accession ?? ''}</td>
                  <td className="text-[14px]">
                    <div className="flex items-start justify-between gap-3">
                      {st ? (
                        <span className="inline-flex items-start gap-1.5" style={{ color: st.ok ? 'var(--posi-success)' : 'var(--posi-caution)' }}>
                          {st.ok ? <CheckCircle className="h-4 w-4 shrink-0 mt-0.5" /> : <XCircle className="h-4 w-4 shrink-0 mt-0.5" />}
                          <span>{st.text}{it?.status === 'indexed' && <><br /><span style={{ color: 'var(--muted)' }}>{t.journalStatus}{it.tier === 'core' ? t.core : t.indexed}{t.via}{it.via}</span></>}</span>
                        </span>
                      ) : <span className="inline-block h-3.5 w-40 rounded-[8px] animate-pulse" style={{ background: 'var(--posi-surface-sunken)' }} />}
                      {it && it.status !== 'invalid' && <a href={scholarUrl(it)} target="_blank" rel="noopener noreferrer" className="tlink shrink-0 whitespace-nowrap text-[14px]">Google Scholar</a>}
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <p className="text-[14px] leading-relaxed max-w-[75ch]" style={{ color: 'var(--muted)' }}>
        {t.footer}<Link href={localizedHref(locale, '/docs/certificates/')} className="tlink">{t.how}</Link>{t.end}
      </p>
    </div>
  )
}
