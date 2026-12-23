import type { text as en } from '../en/RankingTable'

export const text: typeof en = {
  collection: '컬렉션', all: '전체({n})', core: '핵심 컬렉션({n})', indexed: '색인 등재({n})',
  find: '학술지 찾기', findPlaceholder: '학술지, 출판사 또는 ISSN 찾기',
  category: 'PSC 분야', allCategories: '전체 PSC 분야',
  quartile: '인용 사분위', allQuartiles: '전체 인용 사분위',
  zone: 'POSI Zone', allZones: '전체 POSI Zone',
  ajr: 'AJR 등급', allAjr: '전체 AJR 등급', rating: '등급 {r}',
  lifecycle: '생애 주기', allLifecycle: '전체 생애 주기 단계',
  lifecycles: { observation: '관찰 기간', early_stage: 'AJR-E(12~59개월)', mature: 'AJR-M(60개월 이상)' },
  status: '순위 상태', allStatus: '공식 및 잠정',
  cols: { rank: '순위', rankTitle: 'PSC 분야 내 순위', journal: '학술지', pnciTitle: 'POSI Normalized Citation Indicator(PNCI-1.0), 순위 산정 지표', percentile: '백분위', quartile: '인용 사분위', zone: 'POSI Zone', ajr: 'AJR', status: '상태' },
  coreCollection: '핵심 컬렉션', sep: ', ',
  none: '필터 조건에 맞는 순위 학술지가 없습니다.',
  pagination: '페이지 이동', previous: '이전', next: '다음', page: '{page} / {pages}페이지',
}
