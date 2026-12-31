'use client'

// Reads the canonical data layer (posi-data-delivery) directly from the
// browser: current.json -> manifest.json -> SHA256SUMS. Nothing is proxied.

import { useEffect, useState } from 'react'
import { fmt } from './db'
import { useLocale } from '@/i18n/LocaleProvider'
import { text as en } from '@/i18n/pages/en/SnapshotPanel'
import { text as zhHans } from '@/i18n/pages/zh-Hans/SnapshotPanel'
import { text as zhHant } from '@/i18n/pages/zh-Hant/SnapshotPanel'
import { text as ko } from '@/i18n/pages/ko/SnapshotPanel'
import { text as fr } from '@/i18n/pages/fr/SnapshotPanel'
import { text as es } from '@/i18n/pages/es/SnapshotPanel'
import { text as ja } from '@/i18n/pages/ja/SnapshotPanel'
import type { Locale } from '@/i18n/config'

const BASE = 'https://data.posi.panorama-sg.com'

interface Current { snapshot: string; manifest: string; is_official_release: boolean; release?: string | null; latest_release?: string | null; note?: string }
type Manifest = Record<string, string | number | boolean | null>
interface Loaded { current: Current; manifest: Manifest; sums: { hash: string; path: string }[] }

const VERSION_KEYS = ['lifecycle_version', 'psc_crosswalk_version', 'ajr_e_version', 'ajr_m_version', 'rank_version', 'evidence_version', 'pcs_version', 'pci_version', 'pcs_q_version']
const COUNT_KEYS = ['journal_count', 'core_collection_count', 'benchmark_curated_count', 'benchmark_publisher_catalog_count', 'pcs_computed_count', 'pci_computed_count', 'early_stage_rated_count', 'citation_q_ranked_count']

const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function SnapshotPanel() {
  const locale = useLocale()
  const w = WORDS[locale]
  const [data, setData] = useState<Loaded | null>(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const current: Current = await fetch(`${BASE}/current.json`).then(r => { if (!r.ok) throw 0; return r.json() })
        const dir = current.manifest.replace(/manifest\.json$/, '')
        const [manifest, sumsText] = await Promise.all([
          fetch(`${BASE}${current.manifest}`).then(r => { if (!r.ok) throw 0; return r.json() }),
          fetch(`${BASE}${dir}SHA256SUMS`).then(r => (r.ok ? r.text() : '')),
        ])
        const sums = sumsText.trim().split('\n').filter(Boolean).map(line => {
          const [hash, ...rest] = line.trim().split(/\s+/)
          return { hash, path: rest.join(' ') }
        })
        if (!cancelled) setData({ current, manifest, sums })
      } catch {
        if (!cancelled) setError(true)
      }
    })()
    return () => { cancelled = true }
  }, [])

  if (error) {
    return (
      <div className="callout callout--warn">
        {w.failed}
      </div>
    )
  }

  if (!data) {
    return (
      <div className="space-y-3" aria-busy="true" aria-label={w.loading}>
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-4 rounded-[var(--radius)] animate-pulse" style={{ background: 'var(--posi-surface-sunken)', width: `${90 - i * 9}%` }} />
        ))}
      </div>
    )
  }

  const { current, manifest, sums } = data
  const dir = current.manifest.replace(/manifest\.json$/, '')

  return (
    <div className="space-y-12">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <p className="text-[14px]" style={{ color: 'var(--muted)' }}>{current.release ? w.release : w.snapshot}</p>
          <p className="release">{current.release ?? current.snapshot}</p>
          <p className="mt-2 text-[14px] leading-relaxed" style={{ color: 'var(--muted)' }}>
            {current.is_official_release
              ? w.official(<span className="font-mono">{current.snapshot}</span>)
              : current.latest_release
                ? w.since(<span className="font-mono">{current.latest_release}</span>)
                : w.pre}{' '}
            {w.cutoff(<span className="font-mono">{String(manifest.data_cutoff ?? 'n/a')}</span>)}
          </p>
          <dl className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1.5 text-[14px]">
            <dt style={{ color: 'var(--muted)' }}>{w.dataVersion}</dt>
            <dd className="font-mono truncate">{String(manifest.data_commit).slice(0, 12)}</dd>
            <dt style={{ color: 'var(--muted)' }}>{w.engineVersion}</dt>
            <dd className="font-mono truncate">{String(manifest.engine_commit).slice(0, 12)}</dd>
          </dl>
        </div>
        <div className="grid gap-x-6 gap-y-2 text-[14px] content-start sm:grid-cols-2">
          {VERSION_KEYS.filter(k => manifest[k]).map(k => (
            <div key={k} className="flex justify-between gap-2 py-1" style={{ borderBottom: '1px solid var(--posi-border-soft)' }}>
              <span style={{ color: 'var(--muted)' }}>{w.label(k)}</span>
              <span className="font-mono text-[13px]">{String(manifest[k])}</span>
            </div>
          ))}
        </div>
      </div>

      <dl className="figures">
        {COUNT_KEYS.filter(k => typeof manifest[k] === 'number').map(k => (
          <div key={k}>
            <dt>{w.label(k)}</dt>
            <dd>{fmt(Number(manifest[k]), locale)}</dd>
          </div>
        ))}
      </dl>

      <div className="ledger-scroll">
        <table className="ledger min-w-[640px]">
          <thead><tr><th>{w.file}</th><th>SHA-256</th><th><span className="sr-only">{w.open}</span></th></tr></thead>
          <tbody>
            {sums.map(s => (
              <tr key={s.path}>
                <td className="font-mono text-[14px]">{s.path}</td>
                <td className="font-mono text-[13px]" style={{ color: 'var(--muted)' }} title={s.hash}>{s.hash.slice(0, 16)}…</td>
                <td className="text-right">
                  <a href={`${BASE}${dir}${s.path}`} className="inline-flex items-center gap-1 tlink text-[14px]" target="_blank" rel="noopener noreferrer">
                    {w.open}
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
