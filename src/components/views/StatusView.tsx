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

const en = {
  title: 'Status',
  intro: 'Each row below is checked live from the browser when this page opens; none is a fixed label. A service that does not answer from the current network is shown as unreachable, which can also mean a local network or content blocker is in the way. The probes are the lightest read each service offers and carry no query about the visitor.',
  recheck: 'Check again',
  checking: 'Checking…',
  unknown: 'Not checked yet',
  ok: 'Reachable',
  http: 'Answered HTTP {status}',
  unreachable: 'Unreachable from this browser',
  busyOrUnreachable: 'Busy or unreachable (its shared request limit may be used up)',
  ms: '{ms} ms',
  checkedAt: 'checked {time}',
  services: {
    'data-layer': ['POSI data layer', 'data.posi.panorama-sg.com'],
    openalex: ['OpenAlex', 'Publication search'],
    crossref: ['Crossref', 'Publication search and integrity notices'],
    europepmc: ['Europe PMC', 'Search and full-text discovery'],
    'semantic-scholar': ['Semantic Scholar', 'Publication search'],
    ror: ['ROR', 'Institution search'],
  } as Record<string, [name: string, purpose: string]>,
  dataTitle: 'Data in this build',
  siteSnapshot: 'Site data snapshot',
  upstreamSnapshot: 'Data layer snapshot (live)',
  latestRelease: 'Latest data release (live)',
  rankingRelease: 'Rating release shown on this site',
  rankingCutoff: 'Rating data cutoff',
  lag: 'Snapshot lag',
  lagDays: '{n} day(s) behind the data layer',
  lagNone: 'In step with the data layer',
  lagUnknown: 'Unknown: the data layer did not answer, or its pointer was unreadable',
  issuesTitle: 'Known issues detected by these checks',
  issuesNone: 'None detected by the checks above. That is not a guarantee that everything works; it means only that these probes answered.',
  issueUnreachable: '{service} did not answer from this browser.',
  issueBusy: '{service} is busy or unreachable. All its anonymous users share one request limit, and the browser cannot tell a used-up limit from a network failure. Publication search continues with the other sources.',
  issueHttp: '{service} answered HTTP {status}.',
  issueLag: 'The site snapshot is {n} day(s) behind the data layer; a data sync is pending or stuck.',
  historyTitle: 'Incident history',
  historyNone: 'No incidents are recorded on this page yet. When one is recorded it will appear here with its date; the absence of entries is not a claim that nothing has ever gone wrong.',
}
const WORDS: Record<'en' | 'zh-Hans', typeof en> = {
  en,
  'zh-Hans': {
    title: '服务状态',
    intro: '以下各行均在打开本页时由浏览器实时检查，并非固定的状态标签。某个服务从当前网络无法到达时会显示为不可达，这也可能意味着本地网络或内容拦截在起作用。探活请求是各服务最轻量的只读请求，不携带与访问者有关的查询。',
    recheck: '重新检查',
    checking: '检查中…',
    unknown: '尚未检查',
    ok: '可达',
    http: '返回 HTTP {status}',
    unreachable: '从本浏览器不可达',
    busyOrUnreachable: '繁忙或不可达（可能是共享限额已满）',
    ms: '{ms} 毫秒',
    checkedAt: '检查于 {time}',
    services: {
      'data-layer': ['POSI 数据层', 'data.posi.panorama-sg.com'],
      openalex: ['OpenAlex', '文献检索'],
      crossref: ['Crossref', '文献检索与诚信通知'],
      europepmc: ['Europe PMC', '检索与全文发现'],
      'semantic-scholar': ['Semantic Scholar', '文献检索'],
      ror: ['ROR', '机构检索'],
    },
    dataTitle: '本构建的数据',
    siteSnapshot: '站点数据快照',
    upstreamSnapshot: '数据层快照（实时）',
    latestRelease: '最新数据发布（实时）',
    rankingRelease: '本站展示的评级发布',
    rankingCutoff: '评级数据截止日',
    lag: '快照滞后',
    lagDays: '落后数据层 {n} 天',
    lagNone: '与数据层同步',
    lagUnknown: '未知：数据层未响应，或其指针不可读',
    issuesTitle: '上述检查发现的已知问题',
    issuesNone: '上述检查未发现问题。这不保证一切正常，只说明这些探活请求得到了响应。',
    issueUnreachable: '{service} 从本浏览器未响应。',
    issueBusy: '{service} 繁忙或不可达。其匿名用户共用同一请求限额，浏览器无法区分限额已满与网络故障。文献检索仍会使用其他来源。',
    issueHttp: '{service} 返回 HTTP {status}。',
    issueLag: '站点快照落后数据层 {n} 天；数据同步待执行或已卡住。',
    historyTitle: '事件历史',
    historyNone: '本页尚未记录任何事件。有记录时会带日期列在这里；没有条目不等于从未出过问题。',
  },
}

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
