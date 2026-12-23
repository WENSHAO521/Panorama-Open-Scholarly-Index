import type { text as en } from '../en/RecordViewer'

export const text: typeof en = {
  loading: '레코드를 불러오는 중', errorTitle: '레코드를 불러오지 못함', missingTitle: '레코드를 찾을 수 없음',
  errorBody: '레코드 파일을 불러오지 못했습니다. 연결 상태를 확인한 뒤 페이지를 새로 고치십시오.',
  missingBody: code => `키가 "${code}"인 레코드가 없습니다.`, noKey: '레코드 키가 지정되지 않았습니다.', browse: '레코드 둘러보기',
}
