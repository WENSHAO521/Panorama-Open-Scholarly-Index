// One badge for a journal's POSI grades, the same everywhere a journal is
// listed: collection tier, AJR rating, Citation Quartile and POSI Zone, as
// a row of pills led by "POSI" so it reads as POSI's own
// grading, not another database's labels. Hook-free: renders on static
// pages and inside client components alike.

import { Fragment } from 'react'
import Link from 'next/link'
import type { CitationQuartile, PosiZone, ZoneStatus } from '@/lib/evaluation/rules'
import { quartileLabel } from '@/lib/evaluation/display'
import type { Locale } from '@/i18n/config'
import { localizedHref } from '@/i18n/alternates'
import { text as en } from '@/i18n/pages/en/PosiGrades'
import { text as zhHans } from '@/i18n/pages/zh-Hans/PosiGrades'
import { text as zhHant } from '@/i18n/pages/zh-Hant/PosiGrades'
import { text as ko } from '@/i18n/pages/ko/PosiGrades'
import { text as fr } from '@/i18n/pages/fr/PosiGrades'
import { text as es } from '@/i18n/pages/es/PosiGrades'
import { text as ja } from '@/i18n/pages/ja/PosiGrades'

export type GradeTier = 'core' | 'indexed'

export interface PosiGradesProps {
  tier: GradeTier
  ajr?: string | null
  quartile?: CitationQuartile | null
  quartileProvisional?: boolean
  zone?: PosiZone | null
  zoneStatus?: ZoneStatus
  /** Show the quartile and zone slots even when not yet assigned. */
  showEmpty?: boolean
  size?: 'sm' | 'md'
  /** Language of the badge's words and of its link. */
  locale?: Locale
}

type Seg = { key: string; text: string; title: string; look?: 'strong' | 'brand' | 'open' }

// The badge's words in each language. The grade codes themselves (AJR, C-Q1, Zone) are the same everywhere.
const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function PosiGrades({ tier, ajr, quartile, quartileProvisional, zone, zoneStatus = 'official', showEmpty = false, size = 'sm', locale = 'en' }: PosiGradesProps) {
  const w = WORDS[locale]
  const segs: Seg[] = [{ key: 'tier', text: w[tier], title: tier === 'core' ? w.coreTitle : w.indexedTitle, look: tier === 'core' ? 'brand' : undefined }]
  if (ajr) segs.push({ key: 'ajr', text: `AJR ${ajr}`, title: w.ajrTitle })
  const q = quartileLabel(quartile)
  if (q && quartile) {
    segs.push({ key: 'q', text: quartileProvisional ? `${q} ${w.provisional}` : q, title: quartileProvisional ? `${w.provisionalTitle}${w.quartileTitle}` : w.quartileTitle, look: quartileProvisional ? 'open' : quartile === 'Q1' ? 'strong' : quartile === 'Q2' ? 'brand' : undefined })
  } else if (showEmpty) {
    segs.push({ key: 'q', text: w.cqUnranked, title: w.cqUnrankedTitle, look: 'open' })
  }
  if (zone && zoneStatus !== 'not_assigned') {
    const provisional = zoneStatus === 'provisional'
    segs.push({ key: 'z', text: provisional ? `${w.zone} ${zone} ${w.provisional}` : `${w.zone} ${zone}`, title: `${w.zoneTitle.replace('{zone}', String(zone)).replace('{share}', w.share[zone])}${provisional ? w.zoneProvisional : ''}`, look: provisional ? 'open' : zone === 1 ? 'brand' : undefined })
  } else if (showEmpty) {
    segs.push({ key: 'z', text: w.zoneUnassigned, title: w.zoneUnassignedTitle, look: 'open' })
  }

  const label = segs.map(x => x.text).join(w.sep)
  return (
    <Link href={localizedHref(locale, '/grades/')} prefetch={false} aria-label={w.label.replace('{list}', label)}
      className={`grades${size === 'md' ? ' grades--md' : ''}`}>
      <span data-lead="" title={w.own}>POSI</span>{' '}
      {segs.map(x => <Fragment key={x.key}><span title={x.title} {...(x.look && { [`data-${x.look}`]: '' })}>{x.text}</span>{' '}</Fragment>)}
    </Link>
  )
}
