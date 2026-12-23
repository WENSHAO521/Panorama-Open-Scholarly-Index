import type { text as en } from '../en/YearTrend'

export const text: typeof en = {
  title: '年別の文献数と被引用数', series: { 1: '文献数', 2: '被引用数' }, partial: '（集計中）',
  values: (y, w, c) => <>{y}{' · '}文献 {w} 件{' · '}被引用 {c} 回</>,
  latest: (y, w, c) => <>{y} 年：文献 {w} 件{' · '}被引用 {c} 回</>,
  hoverShort: ' · 年を選択して確認', hover: '年にカーソルを合わせるかタップすると値を表示します', to: (a, b) => `${a}～${b} 年`, year: '年',
  note: '両者は同じ目盛りで示します。被引用数は引用された年に計上します。', inProgress: y => `${y} 年は集計中です（破線）。`,
}
