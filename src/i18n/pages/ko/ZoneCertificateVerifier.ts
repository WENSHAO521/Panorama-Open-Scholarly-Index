import { ZONE_SHARE } from './terms'
import type { text as en } from '../en/ZoneCertificateVerifier'

export const text: typeof en = {
  incomplete: '검증 주소가 불완전합니다. 증명서의 QR 코드로 열거나 그 아래에 인쇄된 전체 주소를 복사하십시오.',
  loadError: '학술지 레코드를 불러오지 못했습니다. 연결 상태를 확인한 뒤 페이지를 새로 고치십시오.',
  validTitle: '유효한 증명서',
  validBody: '증명서 번호가 발급일 및 현재 순위판의 학술지 Zone과 일치합니다.',
  mismatchTitle: '현재 순위와 일치하지 않음',
  mismatchBody: '증명서 번호가 학술지의 현재 Zone과 일치하지 않습니다. 발급일 이후 Zone이 변경되었거나(새 인용 순위판은 매년 12월에 발행됨), 폐지된 PCS 기반 Zone 시범 운영 기간(2026년 9월 28일 이전)에 발급되었거나, 증명서가 변경된 경우입니다. 현재 Zone은 아래에 표시되며, 학술지 프로필에서 새 증명서를 발급할 수 있습니다.',
  noJournal: '이 주소의 ISSN과 일치하는 색인 학술지가 없습니다.',
  number: '증명서 번호', issued: '발급일', journal: '학술지', zoneToday: '현재 Zone',
  share: ZONE_SHARE,
  inA: ' · 분야: ', rank: '순위',
  noZone: '현재 인용 순위판에 공식 Zone 없음',
  footer: '증명서 번호는 발급일과 학술지의 현재 Zone으로 다시 계산합니다. 따라서 Zone 내에서 순위가 바뀌더라도 Zone이 유지되는 동안에는 증명서가 유효합니다. ',
  how: 'Zone 증명서 작동 방식', end: '.',
}
