// A journal's citation indicators, each with its year, publication window, sample, citation data, version and data date.
// Hook-free: used by the static record pages, the record viewer and the in-browser journal profiles alike.
import { fmt } from './db'
import { WORDS as EVALUATION_WORDS } from './Evaluation'
import { fmtCoverage, fmtScore } from '@/lib/evaluation/display'
import type { MetricStatement } from '@/lib/evaluation/metrics'
import type { Locale } from '@/i18n/config'
import { text as en } from '@/i18n/pages/en/IndicatorTable'
import { text as zhHans } from '@/i18n/pages/zh-Hans/IndicatorTable'
import { text as zhHant } from '@/i18n/pages/zh-Hant/IndicatorTable'
import { text as ko } from '@/i18n/pages/ko/IndicatorTable'
import { text as fr } from '@/i18n/pages/fr/IndicatorTable'
import { text as es } from '@/i18n/pages/es/IndicatorTable'
import { text as ja } from '@/i18n/pages/ja/IndicatorTable'

const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

/** The section's title, for the page that places the table under its own heading. */
export const indicatorTitle = (locale: Locale) => WORDS[locale].title

export function IndicatorTable({ rows, locale = 'en' }: { rows: MetricStatement[]; locale?: Locale }) {
  const w = WORDS[locale]
  const small = 'block text-[13px] leading-snug'
  const muted = { color: 'var(--muted)' }
  return (
    <div>
      <p className="mb-5 max-w-[70ch] text-[15px]" style={muted}>{w.lead}</p>
      <div className="ledger-scroll">
        <table className="ledger ledger--stack">
          <thead><tr>{w.th.map((h, i) => <th key={h} className={i === 1 ? 'num' : undefined}>{h}</th>)}</tr></thead>
          <tbody>
            {rows.map(m => {
              const reason = m.value === null ? EVALUATION_WORDS[locale].panel.reason(m.reason, m.items) : null
              return (
                <tr key={m.id}>
                  <td className="text-[15px]"><span className="font-medium">{m.id.toUpperCase()}</span><span className={small} style={muted}>{w.names[m.id]}</span></td>
                  <td data-l={w.th[1]} className="num">{m.value === null ? <span className="text-[15px]" style={muted}>{w.notComputed}</span> : fmtScore(m.value)}</td>
                  <td data-l={w.th[2]} className="text-[15px]">
                    <span className="tnum">{m.metric_year ?? w.notStated}</span>
                    {m.window && <span className={small} style={muted}>{w.published(`${m.window.start}–${m.window.end}`)}</span>}
                  </td>
                  <td data-l={w.th[3]} className="text-[15px]">
                    {m.items === null ? w.notStated : w.items(fmt(m.items, locale))}
                    {(m.reliability || reason) && <span className={small} style={muted}>{m.reliability ? w.reliability[m.reliability] : reason}</span>}
                  </td>
                  <td data-l={w.th[4]} className="text-[15px] tnum">{m.coverage === null ? w.notStated : fmtCoverage(m.coverage)}</td>
                  <td data-l={w.th[5]} className="text-[15px]">
                    <span className="whitespace-nowrap font-mono text-[13px]">{m.version ?? w.notStated}</span>
                    {m.data_date && <span className={`${small} whitespace-nowrap font-mono`} style={muted}>{m.data_date}</span>}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-3 max-w-[70ch] text-[14px]" style={muted}>{w.note}</p>
    </div>
  )
}
