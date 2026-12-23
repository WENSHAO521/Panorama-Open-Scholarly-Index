// Country and territory names in the interface language. Server-side only: it carries the full place list.
import { countryDisplayName, isoCountry } from '@/lib/country-codes'
import { LISTED_PLACES } from '@/lib/country-list'
import type { ListedPlace } from '@/lib/country-list'
import { DEFAULT_LOCALE, type Locale } from './config.ts'
import { placeName, regionName } from './place-name.ts'

/** As countryDisplayName, in `locale`: the editors' name for a listed place, else the standard one. */
export function countryNameIn(locale: Locale, raw: string | null | undefined): string | null {
  if (locale === DEFAULT_LOCALE || !raw) return countryDisplayName(raw)
  const code = isoCountry(raw)
  if (code) {
    const listed = LISTED_PLACES.get(code)
    if (listed) return placeName(locale, listed)
    const standard = regionName(locale, code)
    if (standard) return standard
  }
  // A free-text name such as "China, Hong Kong SAR": the longest listed English name it contains.
  const text = raw.toLowerCase()
  let best: ListedPlace | null = null
  for (const p of LISTED_PLACES.values()) {
    if (text.includes(p.name.toLowerCase()) && (!best || p.name.length > best.name.length)) best = p
  }
  return best ? placeName(locale, best) : countryDisplayName(raw)
}
