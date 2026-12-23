import { PQF_FACTORS } from './terms'
import type { text as en } from '../en/RecordView'

export const text: typeof en = {
  illustrative: '참고용, n < 5', limited: '제한된 표본', adequate: '충분한 표본',
  notRecorded: '기록 없음: ', listSep: ', ', notComputed: '산출되지 않음', how: '산출 방법',
  journals: '학술지', website: '학술지 웹사이트', publications: '문헌', json: '레코드 JSON',
  discoveredA: '이 학술지는 색인되어 있으나 인증되지 않았습니다. 이 레코드는 POSI가 개방형 등록기관의 데이터로 구축했으며 아직 검토하지 않았으므로, 각 필드의 상태는 다음과 같이 보아야 합니다: ',
  needsCheck: '확인 필요', discoveredB: '. 학술지를 위한 안내: ', apply: '인증 신청', end: '.',
  evaluation: '평가 상태', figures: '인용 및 발행 실적',
  pci: '인용 영향력(PCI)', citable: n => `인용 가능 문헌 ${n}건`, pcs: '인용 점수(PCS)', supplementary: '보조 지표',
  items: n => `문헌 ${n}건`, articles: '논문 수', subject: '주제', notClassified: '미분류', confidence: c => ` · 신뢰도: ${({ high: '높음', medium: '중간', low: '낮음', verified: '확인됨' } as Record<string, string>)[c] ?? c}`,
  openalexStats: (citedness, h, date) => <>OpenAlex 출처 통계(등록기관 값이며 POSI 지표가 아님): 2년 평균 피인용도{' '}{citedness}, h-index{' '}{h}, 수집일 {date}.</>,
  more: '이 학술지 관련 서비스', certificate: '색인 증명서', history: '순위 이력', details: '레코드 세부 정보',
  identity: '기본 정보', declared: '출판사 표명 정보',
  declaredIntro: '학술지가 스스로 밝힌 내용입니다. POSI는 이를 표명된 정보로 기록하며 측정 결과로 제시하지 않습니다.',
  noApc: 'APC 없음', apcStated: (link, date) => <>{link}에 명시된 내용, 확인일 {date}</>, apcLink: '학술지 웹사이트',
  observed: '등록기관 및 산출 값', unknown: '알 수 없음', yes: '예', no: '아니요',
  pqf: 'PQF 하위 요소', pqfFactors: PQF_FACTORS,
  cite: '이 레코드 인용', verification: '검증 상태: ', freshness: '최신성: ', updated: d => `갱신일: ${d}. `, unknownDate: '알 수 없음',
  howStates: '상태 지정 방법',
}
