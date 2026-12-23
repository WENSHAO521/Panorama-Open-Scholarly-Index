import type { Locale } from '@/i18n/config'
import { licenseLabel } from '@/lib/fulltext/resolver'

/** A licence written the usual way ("CC BY-NC-ND 4.0"); a licence given as a URL links to its terms. */
export function LicenseValue({ value, locale }: { value: string; locale: Locale }) {
  const label = licenseLabel(value, locale)
  return /^https?:\/\//i.test(value.trim())
    ? <a href={value.trim()} target="_blank" rel="noopener noreferrer" className="tlink">{label}</a>
    : <>{label}</>
}
