// Evaluation display (POSI-EVAL-1.0). Presentation only: every label and
// threshold comes from src/lib/evaluation. Hook-free, so it renders on
// static pages and inside client components alike.

import Link from 'next/link'
import type { JournalEvaluation } from '@/lib/evaluation/journal'
import type { CitationQuartile, CitationRankingStatus, PosiZone, ZoneStatus } from '@/lib/evaluation/rules'
import { fmtCoverage, fmtPercentile, fmtPqf, fmtScore, quartileLabel } from '@/lib/evaluation/display'
import type { Locale } from '@/i18n/config'
import { localizedHref } from '@/i18n/alternates'
import * as en from '@/i18n/pages/en/Evaluation'
import * as zhHans from '@/i18n/pages/zh-Hans/Evaluation'
import * as zhHant from '@/i18n/pages/zh-Hant/Evaluation'
import * as ko from '@/i18n/pages/ko/Evaluation'
import * as fr from '@/i18n/pages/fr/Evaluation'
import * as es from '@/i18n/pages/es/Evaluation'
import * as ja from '@/i18n/pages/ja/Evaluation'

export const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

/** The label of a ranking status in the language. */
export function rankingStatusLabel(status: CitationRankingStatus, locale: Locale = 'en'): string {
  return WORDS[locale].badge.status[status]
}

/** Citation Quartile chip, C-Q1 … C-Q4; one accent stepped in strength. */
export function QuartileBadge({ q, provisional = false, locale = 'en' }: { q: CitationQuartile | null | undefined; provisional?: boolean; locale?: Locale }) {
  const w = WORDS[locale].badge
  const label = quartileLabel(q)
  if (!label || !q) return <span style={{ color: 'var(--posi-faint)' }}>{w.notYetRanked}</span>
  const tip = w.quartileTitle
  const look = ({ Q1: 'strong', Q2: 'brand', Q3: undefined, Q4: undefined } as const)[q]
  return (
    <span className="tag" data-look={provisional ? 'open' : look} title={provisional ? `${w.provisionalTip}${tip}` : tip}>
      {provisional ? `${w.provisional}${label}` : label}
    </span>
  )
}

/** POSI Zone chip: numbered and outlined, distinct from the filled quartile chips. */
export function ZoneBadge({ z, status = 'official', long = false, locale = 'en' }: { z: PosiZone | null | undefined; status?: ZoneStatus; long?: boolean; locale?: Locale }) {
  const w = WORDS[locale].badge
  if (!z || status === 'not_assigned') return <span style={{ color: 'var(--posi-faint)' }}>{w.noZone}</span>
  const provisional = status === 'provisional'
  const share = w.share[z]
  return (
    <span className="tag" data-look={provisional ? 'open' : z === 1 ? 'strong' : z === 2 ? 'brand' : undefined} title={`${w.zoneTitle(z, share)}${provisional ? w.zoneProvisional : ''}`}>
      {provisional ? w.provisional : ''}Zone {z}{long ? ` · ${share}` : ''}
    </span>
  )
}

export function RankingStatusBadge({ status, locale = 'en' }: { status: CitationRankingStatus; locale?: Locale }) {
  const official = status === 'official'
  return (
    <span className="tag whitespace-nowrap" style={official ? { color: 'var(--posi-brand)', background: 'var(--posi-brand-soft)', borderColor: 'transparent' } : status === 'provisional' ? { borderStyle: 'dashed' } : { color: 'var(--muted)' }}>
      {rankingStatusLabel(status, locale)}
    </span>
  )
}

export function AjrRatingBadge({ rating, locale = 'en' }: { rating: string | null | undefined; locale?: Locale }) {
  const t = WORDS[locale].panel
  if (!rating) return <span style={{ color: 'var(--posi-faint)' }}>{t.notAvailable}</span>
  return <span className="tag whitespace-nowrap" title={t.ajrTitle}>{t.rating(rating)}</span>
}

const mono = (s: string) => <span className="tnum">{s}</span>
type CardState = 'done' | 'pending' | 'none'
const CARD_DOT: Record<CardState, string> = { done: 'var(--posi-success)', pending: 'var(--posi-warning)', none: 'var(--posi-faint)' }

function Card({ title, version, state, value, children, action, wide = false }: {
  title: string; version?: string | null; state: CardState
  value: React.ReactNode; children?: React.ReactNode; action?: React.ReactNode; wide?: boolean
}) {
  return (
    <div className="stage" data-wide={wide || undefined}>
      <h3>{title}{version && <code>{version}</code>}</h3>
      <div className="stage__value"><i aria-hidden style={{ ['--dot' as string]: CARD_DOT[state] }} />{value}</div>
      {children && <div className="stage__note">{children}</div>}
      {action && <div className="stage__act">{action}</div>}
    </div>
  )
}

/**
 * The evaluation as status cards in the fixed order (Core Collection, PQF,
 * AJR, Citation Ranking). Laid out so the
 * state of each stage reads at a glance on the journal record. The AJR card
 * is shown for Core Collection journals only.
 */
