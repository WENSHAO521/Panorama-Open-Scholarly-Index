// Evaluation display (POSI-EVAL-1.0). Presentation only: every label and
// threshold comes from src/lib/evaluation. Hook-free, so it renders on
// static pages and inside client components alike.

import Link from 'next/link'
import type { JournalEvaluation } from '@/lib/evaluation/journal'
import {
  AJR_MODEL_NAME, PCS_DISCLAIMER, PQF_DISCLAIMER, QUARTILE_TOOLTIP,
  type CitationQuartile, type CitationRankingStatus, type PosiZone, type ZoneStatus, type PqfStatus,
} from '@/lib/evaluation/rules'
import {
  NOT_AVAILABLE, NOT_YET_RANKED, RANKING_STATUS_LABEL, ZONE_SHARE, fmtCoverage, fmtDay, fmtPercentile, fmtPqf, fmtScore, fmtSnapshot,
  pqfStatusLabel, quartileLabel, rankingReason,
} from '@/lib/evaluation/display'
import type { Locale } from '@/i18n/config'
import { localizedHref } from '@/i18n/alternates'
import { formatDate, formatMonth, subjectName } from '@/i18n/format'

// The words of the badges below in Simplified Chinese; English uses the labels from lib/evaluation. Grade codes
// (C-Q1, Zone 1) are the same in every language.
const ZH = {
  notYetRanked: '尚未排名',
  provisional: '暂定',
  quartileTitle: 'POSI 引文分区，依据期刊在其 PSC 类别内的 PNCI 百分位划定。',
  noZone: '无 Zone',
  zoneTitle: 'POSI Zone {z}：按 PNCI 百分位位于期刊所属 PSC 类别的{share}',
  zoneProvisional: '（暂定：类别内期刊数为 30–49 种）',
  share: { 1: '前 5%', 2: '前 5%–20%', 3: '前 20%–50%', 4: '后 50%' } as Record<PosiZone, string>,
  status: {
    official: '正式', provisional: '暂定', insufficient_items: '数据不足', insufficient_category: '类别规模不足',
    incomplete_coverage: '引文覆盖不完整', observation: '观察期', not_available: '尚未排名',
  } as Record<CitationRankingStatus, string>,
}

/** The label of a ranking status in the language. */
export function rankingStatusLabel(status: CitationRankingStatus, locale: Locale = 'en'): string {
  return locale === 'zh-Hans' ? ZH.status[status] : RANKING_STATUS_LABEL[status]
}

/** Citation Quartile chip, C-Q1 … C-Q4; one accent stepped in strength. */
export function QuartileBadge({ q, provisional = false, locale = 'en' }: { q: CitationQuartile | null | undefined; provisional?: boolean; locale?: Locale }) {
  const zh = locale === 'zh-Hans'
  const label = quartileLabel(q)
  if (!label || !q) return <span style={{ color: 'var(--posi-faint)' }}>{zh ? ZH.notYetRanked : NOT_YET_RANKED}</span>
  const tip = zh ? ZH.quartileTitle : QUARTILE_TOOLTIP
  const look = ({ Q1: 'strong', Q2: 'brand', Q3: undefined, Q4: undefined } as const)[q]
  return (
    <span className="tag" data-look={provisional ? 'open' : look} title={provisional ? `${zh ? `${ZH.provisional}。` : 'Provisional. '}${tip}` : tip}>
      {provisional ? (zh ? `${ZH.provisional} ${label}` : `Provisional ${label}`) : label}
    </span>
  )
}

