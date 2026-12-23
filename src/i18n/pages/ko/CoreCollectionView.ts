import { PQF_STATUS } from './terms'
import type { text as en } from '../en/CoreCollectionView'

export const text: typeof en = {
  title: '핵심 컬렉션',
  description: 'POSI Quality Framework에 따른 편집 평가를 거쳐 POSI 핵심 컬렉션으로 인증된 학술지.',
  journals: '학술지',
  apply: '인증 신청',
  leadA: '인증을 신청하고 POSI Quality Framework에 따른 편집 평가를 통과한 학술지입니다. Crossref 또는 OpenAlex에 등록된 다른 모든 학술지는 ',
  directory: '학술지 디렉터리',
  leadB: '에 색인되어 있습니다. 등재 기준은 ',
  policy: '편집 정책',
  leadC: '에 명시되어 있습니다.',
  stats: { certified: '인증 학술지', ranked: '인용 순위 보유', rated: 'AJR 평가 완료', publishers: '출판사' },
  cols: { journal: '학술지', publisher: '출판사', issn: 'ISSN', subject: '주제', pqf: 'PQF', ajr: 'AJR', pnci: 'PNCI', quartile: '인용 사분위', zone: 'POSI Zone' },
  sep: ', ',
  unclassified: '미분류',
  rating: '{model} · 등급 {r}', observation: '관찰 기간', ajrMUnrated: 'AJR-M 미평가', notRated: '평가되지 않음',
  pqf: PQF_STATUS,
  notAssessed: '평가되지 않음',
  noteA: 'PQF는 핵심 컬렉션 등재 자격 상태를 나타냅니다. PQF는 자격 및 품질 체계에 관한 평가로, 인용 순위 지표가 아니며 인용 사분위나 POSI Zone을 결정하지 않습니다. AJR은 생애 주기 등급(A+~D)입니다. 인용 사분위(C-Q1~C-Q4)와 POSI Zone은 PSC 분야 내 학술지의 PNCI 백분위로 정해집니다',
  notePending: '. 첫 번째 순위판이 발행되면 이곳에 추가됩니다',
  noteB: '. 자세한 내용: ',
  methodology: '평가 방법론',
  noteC: '.',
}
