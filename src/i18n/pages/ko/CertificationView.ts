import { PQF_FACTORS } from './terms'
import type { text as en } from '../en/CertificationView'

export const text: typeof en = {
  title: '인증 신청', crumb: '인증',
  description: 'Crossref에 DOI가 등록되었거나 OpenAlex에 레코드가 있는 모든 학술지는 POSI에 색인됩니다. 핵심 컬렉션은 인증 신청을 통해 등재됩니다.',
  lead: 'Crossref에 DOI가 등록되었거나 OpenAlex에 레코드가 있는 모든 학술지는 POSI에 색인됩니다. 인증은 그다음 단계로, 근거에 기반한 평가를 거쳐 학술지를 핵심 컬렉션에 등재합니다. 현재 핵심 컬렉션에는 학술지 {n}종이 있습니다. 신청 비용은 없습니다.',
  indexed: '색인 등재', indexedNote: '자동 등재, 신청 불필요',
  indexedItems: [
    '검색 가능한 학술지 레코드와 문헌',
    '인용 데이터가 최소 요건을 충족하면 인용 순위에 포함(모든 학술지에 동일하게 적용되는 규칙)',
    '저자를 위한 색인 증명서 발급',
  ],
  core: '핵심 컬렉션', coreNote: 'PQF 평가 후 인증',
  coreItems: [
    '색인 등재 단계의 모든 항목',
    '공개된 근거와 PQF 보고서를 갖춘 정비된 POSI 레코드',
    '순위, 문헌 및 증명서에 핵심 컬렉션으로 표시',
    '학술지 인증서',
  ],
  eligibility: '자격 요건',
  eligible: [
    '색인 등재: Crossref에 등록된 DOI 또는 OpenAlex의 출처 레코드 보유',
    '현재 발행 중이며 공개된 학술지 웹사이트 보유',
    '동료 심사 절차를 공개적으로 문서화',
    '소속을 확인할 수 있는 편집위원회 명단 공개',
    '비용을 공개하거나 비용이 없음을 명시. 공개되어 있다면 어떤 사업 모델도 가능',
    '출판 윤리, 정정 및 철회 정책 공개',
  ],
  notEligibleTitle: '자격이 없는 경우',
  notEligible: [
    '폐간되었거나 발행이 중단된 학술지',
    '편집위원회를 공개하지 않거나 확인할 수 없는 경우',
    'DOAJ, Scopus, Web of Science 또는 PubMed 등재를 허위로 주장하는 경우',
  ],
  evaluated: '평가 항목', fullMethod: '전체 방법', factor: 'PQF 요소', points: '배점', total: '합계',
  pqf: PQF_FACTORS,
  reassess: '인증은 매년 재평가합니다. 개선 사항을 문서로 입증하면 조기 재심사를 요청할 수 있습니다.',
  process: '절차',
  steps: [
    { verb: '신청', time: '당일', body: '학술지의 공개 정책 페이지 링크를 포함하여 아래 신청서를 제출합니다.' },
    { verb: '접수', time: '영업일 기준 2~3일', body: 'POSI가 접수를 확인하고 학술지의 색인 여부와 자격을 확인합니다.' },
    { verb: '평가', time: '영업일 기준 10~15일', body: '각 PQF 기준을 공개된 근거에 따라 평가합니다. POSI가 설명을 요청할 수 있습니다.' },
    { verb: '결정', time: '영업일 기준 3~5일', body: '결과와 관계없이 결정 사항과 기준별 근거 보고서를 학술지에 전달합니다.' },
  ],
  application: '신청서',
}
