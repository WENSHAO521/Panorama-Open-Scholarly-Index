import type { ViewerMeta } from '@/i18n/viewer-meta'

export const viewers: ViewerMeta = {
  compare: { title: '학술지 비교', description: '최대 네 종의 학술지에 대해 POSI가 기록한 정보, 지표 및 인용 순위를 나란히 비교합니다.' },
  institutions: { title: '연구 기관', description: 'Research Organization Registry(ROR)에서 영구 ROR ID가 부여된 연구 기관을 검색합니다.' },
  publisher: { title: '출판사', description: 'POSI에 색인된 학술지를 발행하는 출판사. 공개 데이터 파일을 바탕으로 브라우저에서 표시합니다.' },
  status: { title: '서비스 상태', description: 'POSI 데이터 계층과 브라우저에서 호출하는 학술 서비스를 실시간으로 확인하고, 현재 빌드의 데이터 스냅샷과 평가 릴리스를 표시합니다.' },
  work: { title: '문헌', description: '문헌 세부 정보: 저자, 초록, 학술지, 인용 수 및 바로 사용할 수 있는 인용 형식.' },
  workspace: { title: '연구 작업 공간', description: '저장한 문헌, 태그, 메모, 저장한 검색 및 검색 기록을 브라우저(IndexedDB)에만 보관하는 작업 공간. BibTeX, RIS 및 CSL-JSON 가져오기와 내보내기를 지원합니다.' },
}
