import type { text as en } from '../en/IndicatorTable'

export const text: typeof en = {
  title: '지표 상세',
  lead: '현행 방법에 따라 공표된 연간 수치입니다. 산출할 수 없는 값은 미산출로 표시하며 0을 뜻하지 않습니다.',
  th: ['지표', '값', '산출 연도', '표본', '확보한 인용 데이터', '버전 및 데이터 일자'],
  names: { pnci: '분야 정규화 영향력, 순위의 근거', pcs: '4년 인용 점수, 보조 지표', pci: '인용 영향력, 핵심 컬렉션 전용' },
  notComputed: '미산출', notStated: '명시되지 않음',
  published: y => `${y}년 문헌`, items: n => `${n}편`,
  reliability: {
    adequate: '표본 충분', limited: '표본 제한적', illustrative: '참고용, n < 5', incomplete_coverage: '인용 데이터 불완전',
  },
  note: '‘확보한 인용 데이터’는 등록 기관이 응답한 문헌의 비율이며, 전 세계 모든 인용에 대한 비율이 아닙니다. 데이터 일자가 다른 값은 직접 비교하기에 적합하지 않습니다.',
}
