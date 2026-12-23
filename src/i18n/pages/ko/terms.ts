// Korean words that several page files share: evaluation states and factors, and what a DOI check found.
import type { ItemStatus } from '@/lib/certificate'
import type { PosiZone, PqfStatus } from '@/lib/evaluation/rules'

export const PQF_STATUS: Record<PqfStatus, string> = { eligible: '적격', review_required: '검토 필요', insufficient_evidence: '근거 부족', not_eligible: '부적격' }

/** The six PQF factors, in the order of the framework. */
export const PQF_FACTORS = ['학술지 투명성', '메타데이터 품질', '편집 거버넌스', '기술적 발견 가능성', '인용 가시성', '연구 진실성']

export const ZONE_SHARE: Record<PosiZone, string> = { 1: '상위 5%', 2: '상위 5~20%', 3: '상위 20~50%', 4: '하위 50%' }

export const QUARTILE_TITLE = 'PSC 분야 내 학술지의 PNCI 백분위를 바탕으로 한 POSI 인용 사분위.'

export const STATUS: Record<ItemStatus, string> = {
  indexed: 'POSI에 색인됨',
  not_journal: '학술지 문헌이 아님(도서, 데이터셋, 프리프린트 등)',
  no_issn: '학술지 논문이나 등록 레코드에 학술지 ISSN이 없음',
  not_found: 'Crossref, DataCite, Zenodo 및 OpenAlex에서 DOI를 찾을 수 없음',
  invalid: '유효한 DOI가 아님',
  error: '등록기관이 응답하지 않았습니다. 다시 시도하십시오.',
}
