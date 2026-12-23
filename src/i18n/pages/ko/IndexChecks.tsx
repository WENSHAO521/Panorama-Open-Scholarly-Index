import type { text as en } from '../en/IndexChecks'

export const text: typeof en = {
  title: '다른 색인 확인', listName: 'Scopus 출처 목록', searchIssn: 'Scopus에서 ISSN 검색', copyIssn: 'ISSN 복사', copied: '복사됨', copy: '복사',
  inPubmed: id => <>PubMed 학술지 목록에 있음, NLM ID {id}. MEDLINE 색인 여부는 NLM Catalog 페이지에 명시되어 있습니다.</>,
  notPubmed: 'PubMed 학술지 목록에서 찾을 수 없음',
  note: 'Clarivate의 Master Journal List, Scopus 및 NLM Catalog가 열립니다. POSI는 이 세 곳과 독립적이며, Scopus와 PubMed 상태는 Elsevier와 NLM이 공개한 학술지 목록에 따릅니다.',
  sep: ', ', latest: '최신',
  scopus: {
    none: 'Scopus 출처 목록에서 찾을 수 없음(이 목록에 모든 Scopus 등재지가 포함되지는 않음)',
    a: d => `Scopus 등재 중${d ? `, 수록 시작: ${d}` : ''}`,
    i: d => `Scopus 수록 중단${d ? `, 수록 종료: ${d}` : ''}`,
    x: d => `Scopus에서 등재 취소됨${d ? `(${d})` : ''}`,
    c: d => `Scopus 등재 승인, 추가 진행 중${d ? `(승인: ${d})` : ''}`,
  },
}
