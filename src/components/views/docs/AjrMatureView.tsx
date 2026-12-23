// /ratings/mature/ in every language it is published in. The text of each language is a component of its own: ./<language>/AjrMature.tsx.
import type { Metadata } from 'next'
import type { Locale } from '@/i18n/config'
import { pageAlternates } from '@/i18n/alternates'
import * as en from './en/AjrMature'
import * as zhHans from './zh-Hans/AjrMature'
import * as zhHant from './zh-Hant/AjrMature'
import * as ko from './ko/AjrMature'
import * as fr from './fr/AjrMature'
import * as es from './es/AjrMature'
import * as ja from './ja/AjrMature'

const PAGES: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function ajrMatureMetadata(locale: Locale): Metadata {
  const m = PAGES[locale].meta
  return { title: m.title, description: m.description, alternates: pageAlternates('/ratings/mature/', locale) }
}

export function AjrMatureView({ locale }: { locale: Locale }) {
  const { Page } = PAGES[locale]
  return <Page />
}
