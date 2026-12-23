import type { text as en } from '../en/SubjectsView'

export const text: typeof en = {
  title: '주제 분야',
  description: 'POSI 주제 분류(PSC): 6개 대분야와 42개 분야, 각 분야의 색인 학술지 및 순위 학술지 수.',
  journals: '학술지',
  lead: 'POSI 주제 분류(PSC) {version}은 OECD 연구개발 분야 분류에 따라 학술지를 {domains}개 대분야와 {cats}개 분야로 나눕니다. 학술지 순위는 이 분야 내에서 매깁니다. 학술지를 분류하는 방법: ',
  methodology: '평가 방법론',
  leadEnd: '.',
  cols: { code: '코드', category: '분야', indexed: '색인 학술지', ranked: '순위 학술지', core: '핵심 컬렉션' },
  rankings: '순위',
  other: '기타 그룹',
  multi: '다학제',
  multiNote: '여러 대분야에 걸친 종합 학술지. 분야별이 아닌 전체 학술지를 기준으로 순위를 매깁니다.',
  unclassified: '미분류',
  unclassifiedNote: '주제 데이터가 없는 학술지로, 대개 Crossref에만 등록되어 있습니다.',
}
