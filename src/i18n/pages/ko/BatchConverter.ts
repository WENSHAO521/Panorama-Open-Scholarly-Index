import type { text as en } from '../en/BatchConverter'

export const text: typeof en = {
  sourceNote: {
    doi: '', none: '',
    search: '제목 검색으로 찾은 결과 - 올바른 문헌인지 확인 필요',
    input: '입력 내용으로 작성, Crossref와 대조하지 않음',
  },
  failed: '변환하지 못했습니다. 연결 상태를 확인한 뒤 다시 시도하십시오.',
  converting: '변환 중 {done} / {total}…', converted: '{n}건 변환됨', notFound: ' · {n}건 찾지 못함',
  outputFormat: '출력 형식', sort: '가나다/ABC순 정렬', copyAll: '모두 복사', copied: '복사됨', download: '다운로드',
  shortNote: '약식 각주', inText: '본문 인용', byHand: '찾지 못함 - 직접 변환 필요',
}
