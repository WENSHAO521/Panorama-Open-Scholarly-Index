// Metadata of the citation generator (/cite/); the page itself is the client component CiteView.
import type { Metadata } from 'next'
import type { Locale } from '@/i18n/config'
import { pageAlternates } from '@/i18n/alternates'
import { text as en } from '@/i18n/pages/en/cite-metadata'
import { text as zhHans } from '@/i18n/pages/zh-Hans/cite-metadata'
import { text as zhHant } from '@/i18n/pages/zh-Hant/cite-metadata'
import { text as ko } from '@/i18n/pages/ko/cite-metadata'
import { text as fr } from '@/i18n/pages/fr/cite-metadata'
import { text as es } from '@/i18n/pages/es/cite-metadata'
import { text as ja } from '@/i18n/pages/ja/cite-metadata'

const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function citeMetadata(locale: Locale): Metadata {
  return { ...WORDS[locale], alternates: pageAlternates('/cite/', locale) }
}
