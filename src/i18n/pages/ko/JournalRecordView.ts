import type { text as en } from '../en/JournalRecordView'

export const text: typeof en = {
  notFound: '레코드를 찾을 수 없음',
  description: j => `${j}의 POSI 학술지 레코드: 식별자, 핵심 컬렉션 상태, PQF, AJR 등급(핵심 컬렉션 학술지), PNCI 인용 순위 및 출처 정보.`,
  profile: '연도별 문헌 및 인용', zone: 'Zone 증명서', certification: '인증서(PDF)',
}
