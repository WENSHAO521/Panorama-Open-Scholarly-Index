import type { text as en } from '../en/JournalProfileView'

export const text: typeof en = {
  noneTitle: '선택한 학술지 없음', noneBody: '디렉터리에서 학술지를 열거나 학술지명 또는 ISSN으로 검색하십시오.',
  errorTitle: '학술지를 불러오지 못함', errorBody: '연결 상태를 확인한 뒤 페이지를 새로 고치십시오.',
  missingTitle: '학술지를 찾을 수 없음', missingBody: '“{key}”와 일치하는 색인 학술지가 없습니다. POSI는 Crossref에 등록되었거나 OpenAlex에 기술된 ISSN 보유 학술지를 색인합니다.',
  multidisciplinary: '다학제', since: '{y}년부터', journals: '학술지',
  openAccess: '오픈 액세스', publisherMissing: '출판사 기록 없음', alsoKnown: '다른 이름: ',
  browse: '문헌 둘러보기', website: '학술지 웹사이트', record: 'POSI 레코드', certificate: '색인 증명서',
  stats: { publications: '문헌 수', citations: '인용 수', apc: 'APC', apcUsd: 'APC(USD)', none: '없음', years: '발행 기간' },
  subject: '주제', notClassified: '미분류',
  confidence: {
    high: '높은 신뢰도로 지정됨', verified: '주제 편집자가 확인함', medium: '잠정: 문헌 50건 미만', low: '잠정: 우세한 단일 주제 없음',
    multidisciplinary: '다학제 학술지', unclassified: '미분류',
  },
  classA: '. 학술지의 OpenAlex 주제를 바탕으로', psc: 'POSI 주제 분류', classB: '에 따라 분류합니다.',
  topics: '주요 OpenAlex 주제(문헌 수 기준)',
  coverage: '수록 상태',
  coverageCore: 'POSI 핵심 컬렉션 학술지: 인증을 신청하고 PQF 평가를 통과했습니다.',
  coverageIndexed: '등록기관 메타데이터를 바탕으로 POSI에 색인되어 있습니다. 학술지는 핵심 컬렉션 인증을 신청할 수 있습니다.',
  sources: '출처: ', apply: '인증 신청',
  identifiers: '식별자', crossrefDois: 'Crossref DOI 수', country: '국가', society: '학회',
  evaluation: '평가', history: '순위 이력', zoneCertificate: 'Zone 증명서', how: '학술지 평가 방법',
  loading: '학술지를 불러오는 중', search: '학술지 검색', compare: '비교', appeal: '정정 및 이의 신청',
}
