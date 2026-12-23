import type { text as en } from '../en/YearTrend'

export const text: typeof en = {
  title: '逐年發文量與被引量', series: { 1: '發文量', 2: '被引量' }, partial: '（未滿一年）',
  values: (y: React.ReactNode, w: React.ReactNode, c: React.ReactNode) => <>{y}{' · '}發文 {w} 篇{' · '}被引 {c} 次</>,
  latest: (y: number, w: React.ReactNode, c: React.ReactNode) => <>{y} 年：發文 {w} 篇{' · '}被引 {c} 次</>,
  hoverShort: ' · 懸停或點按年份檢視', hover: '懸停或點按年份檢視數值', to: (a: number, b: number) => `${a}–${b} 年`, year: '年份',
  note: '兩者使用同一縱軸刻度。被引次數計入被引用的年份。', inProgress: (y: number) => ` ${y} 年尚未結束（虛線）。`,
}
