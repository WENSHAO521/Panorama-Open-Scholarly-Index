import { formatDate, formatMonth, subjectName } from '@/i18n/format'
import type * as en from '../en/Evaluation'
import { PQF_STATUS, QUARTILE_TITLE, ZONE_SHARE } from './terms'

export const badge: typeof en.badge = {
  notYetRanked: '아직 순위 없음', provisional: '잠정 ', provisionalTip: '잠정. ', quartileTitle: QUARTILE_TITLE,
  noZone: 'Zone 없음', zoneTitle: (z, share) => `POSI Zone ${z}: PNCI 백분위 기준 학술지가 속한 PSC 분야의 ${share}`,
  zoneProvisional: '(잠정: 학술지 30~49종 분야)',
  share: ZONE_SHARE,
  status: {
    official: '공식', provisional: '잠정', insufficient_items: '데이터 부족', insufficient_category: '분야 규모 미달',
    incomplete_coverage: '인용 데이터 범위 불완전', observation: '관찰 기간', not_available: '아직 순위 없음',
  },
}

const REASON: Record<string, string> = {
  no_eligible_items: '인용 기간 내 적격 인용 가능 문헌 없음',
  citation_coverage_below_90: '인용 데이터를 확보한 적격 문헌이 90% 미만',
  fewer_than_10_items: '적격 인용 가능 문헌 10건 미만',
  no_pnci: 'PNCI가 아직 산출되지 않음',
  no_rankable_category: '신뢰도 높은 PSC 분야 없음(다학제 또는 잠정 분류)',
  fewer_than_20_items: '적격 인용 가능 문헌 20건 미만',
  fewer_than_2_publication_years: '적격 문헌이 단일 출판 연도에만 있음',
  category_below_20: 'PSC 분야의 순위 대상 학술지 20종 미만',
}

export const panel: typeof en.panel = {
  notAvailable: '정보 없음',
  ajrTitle: 'AJR 등급: 절대적 생애 주기 등급이며 사분위가 아님', rating: r => `등급 ${r}`,
  coreCollection: '핵심 컬렉션', status: '상태', certified: '적격, 인증됨', notCertified: '색인 등재, 인증되지 않음',
  pqfScore: 'PQF 점수', notAssessed: '평가되지 않음', eligibility: '자격', pqfStatus: s => (s ? PQF_STATUS[s] : '평가되지 않음'),
  pqfDisclaimer: 'PQF는 자격 및 품질 체계에 관한 평가입니다. 인용 순위 지표가 아니며 인용 사분위나 POSI Zone을 결정하지 않습니다.',
  pcsDisclaimer: 'PCS는 보조 인용 지표이며 POSI의 공식 인용 순위, 인용 백분위, 인용 사분위 또는 POSI Zone을 결정하지 않습니다.',
  quartileTooltip: QUARTILE_TITLE,
  devRating: '학술지 발전 등급', lifecycle: '생애 주기', model: { Observation: '관찰 기간', 'AJR-E': '초기 단계 학술지 평가', 'AJR-M': '성숙 단계 학술지 평가' },
  months: n => `첫 발행 후 ${n}개월`,
  provisionalScore: '잠정 점수: 근거 확보율이 공식 기준 미만',
  observationModel: '관찰 기간', observation: '관찰 기간', ajrmNotYet: 'AJR-M: 아직 평가되지 않음', ajrmNot: 'AJR-M: 평가되지 않음', notRated: '평가되지 않음', notYetRated: '아직 평가되지 않음',
  rated: '평가일', reRated: '핵심 컬렉션 학술지는 매월 재평가합니다',
  citationPerformance: '인용 성과', method: '방법', notComputed: '산출되지 않음',
  pcsNote: '보조 지표로 순위, 사분위 또는 Zone을 결정하지 않음', eligibleItems: '적격 문헌',
  coverage: c => `인용 데이터 범위 ${c}`, pscRank: 'PSC 인용 순위', percentile: '백분위', citationQuartile: '인용 사분위',
  noZoneProvisional: '잠정 순위에는 Zone을 부여하지 않음', noZoneSmall: 'Zone 없음: 분야 내 순위 학술지 30종 미만',
  rankingStatus: '순위 상태', snapshot: '스냅샷', notYetGenerated: '아직 생성되지 않음', statusLabel: badge.status,
  reason: (r, items) => {
    if (!r) return null
    if ((r === 'fewer_than_20_items' || r === 'fewer_than_10_items') && typeof items === 'number' && Number.isFinite(items)) return `적격 문헌 ${Math.round(items)}건`
    return REASON[r] ?? r.replace(/_/g, ' ')
  },
  day: d => (d && /^\d{4}-\d{2}-\d{2}$/.test(d) ? formatDate('ko', d) : null),
  month: d => (d && /^\d{4}-\d{2}-\d{2}$/.test(d) ? formatMonth('ko', d) : '아직 생성되지 않음'),
  rankIn: (rank, cat) => <>{rank}({cat})</>,
  passed: 'POSI Quality Framework에 따른 편집 평가를 통과했습니다.', listed: '학술지 디렉터리에 등재되어 있습니다. 인증은 신청을 통해 이루어집니다.',
  apply: '인증 신청', whatPqf: 'PQF 평가 내용',
  autoPqf: (score, version) => <>자동 사전 심사: {score}({version}). 등재 결정이 아닙니다.</>,
  pqfFramework: '등재 자격 평가 체계이며 인용 지표가 아닙니다.', ajrLifecycle: 'AJR 생애 주기', aboutAjr: 'AJR 안내', ratedOn: d => ` · 평가일 ${d}`,
  provisionalScoreEnd: '.', citationRanking: '인용 순위', rankingMethod: '순위 산정 방법',
  inCategory: (cat, p) => <>분야: {cat} · 백분위 {p}</>,
  pnci: v => <>PNCI {v}</>, notAvailableLower: '정보 없음',
  itemsCount: n => `적격 문헌 ${n}건`, itemsNA: '적격 문헌 수 정보 없음', coverageShort: c => ` · 데이터 범위 ${c}`,
  snapshotLine: s => `스냅샷: ${s}`, notYetGeneratedLower: '아직 생성되지 않음', stop: '.',
  categoryName: (id, name) => subjectName('ko', id, name),
}

export const pending: typeof en.pending = {
  title: '첫 번째 순위판을 준비하고 있습니다',
  body: 'POSI-EVAL-1.0(PNCI-1.0)에 따른 첫 번째 인용 순위판은 다음 데이터 주기에 문헌 단위 인용 데이터로 산출됩니다. 그때까지는 어떤 학술지에도 순위, 사분위 또는 Zone이 없습니다.',
  note: '이전의 PCS 기반 사분위(PCS-Q)는 2026년 9월 28일에 폐지되었습니다. PCS는 보조 지표이며 더 이상 순위, 사분위 또는 Zone을 결정하지 않습니다.',
}
