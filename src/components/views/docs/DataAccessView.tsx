// /docs/data/ in every language it is published in. The text of each language is a component of its own: ./<language>/DataAccess.tsx.
import type { Metadata } from 'next'
import type { Locale } from '@/i18n/config'
import { pageAlternates } from '@/i18n/alternates'
import * as en from './en/DataAccess'
import * as zhHans from './zh-Hans/DataAccess'
import * as zhHant from './zh-Hant/DataAccess'
import * as ko from './ko/DataAccess'
import * as fr from './fr/DataAccess'
import * as es from './es/DataAccess'
import * as ja from './ja/DataAccess'

const PAGES: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function dataAccessMetadata(locale: Locale): Metadata {
  const m = PAGES[locale].meta
  return { title: m.title, description: m.description, alternates: pageAlternates('/docs/data/', locale) }
}

export function DataAccessView({ locale }: { locale: Locale }) {
  const { Page } = PAGES[locale]
  return <Page />
}
