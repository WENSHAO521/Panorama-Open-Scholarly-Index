import type { text as en } from '../en/RankingViews'

export const text: typeof en = {
  editions: '순위판', edition: '판', current: ' · 현재',
  title: '학술지 인용 순위', titleYear: '{year}년 학술지 인용 순위', rankings: '순위', download: '{year}년 자료 다운로드',
  leadA: '학술지 순위는 PSC 주제 분야 내에서 ',
  leadB: '(POSI Normalized Citation Indicator)를 기준으로 매깁니다. 인용 사분위와 POSI Zone은 적격 PSC 분야 내 PNCI 백분위를 바탕으로 합니다. 서로 다른 분야는 합산하지 않습니다. ',
  leadAvailable: '{cats}개 분야에서 학술지 {n}종의 순위를 매겼습니다. 스냅샷: {date}. ',
  methodologyPre: '자세한 내용: ', methodology: '평가 방법론', end: '.',
  stats: [
    ['순위 지표', 'PNCI', '같은 PSC 분야, 출판 연도 및 문헌 유형의 문헌과 비교한 문헌당 인용 수({pnci}). 1.00이 분야 평균입니다.'],
    ['인용 사분위', 'C-Q1~C-Q4', '중간 순위 백분위로 정하며 75 이상이 C-Q1입니다. 동점이면 순위와 백분위가 같습니다.'],
    ['POSI Zone', 'Zone 1~4', '같은 백분위를 기준으로 상위 5%, 상위 5~20%, 상위 20~50%, 하위 50%로 나눕니다. 공식 Zone은 분야 내 학술지가 {zone}종 이상이어야 합니다.'],
    ['최소 데이터', '{items}건 이상', '공식: 출판 연도 {years}개 이상에 걸친 적격 문헌 {items}건 이상과 인용 데이터 범위 {coverage}% 이상. {prov}~{max}건은 잠정입니다. 학술지가 {catq}종 미만인 분야는 순위를 매기지 않습니다.'],
  ],
  cats: '주제 분야', catsPending: '첫 번째 판이 발행되면 분야마다 별도의 순위가 제공됩니다.',
  notRanked: '순위 없음', core: '핵심 컬렉션 {n}종', sep: ', ',
  all: '전체 분야', highest: 'PNCI가 가장 높은 학술지, 상위 {n}종',
  highestNote: '둘러보기 편하도록 분야를 넘어 PNCI순으로 나열했습니다. 표시된 순위, 백분위, 사분위 및 Zone은 모두 학술지가 속한 PSC 분야 내에서의 위치입니다.',
  archived: '발행 당시의 {year}년 판입니다{snapshot}{archive}. 발행된 판은 변경하지 않으며, 각 연도는 명시된 방법론 버전({version}, {pnciVersion})에 따라 산출합니다. 따라서 각 판의 순위는 해당 연도의 학술지끼리만 비교할 수 있습니다. 핵심 컬렉션 여부와 AJR 등급은 학술지의 현재 상태를 나타내므로 현재 판에만 표시합니다.',
  snapshot: '(스냅샷: {date})', archive: ', 보관 자료 {archive}',
}
