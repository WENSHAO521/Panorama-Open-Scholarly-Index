// Korean names of the record states and fields shown on journal records. English comes from lib/records and
// lib/schema; the keys here mirror theirs.
import type { Basis } from '@/lib/schema'
import type { RecordTerms } from './records'

export const RECORDS_KO: RecordTerms = {
  collections: {
    core: {
      label: '핵심 컬렉션',
      description: '인증됨. 학술지가 인증을 신청하고 PQF 편집 평가를 통과했습니다. 핵심 컬렉션 학술지는 POSI 핵심 컬렉션 마크를 표시할 수 있으며, 순위에는 모든 학술지와 동일한 인용 규칙이 적용됩니다.',
    },
    curated: { label: '색인 등재, 정비된 레코드', description: '색인 등재. POSI가 영구 POSI-J 번호가 부여된 정비된 레코드를 보유합니다. 인증되지 않았으며 핵심 컬렉션에 속하지 않습니다.' },
    benchmark: { label: '색인 등재, 벤치마크 집합', description: '색인 등재. POSI가 평가 방법을 검증하는 데 사용하는 Global Benchmark 참조 집합에도 포함됩니다.' },
    discovered: { label: '색인 등재, 정비된 레코드', description: '색인 등재. POSI가 DOAJ, Crossref 및 OpenAlex를 바탕으로 구축하고 영구 POSI-J 번호를 부여한 정비된 레코드를 보유합니다.' },
  },
  verification: {
    VERIFIED: { label: '검증됨', rule: '영구 식별자(ISSN, DOI 접두사)를 확인하고 PQF에 따라 출판사 근거 자료를 검토했습니다.' },
    PARTIALLY_VERIFIED: { label: '일부 검증됨', rule: 'ISSN이 OpenAlex 출처 레코드와 연결되었으나, 학술지 수준의 근거 자료는 POSI가 검토하지 않았습니다.' },
    NEEDS_CHECK: { label: '확인 필요', rule: '개방형 등록기관에서 수집한 타당한 정보이나 독립적으로 확인되지 않았습니다. 높은 신뢰도가 필요한 주장에는 사용하지 않아야 합니다.' },
    REJECTED: { label: '기각됨', rule: '확인할 수 없거나 근거가 등록 레코드와 모순됩니다. 감사 기록으로만 보존됩니다.' },
  },
  freshness: {
    CURRENT: { label: '최신', rule: '데이터 기준일 이전 6개월 이내에 갱신된 레코드입니다.' },
    AGING: { label: '노후 진행', rule: '데이터 기준일로부터 6~12개월 전에 마지막으로 갱신된 레코드입니다.' },
    STALE: { label: '오래됨', rule: '마지막 갱신이 데이터 기준일로부터 12개월을 넘은 레코드입니다. 갱신이 필요합니다.' },
    UNKNOWN: { label: '알 수 없음', rule: '레코드에 신뢰할 수 있는 갱신 시각이 없습니다.' },
  },
  basis: {
    identifier: { label: '식별자', description: '영구 식별자로, 가능한 경우 발급 등록기관과 대조합니다.' },
    declared: { label: '자체 표명', description: '출판사가 스스로 밝힌 내용(웹사이트, 투고 규정)으로, 독립적으로 측정하지 않았습니다.' },
    registry: { label: '등록기관', description: '개방형 학술 등록기관(Crossref, OpenAlex, DOAJ, ISSN Portal)의 값을 그대로 사용합니다.' },
    computed: { label: '산출', description: '버전이 명시된 공개 규격에 따라 posi-engine이 등록기관 데이터로 산출합니다.' },
    curated: { label: '편집 지정', description: 'POSI의 수록 규칙(예: 등재 기준, 벤치마크 선정)에 따라 지정합니다.' },
  } satisfies Record<Basis, unknown>,
  fields: {
    posi_id: 'POSI ID', title: '학술지명', alternate_titles: '다른 이름', issn_online: 'eISSN', issn_print: 'pISSN',
    openalex_source_id: 'OpenAlex 출처', publisher: '출판사', registration_country: 'ISSN 등록 국가',
    country: '표명 국가', language: '언어', frequency: '발행 주기', open_access: '오픈 액세스', license: '라이선스',
    peer_review_type: '동료 심사', doaj_status: 'DOAJ 상태', website_url: '웹사이트', apc: '논문 처리 비용(APC)', article_count: '논문 수',
  },
  source: s => s.replace(/\bPublisher\b/g, '출판사').replace(/\bJournal website\b/g, '학술지 웹사이트'),
}

