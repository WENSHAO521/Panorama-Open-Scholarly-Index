// /privacy/ in every language it is published in. The text of each language is a component of its own: ./<language>/Privacy.tsx.
import type { Metadata } from 'next'
import type { Locale } from '@/i18n/config'
import { pageAlternates } from '@/i18n/alternates'
import * as en from './en/Privacy'
import * as zhHans from './zh-Hans/Privacy'
import * as zhHant from './zh-Hant/Privacy'
import * as ko from './ko/Privacy'
import * as fr from './fr/Privacy'
import * as es from './es/Privacy'
import * as ja from './ja/Privacy'

const PAGES: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function privacyMetadata(locale: Locale): Metadata {
  const m = PAGES[locale].meta
  return { title: m.title, description: m.description, alternates: pageAlternates('/privacy/', locale) }
}

export function PrivacyView({ locale }: { locale: Locale }) {
  const { Page } = PAGES[locale]
  return <Page />
}
