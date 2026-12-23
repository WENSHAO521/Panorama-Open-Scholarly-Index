import type { text as en } from '../en/PublisherViewer'

export const text: typeof en = {
  loading: '출판사를 불러오는 중', errorTitle: '출판사를 불러오지 못함', missingTitle: '출판사를 찾을 수 없음',
  errorBody: '출판사 파일을 불러오지 못했습니다. 연결 상태를 확인한 뒤 페이지를 새로 고치십시오.',
  missingBody: id => `키가 "${id}"인 출판사가 없습니다.`, noKey: '출판사 키가 지정되지 않았습니다.', browse: '출판사 둘러보기',
}
