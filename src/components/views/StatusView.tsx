'use client'

// Status (/status/): what is actually reachable from this browser right
// now, plus the build's own data facts. Every service row is a live
// probe (src/lib/status-checks.ts) — there is no fixed "operational"
// label, and a check that has not run or could not run says so.

import { localizedHref } from '@/i18n/alternates'
import { PageHeader } from '@/components/db'
import { useCallback, useEffect, useRef, useState } from 'react'
import { STATUS_CHECKS, lagDays, runCheck, type CheckOutcome, type DataLayerCurrent } from '@/lib/status-checks'
import editions from '@/lib/data-editions.json'
import { RELEASE_ID, DATA_CUTOFF } from '@/lib/release'
import { useLocale } from '@/i18n/LocaleProvider'
import { fill } from '@/i18n/format'
import { text as en } from '@/i18n/pages/en/StatusView'
import { text as zhHans } from '@/i18n/pages/zh-Hans/StatusView'
import { text as zhHant } from '@/i18n/pages/zh-Hant/StatusView'
import { text as ko } from '@/i18n/pages/ko/StatusView'
import { text as fr } from '@/i18n/pages/fr/StatusView'
import { text as es } from '@/i18n/pages/es/StatusView'
import { text as ja } from '@/i18n/pages/ja/StatusView'
import type { Locale } from '@/i18n/config'

const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function StatusView() {
  const locale = useLocale()
  const w = WORDS[locale]
  const checkingAll = () => Object.fromEntries(STATUS_CHECKS.map(d => [d.id, { kind: 'checking' } as CheckOutcome]))
  const [outcomes, setOutcomes] = useState<Record<string, CheckOutcome>>(checkingAll)
  const [current, setCurrent] = useState<DataLayerCurrent | null>(null)
  const [running, setRunning] = useState(true)
  const generation = useRef(0)

  const run = useCallback(async () => {
    const gen = ++generation.current
    await Promise.all(STATUS_CHECKS.map(async def => {
      const { outcome, current: cur } = await runCheck(def)
      if (generation.current !== gen) return
      setOutcomes(prev => ({ ...prev, [def.id]: outcome }))
      // Every completed data-layer check replaces the pointer; a failed
      // recheck clears it instead of presenting the old one as live.
      if (def.id === 'data-layer') setCurrent(cur ?? null)
    }))
    if (generation.current === gen) setRunning(false)
  }, [])

  useEffect(() => { void run() }, [run])

  const lag = current ? lagDays(editions.snapshot, current.snapshot) : null
  const issues: string[] = []
  for (const def of STATUS_CHECKS) {
    const o = outcomes[def.id]
    if (o?.kind === 'unreachable') issues.push(fill(def.sharedLimit ? w.issueBusy : w.issueUnreachable, { service: w.services[def.id][0] }))
    if (o?.kind === 'http') issues.push(fill(w.issueHttp, { service: w.services[def.id][0], status: o.status }))
  }
  if (lag !== null && lag > 0) issues.push(fill(w.issueLag, { n: lag }))

  const label = (o: CheckOutcome | undefined, sharedLimit?: boolean) => {
    if (!o || o.kind === 'unknown') return w.unknown
    if (o.kind === 'checking') return w.checking
    if (o.kind === 'ok') return w.ok
    if (o.kind === 'http') return fill(w.http, { status: o.status })
    return sharedLimit ? w.busyOrUnreachable : w.unreachable
  }

  return (
    <div>
      <PageHeader tone="olive" art="signal" locale={locale} title={w.title} crumbs={[{ label: 'POSI', href: localizedHref(locale, '/') }, { label: w.title }]}>
        <p>{w.intro}</p>
      </PageHeader>
      <button type="button" onClick={() => { setRunning(true); setOutcomes(checkingAll()); void run() }} disabled={running}
        className="btn mb-8" aria-disabled={running}>
        {running ? w.checking : w.recheck}
      </button>
      <div className="ledger-scroll mb-20">
        <table className="ledger ledger--stack ledger--mid">
          <tbody>
            {STATUS_CHECKS.map(def => {
              const o = outcomes[def.id]
              return (
                <tr key={def.id}>
                  <td><span className="h3">{w.services[def.id][0]}</span><span className="block text-[15px]" style={{ color: 'var(--muted)' }}>{w.services[def.id][1]}</span></td>
                  <td className="min-w-[120px]" aria-live="polite">
                    <span className="inline-flex items-start gap-2.5"><i aria-hidden className="tag-dot mt-2" style={{ background: !o || o.kind === 'unknown' || o.kind === 'checking' ? 'var(--posi-faint)' : o.kind === 'ok' ? 'var(--posi-success)' : 'var(--posi-danger)' }} />{label(o, def.sharedLimit)}</span>
                  </td>
                  <td className="num" style={{ color: 'var(--muted)' }}>
                    {o && 'ms' in o && o.kind !== 'unreachable' ? `${fill(w.ms, { ms: o.ms })} · ${fill(w.checkedAt, { time: new Date(o.at).toLocaleTimeString(locale) })}` : ''}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <h2 className="h2 mb-5">{w.dataTitle}</h2>
      <dl className="pairs pairs--wide mb-20">
        {[
          [w.siteSnapshot, editions.snapshot],
          [w.upstreamSnapshot, current?.snapshot ?? w.unknown],
          [w.latestRelease, current?.release ?? w.unknown],
          [w.rankingRelease, RELEASE_ID],
          [w.rankingCutoff, DATA_CUTOFF],
          [w.lag, lag === null ? w.lagUnknown : lag > 0 ? fill(w.lagDays, { n: lag }) : w.lagNone],
        ].map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <h2 className="h2 mb-5">{w.issuesTitle}</h2>
      {issues.length === 0
        ? <p className="mb-20 leading-relaxed" style={{ color: 'var(--muted)' }}>{w.issuesNone}</p>
        : <ul className="list-disc pl-5 mb-20 space-y-1">{issues.map(i => <li key={i}>{i}</li>)}</ul>}
      <h2 className="h2 mb-5">{w.historyTitle}</h2>
      <p className="leading-relaxed" style={{ color: 'var(--muted)' }}>{w.historyNone}</p>
    </div>
  )
}
