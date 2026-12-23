// /ratings/ in every language it is published in. The text of each language is a component of its own: ./<language>/Ratings.tsx.
import type { Metadata } from 'next'
import type { Locale } from '@/i18n/config'
import { pageAlternates } from '@/i18n/alternates'
import * as en from './en/Ratings'
import * as zhHans from './zh-Hans/Ratings'
import * as zhHant from './zh-Hant/Ratings'
import * as ko from './ko/Ratings'
import * as fr from './fr/Ratings'
import * as es from './es/Ratings'
import * as ja from './ja/Ratings'

const PAGES: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function ratingsMetadata(locale: Locale): Metadata {
  const m = PAGES[locale].meta
  return { title: m.title, description: m.description, alternates: pageAlternates('/ratings/', locale) }
}

export function RatingsView({ locale }: { locale: Locale }) {
  const { Page } = PAGES[locale]
  return <Page />
}
