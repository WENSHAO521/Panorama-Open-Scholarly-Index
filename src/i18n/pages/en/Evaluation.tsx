// English uses the labels and disclaimers of lib/evaluation, so the English pages keep exactly the wording the rules
// define. Grade codes (C-Q1, Zone 1) are the same in every language.
import {
  AJR_MODEL_NAME, PCS_DISCLAIMER, PQF_DISCLAIMER, QUARTILE_TOOLTIP,
  type CitationRankingStatus, type PosiZone, type PqfStatus,
} from '@/lib/evaluation/rules'
import { NOT_AVAILABLE, NOT_YET_RANKED, RANKING_STATUS_LABEL, ZONE_SHARE, fmtDay, fmtSnapshot, pqfStatusLabel, rankingReason } from '@/lib/evaluation/display'

/** The badges: citation quartile, POSI Zone and ranking status. */
export const badge = {
  notYetRanked: NOT_YET_RANKED, provisional: 'Provisional ', provisionalTip: 'Provisional. ', quartileTitle: QUARTILE_TOOLTIP,
  noZone: 'No zone', zoneTitle: (z: PosiZone, share: string) => `POSI Zone ${z}: ${share} of the journal’s PSC category by PNCI percentile`,
  zoneProvisional: ' (provisional: category of 30–49 journals)',
  share: ZONE_SHARE as Record<PosiZone, string>, status: RANKING_STATUS_LABEL as Record<CitationRankingStatus, string>,
}

/** The evaluation panel and cards. */
export const panel = {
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

/** Shown until the first ranking edition is published. */
export const pending = {
  title: 'The first ranking edition is in preparation',
  body: 'The first Citation Ranking edition under POSI-EVAL-1.0 (PNCI-1.0) is computed from item-level citation data in the next data cycle. Until then no journal has a rank, quartile or zone.',
  note: 'The earlier PCS-based quartiles (PCS-Q) were retired on 28 September 2026: PCS is a supplementary indicator and no longer determines any rank, quartile or zone.',
}
