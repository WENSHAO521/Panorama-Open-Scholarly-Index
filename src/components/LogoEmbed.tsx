'use client'

// Builds the HTML a journal pastes into its website: the chosen POSI mark,
// linked to the journal's own POSI page, where anyone can check its status.

import { useState } from 'react'
import type { Locale } from '@/i18n/config'
import { useLocale } from '@/i18n/LocaleProvider'
import { text as en } from '@/i18n/pages/en/LogoEmbed'
import { text as zhHans } from '@/i18n/pages/zh-Hans/LogoEmbed'
import { text as zhHant } from '@/i18n/pages/zh-Hant/LogoEmbed'
import { text as ko } from '@/i18n/pages/ko/LogoEmbed'
import { text as fr } from '@/i18n/pages/fr/LogoEmbed'
import { text as es } from '@/i18n/pages/es/LogoEmbed'
import { text as ja } from '@/i18n/pages/ja/LogoEmbed'

const SITE = 'https://posi.panorama-sg.com'

export interface MarkFile { file: string; label: string; width: number; height: number }

// The form's words; the embed code itself (alt text, links) stays in English, as it appears on the journal's website.
const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function LogoEmbed({ core, indexedMarks, coreMarks }: {
  core: { code: string; title: string }[]
  indexedMarks: MarkFile[]
  coreMarks: MarkFile[]
}) {
  const w = WORDS[useLocale()]
  const [kind, setKind] = useState<'indexed' | 'core'>('indexed')
  const [issn, setIssn] = useState('')
  const [code, setCode] = useState(core[0]?.code ?? '')
  const [style, setStyle] = useState(0)
  const [copied, setCopied] = useState(false)

  const marks = kind === 'core' ? coreMarks : indexedMarks
  const mark = marks[Math.min(style, marks.length - 1)]
  const cleanIssn = issn.trim().toUpperCase()
  const validIssn = /^\d{4}-?\d{3}[\dX]$/.test(cleanIssn)
  const issnKey = validIssn ? `${cleanIssn.replace('-', '').slice(0, 4)}-${cleanIssn.replace('-', '').slice(4)}` : ''
  const href = kind === 'core' ? `${SITE}/journal/${code}/` : `${SITE}/journal/?issn=${issnKey || 'XXXX-XXXX'}`
  const alt = kind === 'core' ? 'Panorama Open Scholarly Index Core Collection' : 'Indexed in the Panorama Open Scholarly Index'
  const html = `<a href="${href}" target="_blank" rel="noopener"><img src="${SITE}/logos/${mark.file}" alt="${alt}" width="${mark.width}" height="${mark.height}"></a>`
  const ready = kind === 'core' ? !!code : validIssn

  async function copy() {
    try {
      await navigator.clipboard.writeText(html)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch { /* the code stays selectable below */ }
  }

  return (
    <div className="grid gap-12 lg:grid-cols-2">
      <div className="space-y-6">
        <fieldset>
          <legend className="mb-2 text-[16px] font-medium">{w.yourJournal}</legend>
          <div className="toggles">
            <label><input type="radio" name="kind" checked={kind === 'indexed'} onChange={() => { setKind('indexed'); setStyle(0) }} /> {w.indexed}</label>
            <label><input type="radio" name="kind" checked={kind === 'core'} onChange={() => { setKind('core'); setStyle(0) }} /> {w.core}</label>
          </div>
        </fieldset>

        {kind === 'indexed' ? (
          <div>
            <label htmlFor="embed-issn" className="mb-2 block text-[16px] font-medium">{w.issn}</label>
            <input id="embed-issn" className="input font-mono" value={issn} onChange={e => setIssn(e.target.value)} placeholder="0000-0000" aria-describedby="embed-issn-help" />
            <p id="embed-issn-help" className="mt-1.5 text-[14px]" style={{ color: issn && !validIssn ? 'var(--posi-caution)' : 'var(--muted)' }}>
              {issn && !validIssn ? w.badIssn : w.issnHelp}
            </p>
          </div>
        ) : (
          <div>
            <label htmlFor="embed-core" className="mb-2 block text-[16px] font-medium">{w.journal}</label>
            <select id="embed-core" className="input" value={code} onChange={e => setCode(e.target.value)}>
              {core.map(j => <option key={j.code} value={j.code}>{j.title}</option>)}
            </select>
            <p className="mt-1.5 text-[14px]" style={{ color: 'var(--muted)' }}>{w.coreHelp}</p>
          </div>
        )}

        <div>
          <label htmlFor="embed-style" className="mb-2 block text-[16px] font-medium">{w.style}</label>
          <select id="embed-style" className="input" value={style} onChange={e => setStyle(Number(e.target.value))}>
            {marks.map((m, i) => <option key={m.file} value={i}>{m.label}</option>)}
          </select>
        </div>
      </div>

      <div className="min-w-0 space-y-3">
        <div className="flex items-center justify-center p-5 rounded-[20px]" style={{ background: /dark/.test(mark.file) ? '#26251e' : 'var(--surface)', minHeight: 170 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/logos/${mark.file}`} alt={alt} width={mark.width} height={mark.height} style={{ maxWidth: '100%', height: 'auto' }} />
        </div>
        <pre className="code whitespace-pre-wrap break-all" aria-label={w.code}><code>{html}</code></pre>
        <div className="flex items-center gap-3">
          <button type="button" className="btn btn-primary" onClick={copy} disabled={!ready}>{copied ? w.copied : w.copy}</button>
          {!ready && <span className="text-[14px]" style={{ color: 'var(--muted)' }}>{w.first}</span>}
        </div>
      </div>
    </div>
  )
}
