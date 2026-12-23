import type { text as en } from '../en/CertificationApply'

export const text: typeof en = {
  label: {
    title: '학술지명', issn: 'ISSN(인쇄 또는 전자)', publisher: '출판사', website: '학술지 웹사이트', contact: '연락 이메일',
    prefix: 'Crossref DOI 접두사', board: '편집위원회 페이지', review: '동료 심사 정책 페이지', fees: 'APC 또는 비용 안내 페이지',
    license: '오픈 액세스 또는 라이선스 정책 페이지', ethics: '출판 윤리 및 정정 정책 페이지',
  },
  help: {
    title: '', issn: '신청 전에 학술지가 색인되어 있는지 확인하는 데 사용합니다.', publisher: '', website: '', contact: '평가 보고서를 받을 주소입니다.',
    prefix: '예: 10.12345.', board: '', review: '', fees: '', license: '', ethics: '',
  },
  optional: ' 선택', check: '확인', checking: '확인 중',
  badIssn: '1234-5678 형식의 ISSN을 입력하십시오.', required: '필수 항목입니다.',
  badUrl: 'https://로 시작하는 전체 주소를 입력하십시오.', badEmail: '올바른 이메일 주소를 입력하십시오.',
  found: (via, name) => <>{via}를 통해 색인됨: &ldquo;{name}&rdquo;</>,
  missing: 'Crossref와 OpenAlex에서 찾을 수 없습니다. 먼저 Crossref에 DOI를 등록해야 하며, 인증 전에 학술지가 색인되어 있어야 합니다.',
  prepare: '신청서 작성', openMail: '이메일에서 열기',
  ready: '{to} 앞으로 작성된 신청서가 메일 앱에서 열립니다. 내용을 검토한 뒤 전송하십시오.',
  notSent: '이메일 앱에서 직접 전송하기 전에는 아무것도 전송되지 않습니다.',
}
