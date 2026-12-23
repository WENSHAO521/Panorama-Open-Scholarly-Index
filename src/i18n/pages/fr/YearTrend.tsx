import type { text as en } from '../en/YearTrend'

export const text: typeof en = {
  title: 'Publications et citations par année', series: { 1: 'Publications', 2: 'Citations' }, partial: ' (partiel)',
  values: (y, w, c) => <>{y}{' · '}{w} publications{' · '}{c} citations</>,
  latest: (y, w, c) => <>{y} : {w} publications{' · '}{c} citations</>,
  hoverShort: ' · survolez ou touchez une année', hover: 'Survolez ou touchez une année pour afficher les valeurs', to: (a, b) => `${a}–${b}`, year: 'Année',
  note: 'Les deux séries partagent la même échelle. Les citations sont comptées dans l’année où elles ont été reçues.', inProgress: y => ` L’année ${y} est en cours (ligne pointillée).`,
}
