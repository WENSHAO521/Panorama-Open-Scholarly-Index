'use client'

// Builds a complete certification application and hands it to the
// applicant's own mail client. Nothing is stored or sent by the site.
// The form is translated; the email itself stays in English, the language the editorial office works in.

import { useState, type FormEvent } from 'react'
import { CheckCircle, WarningCircle, EnvelopeSimple } from '@phosphor-icons/react/dist/ssr'
import { getSource } from '@/lib/openalex'
import type { Locale } from '@/i18n/config'
import { useLocale } from '@/i18n/LocaleProvider'
import { fill } from '@/i18n/format'
import { text as en } from '@/i18n/pages/en/CertificationApply'
import { text as zhHans } from '@/i18n/pages/zh-Hans/CertificationApply'
import { text as zhHant } from '@/i18n/pages/zh-Hant/CertificationApply'
import { text as ko } from '@/i18n/pages/ko/CertificationApply'
import { text as fr } from '@/i18n/pages/fr/CertificationApply'
import { text as es } from '@/i18n/pages/es/CertificationApply'
import { text as ja } from '@/i18n/pages/ja/CertificationApply'
import { FIELDS } from '@/i18n/pages/en/CertificationApply'
import { type Key } from '@/i18n/pages/en/CertificationApply'

const TO = 'posi@panorama-sg.com'

const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }
type Check = { state: 'idle' } | { state: 'checking' } | { state: 'found'; name: string; via: string } | { state: 'missing' }

export function CertificationApply() {
  const w = WORDS[useLocale()]
  const [v, setV] = useState<Record<Key, string>>(() => Object.fromEntries(FIELDS.map(f => [f.key, ''])) as Record<Key, string>)
  const [errors, setErrors] = useState<Partial<Record<Key, string>>>({})
  const [check, setCheck] = useState<Check>({ state: 'idle' })
  const [ready, setReady] = useState<string | null>(null)

  async function checkIssn() {
    const issn = v.issn.trim().toUpperCase()
    if (!/^\d{4}-?\d{3}[\dX]$/.test(issn)) { setErrors(e => ({ ...e, issn: w.badIssn })); return }
    setErrors(e => ({ ...e, issn: undefined }))
    setCheck({ state: 'checking' })
    try {
      const s = await getSource(issn)
      if (s) return setCheck({ state: 'found', name: s.display_name, via: 'OpenAlex' })
      const r = await fetch(`https://api.crossref.org/journals/${encodeURIComponent(issn)}?mailto=${TO}`)
      if (r.ok) return setCheck({ state: 'found', name: (await r.json()).message.title, via: 'Crossref' })
      setCheck({ state: 'missing' })
    } catch { setCheck({ state: 'missing' }) }
  }

  function submit(e: FormEvent) {
    e.preventDefault()
    const errs: Partial<Record<Key, string>> = {}
    for (const f of FIELDS) {
      const val = v[f.key].trim()
      if (f.required && !val) errs[f.key] = w.required
      else if (val && f.type === 'url' && !/^https?:\/\/\S+\.\S+/.test(val)) errs[f.key] = w.badUrl
      else if (val && f.type === 'email' && !/^\S+@\S+\.\S+$/.test(val)) errs[f.key] = w.badEmail
    }
    setErrors(errs)
    if (Object.keys(errs).length) { setReady(null); return }
    const body = [
      'POSI Core Collection certification application',
      '',
      ...FIELDS.map(f => `${f.label}: ${v[f.key].trim() || '(not provided)'}`),
      '',
      `Index check: ${check.state === 'found' ? `found in ${check.via} as "${check.name}"` : 'not run'}`,
      '',
      'We confirm that the linked pages are public and that the information above is accurate.',
    ].join('\n')
    const subject = `POSI certification application: ${v.title.trim()}`
    setReady(`mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`)
  }

  return (
    <form onSubmit={submit} noValidate>
      <div className="form">
        {FIELDS.map(f => (
          <div key={f.key} className={`field ${f.key === 'title' || f.key === 'ethics' || f.key === 'license' ? 'md:col-span-2' : ''}`}>
            <label htmlFor={`ap-${f.key}`}>
              {w.label[f.key]}{!f.required && <small>{w.optional}</small>}
            </label>
            <div className={f.key === 'issn' ? 'flex gap-2' : undefined}>
              <input
                id={`ap-${f.key}`}
                type={f.type}
                value={v[f.key]}
                onChange={e => { setV(s => ({ ...s, [f.key]: e.target.value })); if (f.key === 'issn') setCheck({ state: 'idle' }) }}
                aria-invalid={!!errors[f.key]}
                aria-describedby={`ap-${f.key}-help`}
                className="input"
                autoComplete={f.key === 'contact' ? 'email' : 'off'}
              />
              {f.key === 'issn' && <button type="button" className="btn shrink-0" onClick={checkIssn} disabled={check.state === 'checking'}>{check.state === 'checking' ? w.checking : w.check}</button>}
            </div>
            <p id={`ap-${f.key}-help`} className="help" style={errors[f.key] ? { color: 'var(--posi-danger)' } : undefined}>
              {errors[f.key] ?? w.help[f.key]}
            </p>
            {f.key === 'issn' && check.state === 'found' && (
              <p className="text-[14px] inline-flex items-center gap-1.5" style={{ color: 'var(--posi-success)' }}>
                <CheckCircle className="h-4 w-4" /> {w.found(check.via, check.name)}
              </p>
            )}
            {f.key === 'issn' && check.state === 'missing' && (
              <p className="text-[14px] inline-flex items-start gap-1.5" style={{ color: 'var(--posi-caution)' }}>
                <WarningCircle className="h-4 w-4 shrink-0 mt-0.5" /> {w.missing}
              </p>
            )}
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button type="submit" className="btn btn-primary">{w.prepare}</button>
        {ready && (
          <a href={ready} className="btn"><EnvelopeSimple className="h-4 w-4" /> {w.openMail}</a>
        )}
        <span className="text-[14px]" style={{ color: 'var(--muted)' }}>
          {ready ? fill(w.ready, { to: TO }) : w.notSent}
        </span>
      </div>
    </form>
  )
}
