import type { text as en } from '../en/SubjectJournalsView'

export const text: typeof en = {
  metaTitle: '{name} 학술지',
  metaDescription: 'POSI에 색인된 {name} 분야의 모든 학술지.',
  journals: '학술지',
  multi: '다학제',
  unclassified: '미분류',
  rankings: '이 분야의 순위',
  count: '색인 학술지 {n}종',
  core: ', 핵심 컬렉션 {n}종',
  end: '.',
  unclassifiedNote: ' 아직 주제 정보가 없는 학술지로, 대개 Crossref에는 등록되었으나 OpenAlex에는 기술되지 않은 경우입니다.',
  multiNote: ' Science, Nature, The Lancet처럼 여러 분야에 걸친 종합 학술지입니다. 단일 주제 분야 내에서 순위를 매기지 않습니다.',
  domain: ' {domain}.',
}
