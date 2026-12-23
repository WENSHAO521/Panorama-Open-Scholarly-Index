// /pqf/ in every language it is published in. The text of each language is a component of its own: ./<language>/Pqf.tsx.
import type { Metadata } from 'next'
import type { Locale } from '@/i18n/config'
import { pageAlternates } from '@/i18n/alternates'
import * as en from './en/Pqf'
import * as zhHans from './zh-Hans/Pqf'
import * as zhHant from './zh-Hant/Pqf'
import * as ko from './ko/Pqf'
import * as fr from './fr/Pqf'
import * as es from './es/Pqf'
import * as ja from './ja/Pqf'

const PAGES: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function pqfMetadata(locale: Locale): Metadata {
  const m = PAGES[locale].meta
  return { title: m.title, description: m.description, alternates: pageAlternates('/pqf/', locale) }
}

export function PqfView({ locale }: { locale: Locale }) {
  const { Page } = PAGES[locale]
  return <Page />
}
