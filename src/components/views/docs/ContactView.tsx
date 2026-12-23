// /contact/ in every language it is published in. The text of each language is a component of its own: ./<language>/Contact.tsx.
import type { Metadata } from 'next'
import type { Locale } from '@/i18n/config'
import { pageAlternates } from '@/i18n/alternates'
import * as en from './en/Contact'
import * as zhHans from './zh-Hans/Contact'
import * as zhHant from './zh-Hant/Contact'
import * as ko from './ko/Contact'
import * as fr from './fr/Contact'
import * as es from './es/Contact'
import * as ja from './ja/Contact'

const PAGES: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function contactMetadata(locale: Locale): Metadata {
  const m = PAGES[locale].meta
  return { title: m.title, description: m.description, alternates: pageAlternates('/contact/', locale) }
}

export function ContactView({ locale }: { locale: Locale }) {
  const { Page } = PAGES[locale]
  return <Page />
}
