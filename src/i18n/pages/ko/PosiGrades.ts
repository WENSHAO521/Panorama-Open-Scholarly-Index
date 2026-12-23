import { QUARTILE_TITLE, ZONE_SHARE } from './terms'
import type { text as en } from '../en/PosiGrades'

export const text: typeof en = {
  core: '핵심 컬렉션', coreTitle: '핵심 컬렉션: PQF 편집 평가를 거쳐 인증됨',
  indexed: '색인 등재', indexedTitle: '등록기관 메타데이터로 색인됨, 인증되지 않음',
  ajrTitle: 'AJR 등급: A+에서 D까지의 절대적 생애 주기 등급',
  provisional: '잠정', provisionalTitle: '잠정. ',
  cqUnranked: 'C-Q 순위 없음', cqUnrankedTitle: '인용 사분위: 아직 순위 없음',
  zone: 'Zone', zoneTitle: 'POSI Zone {zone}: PNCI 백분위 기준 PSC 분야의 {share}', zoneProvisional: '(잠정)',
  zoneUnassigned: 'Zone 미부여', zoneUnassignedTitle: 'POSI Zone: 아직 부여되지 않음',
  label: 'POSI 등급: {list}. POSI 등급 읽는 법', own: 'POSI 자체 등급', sep: ', ',
  quartileTitle: QUARTILE_TITLE, share: ZONE_SHARE,
}
