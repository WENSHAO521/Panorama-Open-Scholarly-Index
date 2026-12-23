// The name of a listed country or territory in the interface language. The editors' list has English and Chinese
// names; every other language takes the standard name of the code from the Intl data.
import type { ListedPlace } from '../lib/country-list.ts'
import { HTML_LANG, type Locale } from './config.ts'

const standard = new Map<Locale, Intl.DisplayNames>()

/** The standard name of a region code in `locale`, or null when there is none. */
export function regionName(locale: Locale, code: string): string | null {
  let names = standard.get(locale)
  if (!names) standard.set(locale, names = new Intl.DisplayNames([HTML_LANG[locale]], { type: 'region' }))
  try { const n = names.of(code); return n && n !== code ? n : null } catch { return null }
}

const EDITORS: Partial<Record<Locale, (p: ListedPlace) => string>> = { en: p => p.name, 'zh-Hans': p => p.zh }

export function placeName(locale: Locale, p: ListedPlace): string {
  return EDITORS[locale]?.(p) ?? regionName(locale, p.code) ?? p.name
}
