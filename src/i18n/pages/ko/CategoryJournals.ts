import type { text as en } from '../en/CategoryJournals'

export const text: typeof en = {
  byLetter: '첫 글자별', filter: '학술지 필터', placeholder: '학술지명, 출판사 또는 ISSN으로 필터',
  oa: '오픈 액세스', doaj: 'DOAJ 등재', coreOnly: '핵심 컬렉션만', sort: '정렬', mostWorks: '문헌 수 많은 순', titleAz: '학술지명 A–Z',
  count: '종의 학술지', startingWith: '(첫 글자: {letter})', digit: '숫자 또는 기호', ofTotal: ' / 이 분야 전체 {total}종',
  loadFailed: '학술지 목록을 불러오지 못했습니다.', loading: '학술지를 불러오는 중',
  cols: { journal: '학술지', issn: 'ISSN', country: '국가', works: '문헌 수', access: '접근', status: '상태' },
  core: '핵심 컬렉션', indexed: '색인 등재', none: '필터 조건에 맞는 학술지가 없습니다.',
  pagination: '페이지 이동', previous: '이전', next: '다음', page: '{page} / {pages}페이지',
}
