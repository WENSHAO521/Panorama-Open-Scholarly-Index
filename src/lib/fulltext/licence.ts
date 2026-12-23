// The name of a licence as readers see it, in the interface language.
import type { Locale } from '../../i18n/config.ts'
import { text as en } from '../../i18n/pages/en/Licence.ts'
import { text as ko } from '../../i18n/pages/ko/Licence.ts'
import { text as fr } from '../../i18n/pages/fr/Licence.ts'
import { text as es } from '../../i18n/pages/es/Licence.ts'
import { text as ja } from '../../i18n/pages/ja/Licence.ts'
import { text as zhHans } from '../../i18n/pages/zh-Hans/Licence.ts'
import { text as zhHant } from '../../i18n/pages/zh-Hant/Licence.ts'

/** Licence names that are not a Creative Commons code: OpenAlex keys and the wording of journal records. */
const LICENCE: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

const CC_URL = /^https?:\/\/(?:www\.)?creativecommons\.org\/licenses\/(by(?:-nc|-nd|-sa|-nc-sa|-nc-nd)?)\/(\d\.\d)(?:\/([a-z]{2,3}))?(?:\/|\/(?:deed|legalcode)[^/]*\/?)?$/i
const CC0_URL = /^https?:\/\/(?:www\.)?creativecommons\.org\/publicdomain\/zero\/1\.0\b/i
const PDM_URL = /^https?:\/\/(?:www\.)?creativecommons\.org\/publicdomain\/mark\//i

/**
 * A licence as readers know it, in every place the site shows one. Creative Commons codes and URLs in any spelling
 * ("cc-by-nc-nd-4.0", "CC-BY-NC-ND-4.0", ".../licenses/by-nc-nd/4.0/") become "CC BY-NC-ND 4.0"; OpenAlex keys
 * such as "other-oa" get a name; any other licence URL is named by its site. Unrecognised text is shown as given.
 */
export function licenseLabel(license: string, locale: Locale = 'en'): string {
  const v = license.trim()
  const cc = /^cc[-\s]?(by(?:[-\s](?:nc|nd|sa))*|0|zero)(?:[-\s](\d\.\d))?$/i.exec(v)
  if (cc) {
    const kind = cc[1].toLowerCase().replace(/\s/g, '-')
    return `CC${kind === '0' || kind === 'zero' ? '0' : ` ${kind.toUpperCase()}`}${cc[2] ? ` ${cc[2]}` : ''}`
  }
  const url = CC_URL.exec(v)
  if (url) return `CC ${url[1].toUpperCase()} ${url[2]}${url[3] ? ` ${url[3].toUpperCase()}` : ''}`
  if (CC0_URL.test(v)) return 'CC0 1.0'
  if (PDM_URL.test(v)) return LICENCE[locale].publicDomainMark
  const named = LICENCE[locale].names[v.toLowerCase()]
  if (named) return named
  if (/^https?:\/\//i.test(v)) {
    try {
      const host = new URL(v).hostname.replace(/^www\./, '')
      return LICENCE[locale].terms(host)
    } catch { /* not a URL after all */ }
  }
  return v
}
