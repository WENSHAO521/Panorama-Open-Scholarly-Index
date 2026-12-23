// /methodology/ in every language it is published in. The text of each language is a component of its own: ./<language>/Methodology.tsx.
import type { Metadata } from 'next'
import type { Locale } from '@/i18n/config'
import { pageAlternates } from '@/i18n/alternates'
import * as en from './en/Methodology'
import * as zhHans from './zh-Hans/Methodology'
import * as zhHant from './zh-Hant/Methodology'
import * as ko from './ko/Methodology'
import * as fr from './fr/Methodology'
import * as es from './es/Methodology'
import * as ja from './ja/Methodology'

const PAGES: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function methodologyMetadata(locale: Locale): Metadata {
  const m = PAGES[locale].meta
  return { title: m.title, description: m.description, alternates: pageAlternates('/methodology/', locale) }
}

export function MethodologyView({ locale }: { locale: Locale }) {
  const { Page } = PAGES[locale]
  return <Page />
}
