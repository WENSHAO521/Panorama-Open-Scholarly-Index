import type { text as en } from '../en/YearTrend'

export const text: typeof en = {
  title: '연도별 문헌 및 인용', series: { 1: '문헌 수', 2: '인용 수' }, partial: '(집계 중)',
  values: (y, w, c) => <>{y}{' · '}문헌 {w}건{' · '}인용 {c}회</>,
  latest: (y, w, c) => <>{y}년: 문헌 {w}건{' · '}인용 {c}회</>,
  hoverShort: ' · 연도를 가리키거나 눌러 확인', hover: '연도를 가리키거나 누르면 값이 표시됩니다', to: (a, b) => `${a}~${b}년`, year: '연도',
  note: '두 값은 같은 축을 사용합니다. 인용은 인용이 발생한 연도에 집계합니다.', inProgress: y => ` ${y}년은 집계 중입니다(점선).`,
}