/** POSI Zone chip: numbered and outlined, distinct from the filled quartile chips. */
export function ZoneBadge({ z, status = 'official', long = false, locale = 'en' }: { z: PosiZone | null | undefined; status?: ZoneStatus; long?: boolean; locale?: Locale }) {
  const zh = locale === 'zh-Hans'
  if (!z || status === 'not_assigned') return <span style={{ color: 'var(--posi-faint)' }}>{zh ? ZH.noZone : 'No zone'}</span>
  const provisional = status === 'provisional'
  const share = zh ? ZH.share[z] : ZONE_SHARE[z]
  return (
    <span className="tag" data-look={provisional ? 'open' : z === 1 ? 'strong' : z === 2 ? 'brand' : undefined} title={zh
        ? `${ZH.zoneTitle.replace('{z}', String(z)).replace('{share}', share)}${provisional ? ZH.zoneProvisional : ''}`
        : `POSI Zone ${z}: ${ZONE_SHARE[z]} of the journal’s PSC category by PNCI percentile${provisional ? ' (provisional: category of 30–49 journals)' : ''}`}>
      {provisional ? (zh ? `${ZH.provisional} ` : 'Provisional ') : ''}Zone {z}{long ? ` · ${share}` : ''}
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

// The words of the evaluation panel and cards. English uses the labels from lib/evaluation, so the English pages keep
// exactly the wording the rules define.
const PANEL_EN = {
  notAvailable: NOT_AVAILABLE,
  ajrTitle: 'AJR Rating: an absolute lifecycle rating, not a quartile', rating: (r: string) => `Rating ${r}`,
  coreCollection: 'Core Collection', status: 'Status', certified: 'Eligible, certified', notCertified: 'Indexed, not certified',
  pqfScore: 'PQF score', notAssessed: 'Not assessed', eligibility: 'Eligibility', pqfStatus: (s: PqfStatus | null | undefined) => pqfStatusLabel(s),
  pqfDisclaimer: PQF_DISCLAIMER, pcsDisclaimer: PCS_DISCLAIMER, quartileTooltip: QUARTILE_TOOLTIP,
  devRating: 'Journal Development Rating', lifecycle: 'Lifecycle', model: AJR_MODEL_NAME as Record<string, string>,
  months: (n: number) => `${n} months since first publication`,
  provisionalScore: 'Provisional score: evidence coverage below the official threshold',
  observationModel: 'Observation', observation: 'Observation period', ajrmNotYet: 'AJR-M: not yet rated', ajrmNot: 'AJR-M: not rated', notRated: 'Not rated', notYetRated: 'Not yet rated',
  rated: 'Rated', reRated: 'Core Collection journals are re-rated every month',
  citationPerformance: 'Citation Performance', method: 'Method', notComputed: 'Not computed',
  pcsNote: 'Supplementary; does not determine rank, quartile or zone', eligibleItems: 'Eligible items',
  coverage: (c: string) => `Citation coverage ${c}`, pscRank: 'PSC Citation Rank', percentile: 'Percentile', citationQuartile: 'Citation Quartile',
  noZoneProvisional: 'No zone for a provisional ranking', noZoneSmall: 'No zone: category has fewer than 30 ranked journals',
  rankingStatus: 'Ranking status', snapshot: 'Snapshot', notYetGenerated: 'Not yet generated', statusLabel: RANKING_STATUS_LABEL as Record<CitationRankingStatus, string>,
  reason: (r: string | null | undefined, items?: number | null) => rankingReason(r, items),
  day: (d: string | null | undefined) => fmtDay(d), month: (d: string | null | undefined) => fmtSnapshot(d),
  rankIn: (rank: React.ReactNode, cat: React.ReactNode) => <>{rank} in {cat}</>,
  passed: 'Passed editorial evaluation under the POSI Quality Framework.', listed: 'Listed in the journal directory. Certification is by application.',
  apply: 'Apply for certification', whatPqf: 'What PQF measures',
  autoPqf: (score: React.ReactNode, version: string) => <>Automated pre-screen: {score} ({version}), not an admission decision.</>,
  pqfFramework: 'Eligibility framework; not a citation metric.', ajrLifecycle: 'AJR lifecycle', aboutAjr: 'About AJR', ratedOn: (d: string) => ` · rated ${d}`,
  provisionalScoreEnd: '.', citationRanking: 'Citation ranking', rankingMethod: 'Ranking method',
  inCategory: (cat: React.ReactNode, p: string) => <>In {cat} · percentile {p}</>,
  pnci: (v: React.ReactNode) => <>PNCI {v}</>, notAvailableLower: NOT_AVAILABLE.toLowerCase(),
  itemsCount: (n: number) => `${n} eligible items`, itemsNA: 'eligible items not available', coverageShort: (c: string) => ` · coverage ${c}`,
  snapshotLine: (s: string) => `Snapshot: ${s}`, notYetGeneratedLower: 'not yet generated', stop: '.',
  categoryName: (_id: string, name: string) => name,
}
type PanelWords = typeof PANEL_EN

const ZH_REASON: Record<string, string> = {
  no_eligible_items: '引文窗口内无合格的可引文献',
  citation_coverage_below_90: '获取到引文数据的合格文献不足 90%',
  fewer_than_10_items: '合格的可引文献少于 10 篇',
  no_pnci: '尚未计算 PNCI',
  no_rankable_category: '无高置信度 PSC 类别（多学科或暂定分类）',
  fewer_than_20_items: '合格的可引文献少于 20 篇',
  fewer_than_2_publication_years: '合格文献仅来自单一出版年份',
  category_below_20: '该 PSC 类别中可排名期刊少于 20 种',
}
const ZH_PQF: Record<PqfStatus, string> = { eligible: '符合条件', review_required: '需复核', insufficient_evidence: '证据不足', not_eligible: '不符合条件' }

const PANEL_ZH: PanelWords = {
  notAvailable: '暂无',
  ajrTitle: 'AJR 评级：依据期刊生命周期给出的绝对评级，并非分区', rating: r => `评级 ${r}`,
  coreCollection: '核心合集', status: '状态', certified: '符合条件，已认证', notCertified: '已收录，未认证',
  pqfScore: 'PQF 得分', notAssessed: '未评估', eligibility: '资格', pqfStatus: s => (s ? ZH_PQF[s] : '未评估'),
  pqfDisclaimer: 'PQF 是资格与质量框架评估，并非引文排名指标，不决定引文分区或 POSI Zone。',
  pcsDisclaimer: 'PCS 是补充性引文指标，不决定 POSI 官方引文排名、引文百分位、引文分区或 POSI Zone。',
  quartileTooltip: ZH.quartileTitle,
  devRating: '期刊发展评级', lifecycle: '生命周期', model: { Observation: '观察期', 'AJR-E': '早期期刊评级', 'AJR-M': '成熟期刊评级' },
  months: n => `首次出版至今 ${n} 个月`,
  provisionalScore: '暂定分值：证据覆盖率低于正式阈值',
  observationModel: '观察期', observation: '观察期', ajrmNotYet: 'AJR-M：尚未评级', ajrmNot: 'AJR-M：未评级', notRated: '未评级', notYetRated: '尚未评级',
  rated: '评级日期', reRated: '核心合集期刊每月重新评级',
  citationPerformance: '引文表现', method: '方法', notComputed: '未计算',
  pcsNote: '补充指标，不决定排名、分区或 Zone', eligibleItems: '合格文献数',
  coverage: c => `引文覆盖率 ${c}`, pscRank: 'PSC 引文排名', percentile: '百分位', citationQuartile: '引文分区',
  noZoneProvisional: '暂定排名不划定 Zone', noZoneSmall: '无 Zone：该类别已排名期刊少于 30 种',
  rankingStatus: '排名状态', snapshot: '快照', notYetGenerated: '尚未生成', statusLabel: ZH.status,
  reason: (r, items) => {
    if (!r) return null
    if ((r === 'fewer_than_20_items' || r === 'fewer_than_10_items') && typeof items === 'number' && Number.isFinite(items)) return `合格文献 ${Math.round(items)} 篇`
    return ZH_REASON[r] ?? r.replace(/_/g, ' ')
  },
  day: d => (d && /^\d{4}-\d{2}-\d{2}$/.test(d) ? formatDate('zh-Hans', d) : null),
  month: d => (d && /^\d{4}-\d{2}-\d{2}$/.test(d) ? formatMonth('zh-Hans', d) : '尚未生成'),
  rankIn: (rank, cat) => <>{rank}（{cat}）</>,
  passed: '已依据 POSI 质量框架通过编辑评审。', listed: '已列入期刊目录。认证须经申请。',
  apply: '申请认证', whatPqf: 'PQF 评估内容',
  autoPqf: (score, version) => <>自动预筛结果：{score}（{version}），并非入选决定。</>,
  pqfFramework: '资格评估框架，并非引文指标。', ajrLifecycle: 'AJR 生命周期评级', aboutAjr: '关于 AJR', ratedOn: d => ` · 评级于 ${d}`,
  provisionalScoreEnd: '。', citationRanking: '引文排名', rankingMethod: '排名方法',
  inCategory: (cat, p) => <>所属类别：{cat} · 百分位 {p}</>,
  pnci: v => <>PNCI {v}</>, notAvailableLower: '暂无',
  itemsCount: n => `合格文献 ${n} 篇`, itemsNA: '合格文献数暂无', coverageShort: c => ` · 覆盖率 ${c}`,
  snapshotLine: s => `快照：${s}`, notYetGeneratedLower: '尚未生成', stop: '。',
  categoryName: (id, name) => subjectName('zh-Hans', id, name),
}

const PANEL: Record<Locale, PanelWords> = { en: PANEL_EN, 'zh-Hans': PANEL_ZH }

export function AjrRatingBadge({ rating, locale = 'en' }: { rating: string | null | undefined; locale?: Locale }) {
  const t = PANEL[locale]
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
  const t = PANEL[locale]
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

const PENDING: Record<Locale, { title: string; body: string; note: string }> = {
  en: {
    title: 'The first ranking edition is in preparation',
    body: 'The first Citation Ranking edition under POSI-EVAL-1.0 (PNCI-1.0) is computed from item-level citation data in the next data cycle. Until then no journal has a rank, quartile or zone.',
    note: 'The earlier PCS-based quartiles (PCS-Q) were retired on 28 September 2026: PCS is a supplementary indicator and no longer determines any rank, quartile or zone.',
  },
  'zh-Hans': {
    title: '首个排名版本正在编制中',
    body: '依据 POSI-EVAL-1.0（PNCI-1.0）编制的首个引文排名版本，将在下一个数据周期依据篇级引文数据计算。在此之前，所有期刊均无排名、引文分区或 POSI Zone。',
    note: '此前基于 PCS 的分区（PCS-Q）已于 2026 年 9 月 28 日停用：PCS 仅为补充指标，不再决定任何排名、分区或 Zone。',
  },
}

/** Shown until the first PNCI-1.0 Citation Ranking edition is published. */
export function RankingsPending({ locale = 'en' }: { locale?: Locale }) {
  const t = PENDING[locale]
  return (
    <div className="pending">
      <h2 className="h2">{t.title}</h2>
      <div><p>{t.body}</p><p>{t.note}</p></div>
    </div>
  )
}
