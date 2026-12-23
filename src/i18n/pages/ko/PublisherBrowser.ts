import type { text as en } from '../en/PublisherBrowser'

export const text: typeof en = {
  filter: '출판사 필터', placeholder: '출판사명으로 필터', sort: '정렬',
  sorts: { journals: '학술지 많은 순', works: '문헌 수 많은 순', oa: '오픈 액세스 비율 높은 순', name: '이름 A–Z' },
  count: '곳의 출판사', loading: ', 전체 목록을 불러오는 중',
  cols: { publisher: '출판사', journals: '학술지', core: '핵심 컬렉션', oa: '오픈 액세스', doaj: 'DOAJ 등재', works: '문헌 수' },
  none: '해당 이름과 일치하는 출판사가 없습니다.',
  pagination: '페이지 이동', previous: '이전', next: '다음', page: '{page} / {pages}페이지',
}
