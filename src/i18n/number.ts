// Whole numbers with their thousands grouped as the language writes them. Scores and indicators keep the decimal
// point in every language, because they are the published values.
import type { Locale } from './config.ts'

// Spanish and French read a comma as the decimal sign, so their groups are parted by a narrow no-break space.
const SPACE_GROUPED: readonly Locale[] = ['es', 'fr']

export function formatNumber(locale: Locale, n: number): string {
  const s = n.toLocaleString('en-US')
  return SPACE_GROUPED.includes(locale) ? s.replaceAll(',', '\u202f') : s
}

/** A whole percentage: "41%", or "41 %" with a no-break space in the languages that part the sign. */
export function formatPercent(locale: Locale, n: number): string {
  return `${Math.round(n)}${SPACE_GROUPED.includes(locale) ? '\u00a0' : ''}%`
}
