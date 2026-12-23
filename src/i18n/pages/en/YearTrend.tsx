export const text = {
  title: 'Publications and citations per year', series: { 1: 'Publications', 2: 'Citations' }, partial: ' (partial)',
  values: (y: React.ReactNode, w: React.ReactNode, c: React.ReactNode) => <>{y}{' · '}{w} publications{' · '}{c} citations</>,
  latest: (y: number, w: React.ReactNode, c: React.ReactNode) => <>{y}: {w} publications{' · '}{c} citations</>,
  hoverShort: ' · hover or tap a year', hover: 'Hover or tap a year for values', to: (a: number, b: number) => `${a} to ${b}`, year: 'Year',
  note: 'Both on one scale. Citations are counted in the year they were received.', inProgress: (y: number) => ` ${y} is in progress (dashed).`,
}