export function EvaluationCards({ ev, core, autoPqf, showScores = false, locale = 'en' }: {
  ev: JournalEvaluation
  core: 'core' | 'indexed'
  autoPqf?: { total: number; version: string } | null
  /** Adds PCI and PCS, on pages that do not list them as figures. */
  showScores?: boolean
  locale?: Locale
}) {
  const t = WORDS[locale].panel
  const href = (p: string) => localizedHref(locale, p)
  const r = ev.ranking
  const ranked = r.rank != null
  const provisional = r.status === 'provisional'
  const a = ev.ajr
  const c = ev.citations
  const reason = t.reason(r.reason, c.eligibleItems)
  return (
    <div>
      <div className="stages">
        <Card title={t.coreCollection} state={core === 'core' ? 'done' : 'none'}
          value={core === 'core' ? <span>{t.certified}</span> : t.notCertified}
          action={core === 'core'
            ? <Link href={href('/core-collection/')} className="tlink">{t.coreCollection}</Link>
            : <Link href={href('/certification/')} className="tlink">{t.apply}</Link>}>
          <p>{core === 'core' ? t.passed : t.listed}</p>
        </Card>

        <Card title="PQF" version={ev.pqf.version} state={ev.pqf.status === 'eligible' ? 'done' : ev.pqf.score != null ? 'pending' : 'none'}
          value={ev.pqf.score != null ? <><span className="tnum">{fmtPqf(ev.pqf.score)}<small>/100</small></span><span className="tag">{t.pqfStatus(ev.pqf.status)}</span></> : t.notAssessed}
          action={<Link href={href('/pqf/')} className="tlink">{t.whatPqf}</Link>}>
          {autoPqf && ev.pqf.score == null && <p>{t.autoPqf(mono(String(autoPqf.total)), autoPqf.version)}</p>}
          <p>{t.pqfFramework}</p>
        </Card>

        {core === 'core' && <Card title={t.ajrLifecycle} version={a.version}
          state={a.score != null ? (a.status === 'provisional' ? 'pending' : 'done') : a.model === 'AJR-M' || a.lifecycle === 'observation' ? 'pending' : 'none'}
          value={a.score != null
            ? <span className="inline-flex flex-wrap items-center gap-2"><span className="tnum">{fmtScore(a.score)}<small>/100</small></span><AjrRatingBadge rating={a.rating} locale={locale} /></span>
            : a.lifecycle === 'observation' ? t.observation : a.model === 'AJR-M' && a.status === 'not_rated' ? t.notYetRated : t.notRated}
          action={<Link href={href('/ratings/')} className="tlink">{t.aboutAjr}</Link>}>
          <p>
            {a.model ? t.model[a.model] : t.notAvailable}
            {a.monthsSinceLaunch != null && ` · ${t.months(a.monthsSinceLaunch)}`}
            {t.day(a.ratedAt) && t.ratedOn(t.day(a.ratedAt)!)}
          </p>
          {a.score != null && a.status === 'provisional' && <p>{t.provisionalScore}{t.provisionalScoreEnd}</p>}
          {a.score == null && a.reason && <p>{a.reason}.</p>}
        </Card>}

        <Card wide={core !== 'core'} title={t.citationRanking} version={r.methodology} state={ranked ? (provisional ? 'pending' : 'done') : 'none'}
          value={ranked
            ? <span className="inline-flex flex-wrap items-center gap-2"><span className="tnum">{r.rank}<small>/{r.total}</small></span><QuartileBadge q={r.quartile} provisional={provisional} locale={locale} /><ZoneBadge z={r.zone} status={r.zoneStatus} locale={locale} /></span>
            : t.statusLabel[r.status]}
          action={<Link href={href('/methodology/#ranking')} className="tlink">{t.rankingMethod}</Link>}>
          {ranked && r.categoryId && <p>{t.inCategory(<Link href={href(`/rankings/${r.categoryId}/`)} className="tlink">{t.categoryName(r.categoryId, r.category ?? r.categoryId)}</Link>, fmtPercentile(r.percentile))}</p>}
          <p>
            {t.pnci(c.pnci != null ? mono(fmtScore(c.pnci)) : t.notAvailableLower)}
            {' · '}{c.eligibleItems != null ? t.itemsCount(c.eligibleItems) : t.itemsNA}
            {c.coverage != null && t.coverageShort(fmtCoverage(c.coverage))}
          </p>
          {!ranked && reason && !/^fewer_than_[12]0_items$/.test(r.reason ?? '') && <p>{reason}{t.stop}</p>}
          {ranked && !r.zone && <p>{provisional ? t.noZoneProvisional : t.noZoneSmall}{t.stop}</p>}
          {showScores && (c.pcs != null || (core === 'core' && c.pci != null)) && (
            <p>{core === 'core' && c.pci != null && <>PCI {mono(fmtScore(c.pci))}{c.pcs != null && ' · '}</>}{c.pcs != null && <>PCS {mono(fmtScore(c.pcs))}</>}</p>
          )}
          <p>{t.snapshotLine(r.snapshot ? t.month(r.snapshot) : t.notYetGeneratedLower)}</p>
        </Card>
      </div>
      <p className="mt-6 text-[14px] leading-relaxed" style={{ color: 'var(--muted)' }}>{t.pqfDisclaimer} {t.pcsDisclaimer}</p>
    </div>
  )
}

/** Shown until the first PNCI-1.0 Citation Ranking edition is published. */
export function RankingsPending({ locale = 'en' }: { locale?: Locale }) {
  const t = WORDS[locale].pending
  return (
    <div className="pending">
      <h2 className="h2">{t.title}</h2>
      <div><p>{t.body}</p><p>{t.note}</p></div>
    </div>
  )
}
