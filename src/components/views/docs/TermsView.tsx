// /terms/ in every language it is published in. The text of each language is a component of its own: ./<language>/Terms.tsx.
import type { Metadata } from 'next'
import type { Locale } from '@/i18n/config'
import { pageAlternates } from '@/i18n/alternates'
import * as en from './en/Terms'
import * as zhHans from './zh-Hans/Terms'
import * as zhHant from './zh-Hant/Terms'
import * as ko from './ko/Terms'
import * as fr from './fr/Terms'
import * as es from './es/Terms'
import * as ja from './ja/Terms'

const PAGES: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function termsMetadata(locale: Locale): Metadata {
  const m = PAGES[locale].meta
  return { title: m.title, description: m.description, alternates: pageAlternates('/terms/', locale) }
}

export function TermsView({ locale }: { locale: Locale }) {
  const { Page } = PAGES[locale]
  return <Page />
}