/** What each schema field means (record schema page), by schema key. */
export const FIELD_DESCRIPTION_KO: Record<string, string> = {
  posi_id: '영구 POSI 식별자. 재사용하거나 다시 배정하지 않습니다.',
  journal_code: '레코드 경로(/journal/<code>/)에 사용하는 URL 안전 키.',
  title: 'ISSN Portal에 등록된 학술지명.',
  alternate_titles: '학술지의 다른 이름: 이전 이름, 번역명, 약어 및 개칭이 아직 반영되지 않은 Crossref/OpenAlex 이름과 같은 변형. 검색할 수 있으나 표시 이름으로 사용하지 않습니다.',
  issn_online: '전자 ISSN. 등록된 값이 없으면 null이며 추정하지 않습니다.',
  issn_print: '인쇄 ISSN. 등록된 값이 없으면 null입니다.',
  openalex_source_id: 'ISSN이 연결되는 OpenAlex 출처 레코드.',
  publisher: '등록된 출판사명.',
  registration_country: 'ISSN 등록 국가. 학술지가 실제로 운영되는 국가와 다를 수 있습니다.',
  country: '출판사가 운영 소재지로 밝힌 국가.',
  language: '주요 출판 언어.',
  frequency: '표명된 발행 주기. 실제 발행 간격은 다를 수 있습니다.',
  open_access: '학술지가 완전 오픈 액세스로 기록되어 있는지 여부. DOAJ에 등재되지 않고 다른 출처에도 설명이 없는 경우처럼 알 수 없으면 null입니다.',
  license: '논문의 기본 라이선스.',
  peer_review_type: '표명된 동료 심사 방식. POSI는 심사 과정을 직접 관찰하지 않습니다.',
  doaj_status: 'listed · application_submitted · not_listed · null(미확인).',
  website_url: '학술지 홈페이지.',
  apc: '학술지가 웹사이트에 밝힌 APC와 해당 페이지, POSI의 확인일. 금액 0은 학술지가 APC를 받지 않는다고 밝혔음을 뜻합니다. POSI가 공표된 APC를 찾지 못하면 이 필드는 없습니다.',
  article_count: '학술지가 발행한 저작물 수: 매일 갱신되는 OpenAlex 저작물 수이며, OpenAlex에 없는 학술지는 Crossref에서 해당 ISSN으로 등록된 DOI 수입니다. 학술지 디렉터리와 학술지 페이지는 같은 수치를 표시합니다.',
  psc_category: '학술지의 OpenAlex 주제 분포에서 도출한 POSI 주제 분류(PSC) 분야.',
  psc_confidence: 'high · low. low는 우세한 단일 주제가 없음을 뜻하며 다학제 학술지에서 흔합니다.',
  pqf: '편집 선정 근거 점수로 여섯 가지 하위 요소로 구성됩니다. 핵심 컬렉션 등재 기준으로만 사용합니다.',
  early_stage_rating: '생애 주기 단계와, 창간 후 12~59개월이며 평가할 수 있는 학술지의 AJR-E 점수 및 등급. 핵심 컬렉션 학술지에만 해당하며, 빈 필드를 추정치로 채우지 않습니다.',
  mature_rating: '창간 후 60개월 이상인 학술지의 AJR-M 평가 상태, 평가할 수 있는 경우의 점수와 등급, 모델 버전 및 평가일. 핵심 컬렉션 학술지에만 해당하며 AJR-M-1.2부터 공개합니다.',
  collection: 'core · curated · benchmark · discovered. core만 인증된 학술지이며, curated는 핵심 컬렉션 밖의 POSI 정비 레코드입니다.',
  verification: 'VERIFIED · PARTIALLY_VERIFIED · NEEDS_CHECK · REJECTED.',
  updated_at: '레코드의 필드가 마지막으로 변경된 시각.',
}

/** Notes on the one-letter keys of the index files, by key. */
export const INDEX_NOTE_KO: Record<string, string> = {
  i: '배열, 전자 ISSN 우선, 중복 제거', co: '영어 표시 이름으로 통일', u: '날짜만',
}
