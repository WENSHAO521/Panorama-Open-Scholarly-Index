import type { text as en } from '../en/JournalSearch'

export const text: typeof en = {
  label: '전체 학술지 검색',
  placeholder: '학술지명 또는 ISSN',
  submit: '검색',
  results: '학술지 검색 결과',
  error: '학술지 색인을 불러오지 못했습니다. 연결 상태를 확인한 뒤 다시 시도하십시오.',
  none: '“{q}”와 일치하는 색인 학술지가 없습니다. 학술지명의 다른 단어나 ISSN으로 검색하십시오.',
  top: '학술지 {total}종 중 {shown}종 표시, 이름이 가장 비슷한 순. 단어를 추가하면 결과를 좁힐 수 있습니다.',
  one: '학술지 1종',
  many: '학술지 {n}종',
  works: '문헌 {n}건',
  clearFilters: '필터 지우기',
  openAccess: '오픈 액세스',
}
