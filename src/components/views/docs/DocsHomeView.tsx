// /docs/ in every language it is published in. The text of each language is a component of its own: ./<language>/DocsHome.tsx.
import { pageAlternates } from '@/i18n/alternates'
import type { Metadata } from 'next'
import type { Locale } from '@/i18n/config'
import * as en from './en/DocsHome'
import * as zhHans from './zh-Hans/DocsHome'
import * as zhHant from './zh-Hant/DocsHome'
import * as ko from './ko/DocsHome'
import * as fr from './fr/DocsHome'
import * as es from './es/DocsHome'
import * as ja from './ja/DocsHome'

const PAGES: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function docsHomeMetadata(locale: Locale): Metadata {
  const m = PAGES[locale].meta
  return { title: m.title, description: m.description, alternates: pageAlternates('/docs/', locale) }
}

export function DocsHomeView({ locale }: { locale: Locale }) {
  const { Page } = PAGES[locale]
  return <Page />
}
