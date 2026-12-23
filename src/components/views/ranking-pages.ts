// The parameters and metadata of the Citation Ranking's category and edition pages, shared by the English routes and
// their translations so both build the same pages.
import type { Metadata } from 'next'
import { getCategories } from '@/lib/rankings'
import { editionCategories, getEdition, getEditionList } from '@/lib/ranking-editions'
import type { Locale } from '@/i18n/config'
import { pageAlternates } from '@/i18n/alternates'
import { subjectName } from '@/i18n/format'
import { text as en } from '@/i18n/pages/en/ranking-pages'
import { text as zhHans } from '@/i18n/pages/zh-Hans/ranking-pages'
import { text as zhHant } from '@/i18n/pages/zh-Hant/ranking-pages'
import { text as ko } from '@/i18n/pages/ko/ranking-pages'
import { text as fr } from '@/i18n/pages/fr/ranking-pages'
import { text as es } from '@/i18n/pages/es/ranking-pages'
import { text as ja } from '@/i18n/pages/ja/ranking-pages'

const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

// Every PSC category and "all", ranked or not, so no category URL ever 404s.
export function categoryParams() {
  return [{ code: 'all' }, ...getCategories().map(c => ({ code: c.code }))]
}

export function categoryMetadata(code: string, locale: Locale): Metadata {
  const alternates = pageAlternates(`/rankings/${code}/`, locale)
  if (code === 'all') return { ...WORDS[locale].all, alternates }
  const c = getCategories().find(x => x.code === code)
  return c ? { ...WORDS[locale].category(subjectName(locale, c.code, c.name), c.code), alternates } : {}
}

// Every edition has a permanent address, the current one included.
export function editionParams() {
  return getEditionList().map(e => ({ year: String(e.year) }))
}

export function editionMetadata(year: string, locale: Locale): Metadata {
  return { ...WORDS[locale].edition(year), alternates: pageAlternates(`/rankings/edition/${year}/`, locale) }
}

export function editionCategoryParams() {
  return getEditionList().flatMap(info => {
    const e = getEdition(info.year)
    return e ? [{ year: String(info.year), code: 'all' }, ...editionCategories(e).map(c => ({ year: String(info.year), code: c.code }))] : []
  })
}

export function editionCategoryMetadata(year: string, code: string, locale: Locale): Metadata {
  const w = WORDS[locale]
  const e = getEdition(Number(year))
  const c = e ? editionCategories(e).find(x => x.code === code) : null
  const name = code === 'all' ? w.allCategories : c ? subjectName(locale, c.code, c.name) : code
  return { ...w.editionCategory(year, name), alternates: pageAlternates(`/rankings/edition/${year}/${code}/`, locale) }
}
