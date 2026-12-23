import type { text as en } from '../en/ZoneCertificateTool'

export const text: typeof en = {
  issn: '학술지 ISSN', issnHelpA: '학술지의 ISSN 중 하나를 입력하십시오. 학술지 프로필에서 다음을 선택해도 됩니다: ', issnHelpB: 'Zone 증명서', issnHelpC: '.',
  issue: '증명서 발급', loading: '불러오는 중', error: '학술지를 불러오지 못했습니다. 연결 상태를 확인한 뒤 페이지를 새로 고치십시오.',
  noMatch: '“{key}”와 일치하는 색인 학술지가 없습니다.',
  noZone: ': 현재 인용 순위판에 공식 POSI Zone이 없어 Zone 증명서를 발급할 수 없습니다. Zone은 PSC 분야 내 학술지의 PNCI 백분위로 정해지며, 공식 Zone을 받으려면 순위 학술지가 50종 이상인 분야에서 공식 순위가 있어야 합니다. ',
  status: '학술지의 순위 상태 보기', statusEnd: '.',
  note: '증명서는 어디에서나 동일한 내용으로 제시될 수 있도록 영어로 발급됩니다.', verify: '검증', preparing: 'PDF 준비 중…', download: 'PDF 다운로드',
  pdfError: '이 브라우저에서 PDF를 만들지 못했습니다. 다시 시도하거나 다른 브라우저를 사용하십시오.',
}
