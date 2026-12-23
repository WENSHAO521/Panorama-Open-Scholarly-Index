import { STATUS } from './terms'
import type { text as en } from '../en/CertificateTool'

export const text: typeof en = {
  noDoi: 'DOI를 하나 이상 입력하십시오.', tooMany: '증명서 하나에는 DOI를 최대 {max}개까지 포함할 수 있습니다. 입력된 DOI: {n}개.',
  requester: '신청인 이름', requesterHelp: '증명서에 인쇄되며 검증 링크에는 포함되지 않습니다.',
  affiliation: '소속', optional: '선택', purpose: '용도',
  dois: 'DOI', doisHint: '한 줄에 하나씩, 최대 {max}개', doisHelp: 'DOI URL도 입력할 수 있으며 중복 항목은 제거됩니다.',
  checking: '확인 중', submit: '확인 및 발급',
  submitNote: '각 DOI는 Crossref, DataCite, Zenodo, OpenAlex 및 POSI 색인과 대조합니다. Google Scholar는 API를 제공하지 않으므로, 각 결과에 직접 확인할 수 있는 Google Scholar 검색 링크를 제공합니다.',
  results: '확인 결과', indexedOf: '{total}건 중 {n}건 색인됨',
  cols: { doi: 'DOI', publication: '문헌', result: '결과' }, noMetadata: '메타데이터 없음',
  status: STATUS,
  journalStatus: '학술지 상태: {tier} · 출처: {via}', core: '핵심 컬렉션', indexed: '색인 등재',
  none: '입력한 DOI 중 색인된 학술지 문헌이 없어 증명서를 발급할 수 없습니다. POSI는 Crossref 또는 DataCite에 등록되었거나 OpenAlex에 기록된 학술지 문헌을 색인합니다.',
  certificate: '증명서', certificateNote: '증명서는 어디에서나 동일한 내용으로 제시될 수 있도록 영어로 발급됩니다. QR 코드로 열리는 검증 페이지는 한국어로 전환할 수 있습니다.',
  verify: '검증', preparing: 'PDF 준비 중…', download: 'PDF 다운로드',
  pdfError: '이 브라우저에서 PDF를 만들지 못했습니다. 다시 시도하거나 다른 브라우저를 사용하십시오.',
}
