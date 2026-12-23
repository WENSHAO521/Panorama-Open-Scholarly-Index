import { STATUS } from './terms'
import type { text as en } from '../en/CertificateVerifier'

export const text: typeof en = {
  verdict: {
    valid: { title: '유효한 증명서', body: '증명서가 변경되지 않았으며, 기재된 모든 문헌이 현재 POSI에 색인되어 있습니다.' },
    changed: { title: '진본이나 상태가 변경됨', body: '증명서는 변경되지 않았으나, 기재된 문헌 중 하나 이상이 더 이상 색인되어 있지 않습니다. 아래 항목을 확인하십시오.' },
    tampered: { title: '유효하지 않음', body: '증명서 번호가 발급일, 스냅샷 및 문헌 목록과 일치하지 않습니다. 증명서가 변경되었거나 링크가 불완전합니다.' },
  },
  status: STATUS,
  badAddress: 'QR 코드 아래에 인쇄된 전체 검증 주소를 붙여 넣으십시오.',
  address: '검증 주소',
  addressHelp: '모든 증명서 하단에 인쇄되어 있습니다. QR 코드를 스캔하면 같은 주소가 열립니다.',
  verify: '검증',
  number: '증명서 번호', issued: '발급일', snapshot: '데이터 스냅샷', missing: '없음',
  recheckedA: '(현재 스냅샷으로 다시 확인: ', recheckedB: ')',
  integrity: '내용 무결성',
  integrityOk: '번호가 발급일, 스냅샷 및 문헌 목록과 일치함', integrityBad: '번호가 내용과 일치하지 않음', checking: '확인 중',
  publication: '문헌', accession: '등록 번호', statusToday: '현재 상태',
  journalStatus: '학술지 상태: ', core: '핵심 컬렉션', indexed: '색인 등재', via: ' · 출처: ',
  footer: '검증 시 증명서의 내용으로 번호를 다시 계산하고, 각 문헌을 Crossref, DataCite, Zenodo, OpenAlex 및 현재 POSI 색인과 다시 대조합니다. 신청인 이름은 링크에 포함되지 않으며 검증 대상이 아닙니다. ',
  how: '증명서 작동 방식', end: '.',
}
