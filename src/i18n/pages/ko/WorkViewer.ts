import { FIELD_KO, OA_STATUS_KO, PUBLICATION_TYPE_KO } from '@/i18n/openalex-ko'
import type { text as en } from '../en/WorkViewer'

export const text: typeof en = {
  loading: '문헌을 불러오는 중', notFoundTitle: '문헌을 찾을 수 없음', errorTitle: '문헌을 불러오지 못함',
  noId: '주소에 문헌이 지정되지 않았습니다.',
  notFoundBody: 'OpenAlex, Crossref, DataCite 및 Zenodo에서 "{id}"에 해당하는 문헌을 찾지 못했습니다.',
  errorBody: 'OpenAlex, Crossref, DataCite 및 Zenodo가 모두 응답하지 않았습니다. 대개 1분 이내에 해결되므로 페이지를 새로 고쳐 다시 시도하십시오.',
  search: '문헌 검색', breadcrumb: '현재 위치', publications: '문헌',
  openAccess: '오픈 액세스({status})', retracted: '철회됨', untitled: '제목 없음',
  publisherPage: '출판사 페이지', scholar: 'Google Scholar에서 찾기', fullText: '전문', abstract: '초록', noAbstract: '이 문헌의 초록이 없습니다.',
  keywords: '키워드', cite: '인용', citeFormat: '인용 형식', footnote: '각주', inText: '본문 인용', shortNote: '약식 각주',
  copy: '복사', download: '다운로드', moreStyles: 'MLA, Chicago 및 GB/T',
  publishedIn: '게재지', noSource: '출처 기록 없음', volume: '권', issue: '호', pages: '페이지', license: '라이선스',
  moreFromSource: '같은 출처의 다른 문헌', inPosi: 'POSI 색인 상태', indexed: '색인 등재',
  inCore: '핵심 컬렉션 학술지에 게재됨.', inIndexed: '색인 학술지에 게재됨.', eligible: ' 색인 증명서를 발급할 수 있습니다.',
  issueCertificate: '증명서 발급', notJournal: '학술지 문헌이 아니므로 증명 대상이 아닙니다.',
  citations: '인용 수', references: '참고문헌 수', topic: '주제: {topic}{field}. 데이터: OpenAlex, CC0.',
  types: PUBLICATION_TYPE_KO,
  oaStatus: OA_STATUS_KO, fields: FIELD_KO,
}
