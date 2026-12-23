// A journal's Citation Ranking in every edition that ranked it, newest
// first. Hook-free: used by the static record pages and the in-browser
// journal profiles alike. Each edition is frozen as published and computed
// under its own methodology version, so a change between years reflects both
// the journal and its category that year.

import Link from 'next/link'
import type { CitationQuartile, CitationRankingStatus, PosiZone, ZoneStatus } from '@/lib/evaluation/rules'
import { QuartileBadge, ZoneBadge } from './Evaluation'
import { fmt } from './db'
import type { Locale } from '@/i18n/config'
import { localizedHref } from '@/i18n/alternates'
import { subjectName } from '@/i18n/format'
import { text as en } from '@/i18n/pages/en/RankingHistory'
import { text as zhHans } from '@/i18n/pages/zh-Hans/RankingHistory'
import { text as zhHant } from '@/i18n/pages/zh-Hant/RankingHistory'
import { text as ko } from '@/i18n/pages/ko/RankingHistory'
import { text as fr } from '@/i18n/pages/fr/RankingHistory'
import { text as es } from '@/i18n/pages/es/RankingHistory'
import { text as ja } from '@/i18n/pages/ja/RankingHistory'

const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export interface RankingHistoryRow {
  year: number
  current: boolean
  cat: string | null
  catName: string | null
  rank: number | null
  total: number | null
  q: CitationQuartile | null
  zone: PosiZone | null
  zoneStatus: ZoneStatus | null
  status: CitationRankingStatus
}

/** One compact entry per edition: year and badges, then category and rank. */
export function RankingHistory({ rows, locale = 'en' }: { rows: RankingHistoryRow[]; locale?: Locale }) {
  if (!rows.length) return null
  const w = WORDS[locale]
  return (
    <div>
      <ol className="editions">
        {rows.map(r => {
          const href = r.cat ? localizedHref(locale, `${r.current ? '/rankings' : `/rankings/edition/${r.year}`}/${r.cat}/`) : null
          const catName = r.cat && r.catName ? subjectName(locale, r.cat, r.catName) : r.catName
          const zone = r.zone && r.zoneStatus !== 'not_assigned'
          return (
            <li key={r.year}>
              <div className="flex items-center justify-between gap-3">
                <span className="h3">
                  {r.year}{r.current && <span className="ml-2 font-sans text-[14px]" style={{ color: 'var(--muted)' }}>{w.current}</span>}
                </span>
                <span className="flex items-center gap-1.5">
                  <QuartileBadge q={r.q} provisional={r.status === 'provisional'} locale={locale} />
                  {zone && <ZoneBadge z={r.zone} status={r.zoneStatus!} locale={locale} />}
                </span>
              </div>
              <p className="mt-1 text-[14px] leading-snug" style={{ color: 'var(--muted)' }}>
                {href ? <Link href={href} className="tlink">{catName ?? r.cat}</Link> : (catName ?? r.cat ?? '–')}
                {r.rank != null && w.rank(<span className="font-mono tnum" style={{ color: 'var(--ink-2)' }}>{fmt(r.rank, locale)}</span>, fmt(r.total ?? 0, locale))}
              </p>
            </li>
          )
        })}
      </ol>
      <p className="mt-2.5 text-[13px] leading-snug" style={{ color: 'var(--posi-faint)' }}>
        {w.note}
      </p>
    </div>
  )
}
