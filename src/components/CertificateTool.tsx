'use client'

import { useRef, useState, type FormEvent } from 'react'
import { CheckCircle, XCircle, DownloadSimple } from '@phosphor-icons/react/dist/ssr'
import {
  MAX_DOIS, SNAPSHOT, STATUS_TEXT, checkAll, certificateCode, parseDoiList, scholarUrl, todayIso, verifyPath, type CertItem,
} from '@/lib/certificate'
import { CertificateDocument, type CertificateData } from './CertificateDocument'
import { downloadCertificatePdf } from '@/lib/certificate-download'
import { Note } from './db'
import type { Locale } from '@/i18n/config'
import { useLocale } from '@/i18n/LocaleProvider'
import { fill } from '@/i18n/format'
import { text as en } from '@/i18n/pages/en/CertificateTool'
import { text as zhHans } from '@/i18n/pages/zh-Hans/CertificateTool'
import { text as zhHant } from '@/i18n/pages/zh-Hant/CertificateTool'
import { text as ko } from '@/i18n/pages/ko/CertificateTool'
import { text as fr } from '@/i18n/pages/fr/CertificateTool'
import { text as es } from '@/i18n/pages/es/CertificateTool'
import { text as ja } from '@/i18n/pages/ja/CertificateTool'

// The tool's words. The certificate itself (CertificateDocument) stays in English in every language, so a certificate
// reads the same wherever it is shown; its verification page is translated.
const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

type Phase = 'form' | 'checking' | 'done'

