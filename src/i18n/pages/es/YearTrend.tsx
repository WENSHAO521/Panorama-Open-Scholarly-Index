import type { text as en } from '../en/YearTrend'

export const text: typeof en = {
  title: 'Publicaciones y citas por año', series: { 1: 'Publicaciones', 2: 'Citas' }, partial: ' (parcial)',
  values: (y, w, c) => <>{y}{' · '}{w} publicaciones{' · '}{c} citas</>,
  latest: (y, w, c) => <>{y}: {w} publicaciones{' · '}{c} citas</>,
  hoverShort: ' · señale o toque un año', hover: 'Señale o toque un año para ver los valores', to: (a, b) => `${a}–${b}`, year: 'Año',
  note: 'Ambas series comparten la misma escala. Las citas se cuentan en el año en que se recibieron.', inProgress: y => ` El año ${y} está en curso (línea discontinua).`,
}
