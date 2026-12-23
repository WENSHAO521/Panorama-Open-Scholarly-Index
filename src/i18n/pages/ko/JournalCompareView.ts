import type { text as en } from '../en/JournalCompareView'

export const text: typeof en = {
  title: '학술지 비교',
  intro: 'ISSN으로 학술지를 최대 네 종까지 추가하십시오. 줄표는 POSI에 해당 값이 기록되어 있지 않음을 뜻하며 0이 아닙니다. 판과 상태가 서로 다르므로, 점수를 비교하기 전에 지표 연도와 순위 상태를 확인하십시오.',
  add: 'ISSN으로 추가', addBtn: '추가', remove: '삭제', loading: '불러오는 중…',
  notFound: '색인에서 찾을 수 없음', empty: '선택한 학술지가 없습니다. 학술지를 열어 비교를 선택하거나 위에 ISSN을 추가하십시오.',
  rows: {
    publisher: '출판사', country: '국가', subject: '주제 분야', oa: '오픈 액세스', doaj: 'DOAJ',
    years: '발행 기간', works: '문헌 수', citations: '인용 수', hIndex: 'h-index', apc: 'APC',
    pqf: 'PQF', ajr: 'AJR 등급', pci: 'PCI', pnci: 'PNCI', pcs: 'PCS', quartile: '인용 사분위',
    zone: 'POSI Zone', rank: '분야 내 인용 순위', percentile: '인용 백분위',
    coverage: '인용 데이터 범위', metricYear: '지표 연도', snapshot: '순위 스냅샷', rankingStatus: '순위 상태',
  },
  values: {
    OA: '오픈 액세스', 'Not OA': '오픈 액세스 아님', Listed: '등재', 'Not listed': '미등재', None: '없음',
    official: '공식', provisional: '잠정', insufficient_items: '데이터 부족', insufficient_category: '분야 규모 미달',
    incomplete_coverage: '인용 데이터 범위 불완전', observation: '관찰 기간', not_available: '아직 순위 없음', not_assigned: '미배정',
  },
}