export function CertificateTool() {
  const t = WORDS[useLocale()]
  const [requester, setRequester] = useState('')
  const [affiliation, setAffiliation] = useState('')
  const [purpose, setPurpose] = useState('')
  const [dois, setDois] = useState('')
  const [phase, setPhase] = useState<Phase>('form')
  const [items, setItems] = useState<(CertItem | null)[]>([])
  const [inputs, setInputs] = useState<string[]>([])
  const [cert, setCert] = useState<CertificateData | null>(null)
  const [formError, setFormError] = useState('')
  const abort = useRef<AbortController | null>(null)
  const sheet = useRef<HTMLDivElement | null>(null)
  const [pdfState, setPdfState] = useState<'idle' | 'working' | 'error'>('idle')

  async function downloadPdf() {
    const el = sheet.current?.querySelector<HTMLElement>('.cert')
    if (!el || !cert) return
    setPdfState('working')
    try {
      await downloadCertificatePdf(el, { code: cert.code, issued: cert.issued })
      setPdfState('idle')
    } catch {
      setPdfState('error')
    }
  }

  async function submit(e: FormEvent) {
    e.preventDefault()
    const list = parseDoiList(dois)
    if (!list.length) { setFormError(t.noDoi); return }
    if (list.length > MAX_DOIS) { setFormError(fill(t.tooMany, { max: MAX_DOIS, n: list.length })); return }
    setFormError('')
    abort.current?.abort()
    const ctrl = new AbortController()
    abort.current = ctrl
    setInputs(list)
    setItems(list.map(() => null))
    setCert(null)
    setPhase('checking')
    const results: CertItem[] = []
    try {
      await checkAll(list, (i, item) => {
        results[i] = item
        setItems(prev => { const n = [...prev]; n[i] = item; return n })
      }, ctrl.signal)
    } catch { return }

    const indexed = results.filter(r => r.status === 'indexed')
    if (indexed.length) {
      const issued = todayIso()
      const doiList = indexed.map(r => r.doi!)
      const code = await certificateCode(issued, SNAPSHOT, doiList)
      setCert({
        code, issued, snapshot: SNAPSHOT,
        requester: requester.trim(), affiliation: affiliation.trim(), purpose: purpose.trim(),
        items: indexed, excluded: results.length - indexed.length,
        verifyUrl: `${window.location.origin}${verifyPath(code, issued, SNAPSHOT, doiList)}`,
      })
    }
    setPhase('done')
  }

  const indexedCount = items.filter(i => i?.status === 'indexed').length

  return (
    <div className="space-y-16">
      <form onSubmit={submit} className="no-print form max-w-[960px]" noValidate>
        <div className="field">
          <label htmlFor="req">{t.requester}</label>
          <input id="req" className="input" value={requester} onChange={e => setRequester(e.target.value)} autoComplete="name" />
          <p className="help">{t.requesterHelp}</p>
        </div>
        <div className="field">
          <label htmlFor="aff">{t.affiliation} <small>{t.optional}</small></label>
          <input id="aff" className="input" value={affiliation} onChange={e => setAffiliation(e.target.value)} autoComplete="organization" />
        </div>
        <div className="field md:col-span-2">
          <label htmlFor="pur">{t.purpose} <small>{t.optional}</small></label>
          <input id="pur" className="input" value={purpose} onChange={e => setPurpose(e.target.value)} />
        </div>
        <div className="field md:col-span-2">
          <label htmlFor="dois">{t.dois} <small>{fill(t.doisHint, { max: MAX_DOIS })}</small></label>
          <textarea
            id="dois"
            value={dois}
            onChange={e => setDois(e.target.value)}
            rows={6}
            className="input font-mono"
            placeholder={'10.63802/grhas.v1.i3.44\nhttps://doi.org/10.xxxx/...'}
            aria-invalid={!!formError}
            aria-describedby="dois-help dois-error"
          />
          <p id="dois-help" className="help">{t.doisHelp}</p>
          {formError && <p id="dois-error" className="text-[14px]" style={{ color: 'var(--posi-danger)' }}>{formError}</p>}
        </div>
        <div className="md:col-span-2 flex flex-wrap items-center gap-3">
          <button type="submit" className="btn btn-primary" disabled={phase === 'checking'}>
            {phase === 'checking' ? t.checking : t.submit}
          </button>
          <span className="help">{t.submitNote}</span>
        </div>
      </form>

      {phase !== 'form' && (
        <section aria-labelledby="results" className="no-print">
          <h2 id="results" className="h2">
            {t.results}
            <span className="ml-3 text-[17px]" style={{ color: 'var(--muted)', letterSpacing: 0 }}>
              {fill(t.indexedOf, { n: indexedCount, total: inputs.length })}
            </span>
          </h2>
          <div className="ledger-scroll mt-6">
            <table className="ledger min-w-[680px]">
              <thead><tr><th>{t.cols.doi}</th><th>{t.cols.publication}</th><th>{t.cols.result}</th></tr></thead>
              <tbody>
                {inputs.map((input, i) => {
                  const it = items[i]
                  const st = it ? STATUS_TEXT[it.status] : null
                  return (
                    <tr key={input}>
                      <td className="font-mono text-[14px] max-w-[220px] break-all">{it?.doi ?? input}</td>
                      <td className="text-[15px]">
                        {it?.work
                          ? <><span className="font-medium">{it.work.title}</span><br /><span style={{ color: 'var(--muted)' }}>{it.work.container}{it.work.year ? `, ${it.work.year}` : ''}</span></>
                          : it ? <span style={{ color: 'var(--posi-faint)' }}>{t.noMetadata}</span>
                          : <span className="inline-block h-3.5 w-48 rounded-[8px] animate-pulse" style={{ background: 'var(--posi-surface-sunken)' }} />}
                      </td>
                      <td className="text-[14px]">
                        <div className="flex items-start justify-between gap-3">
                          {st && (
                            <span className="inline-flex items-start gap-1.5" style={{ color: st.ok ? 'var(--posi-success)' : 'var(--posi-caution)' }}>
                              {st.ok ? <CheckCircle className="h-4 w-4 shrink-0 mt-0.5" /> : <XCircle className="h-4 w-4 shrink-0 mt-0.5" />}
                              <span>{t.status?.[it!.status] ?? st.text}{it?.status === 'indexed' && <><br /><span style={{ color: 'var(--muted)' }}>{fill(t.journalStatus, { tier: it.tier === 'core' ? t.core : t.indexed, via: it.via ?? '' })}</span></>}</span>
                            </span>
                          )}
                          {it && it.status !== 'invalid' && <a href={scholarUrl(it)} target="_blank" rel="noopener noreferrer" className="tlink shrink-0 whitespace-nowrap text-[14px]">Google Scholar</a>}
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          {phase === 'done' && !cert && (
            <div className="mt-4">
              <Note tone="warn">
                {t.none}
              </Note>
            </div>
          )}
        </section>
      )}

      {cert && (
        <section aria-labelledby="cert-heading">
          <div className="no-print flex flex-wrap items-center justify-between gap-3 mb-4">
            <h2 id="cert-heading" className="h2">{t.certificate}</h2>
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
          {t.certificateNote && <p className="no-print mb-3 text-[14px]" style={{ color: 'var(--muted)' }}>{t.certificateNote}</p>}
          <div ref={sheet} lang="en"><CertificateDocument data={cert} /></div>
        </section>
      )}
    </div>
  )
}
