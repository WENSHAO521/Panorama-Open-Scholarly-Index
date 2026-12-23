import type { text as en } from '../en/PublisherView'

export const text: typeof en = {
  publishers: '출판사', download: 'JSON 다운로드',
  lead1: '종의 색인 학술지가 Crossref 또는 OpenAlex에 이 출판사명으로 등록되어 있습니다', leadN: '종의 색인 학술지가 Crossref 또는 OpenAlex에 이 출판사명으로 등록되어 있습니다',
  mainly: '. 주요 국가: {countries}', end: '.', listSep: ', ',
  stats: { indexed: '색인 학술지', core: '핵심 컬렉션', certified: 'POSI 인증', noneCertified: '인증 학술지 없음', oa: '오픈 액세스', oaNote: '학술지 {n}종', doaj: 'DOAJ 등재', works: '문헌 수', worksNote: 'OpenAlex 저작물 또는 Crossref DOI', countries: '국가' },
  alsoAs: '다른 등록 이름: ', and: ' 및 ', noMerge: '. POSI는 출판사명을 등록된 그대로 표시하며 병합하지 않습니다.',
  subjects: '주제', notClassified: '미분류 {n}종', noSubjects: '이 출판사의 학술지에 대한 주제 정보가 아직 없습니다.',
  countries: '국가', noCountries: '이 출판사의 학술지에 등록된 국가가 없습니다.', more: '외 {n}곳',
  journals: '학술지', filter: '학술지 필터', placeholder: '학술지명 또는 ISSN으로 필터', show: '표시',
  scope: { all: '전체 학술지', core: '핵심 컬렉션만', oa: '오픈 액세스만', doaj: 'DOAJ 등재만' },
  sort: '정렬', mostWorks: '문헌 수 많은 순', titleAz: '학술지명 A–Z', of: ' / 학술지 {n}종', loadingFull: ', 전체 목록을 불러오는 중',
  cols: { journal: '학술지', issn: 'ISSN', subject: '주제', oa: '오픈 액세스', works: '문헌 수' },
  core: '핵심 컬렉션', unclassified: '미분류', yesDoaj: '예, DOAJ 등재', yes: '예', no: '아니요', none: '필터 조건에 맞는 학술지가 없습니다.',
  pagination: '페이지 이동', previous: '이전', next: '다음', page: '{page} / {pages}페이지',
  variantBasis: '변형 이름은 등록된 이름에서 법인 형태와 구두점을 제거하여 정규화한 뒤 묶었습니다. 이름이 일치한다는 뜻이며 동일 기관임이 검증된 것은 아닙니다.',
  identifiers: '표준 식별자', identifiersNote: 'POSI에는 이 출판사의 검증된 식별자가 없습니다. 아래 후보는 ROR과 Wikidata에 기반한 OpenAlex 출판사 등록부에서 이름으로 찾은 것이며 POSI 레코드에 병합되지 않습니다. 사용하기 전에 일치 근거를 확인하십시오.',
  idLoading: '식별자 후보를 찾는 중…', idError: 'OpenAlex가 응답하지 않아 식별자 후보를 알 수 없습니다. 후보가 없다는 뜻은 아닙니다.',
  idNone: 'OpenAlex 등록부에 이름이 비슷한 출판사 후보가 없습니다.',
  match: { 'exact-name': '정규화한 이름이 정확히 일치', 'alternate-name': '기록된 다른 이름과 일치', 'similar-name': '이름이 비슷함' },
  idWorks: '저작물 {n}건', idSources: '출처 {n}건',
}
