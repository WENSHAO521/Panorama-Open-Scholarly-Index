import type { text as en } from '../en/YearTrend'

export const text: typeof en = {
  title: '逐年发文量与被引量', series: { 1: '发文量', 2: '被引量' }, partial: '（未满一年）',
  values: (y: React.ReactNode, w: React.ReactNode, c: React.ReactNode) => <>{y}{' · '}发文 {w} 篇{' · '}被引 {c} 次</>,
  latest: (y: number, w: React.ReactNode, c: React.ReactNode) => <>{y} 年：发文 {w} 篇{' · '}被引 {c} 次</>,
  hoverShort: ' · 悬停或点按年份查看', hover: '悬停或点按年份查看数值', to: (a: number, b: number) => `${a}–${b} 年`, year: '年份',
  note: '两者使用同一纵轴刻度。被引次数计入被引用的年份。', inProgress: (y: number) => ` ${y} 年尚未结束（虚线）。`,
}
