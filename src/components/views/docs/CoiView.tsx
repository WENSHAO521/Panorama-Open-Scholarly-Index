// /coi/ in every language it is published in. The text of each language is a component of its own: ./<language>/Coi.tsx.
import type { Metadata } from 'next'
import type { Locale } from '@/i18n/config'
import { pageAlternates } from '@/i18n/alternates'
import * as en from './en/Coi'
import * as zhHans from './zh-Hans/Coi'
import * as zhHant from './zh-Hant/Coi'
import * as ko from './ko/Coi'
import * as fr from './fr/Coi'
import * as es from './es/Coi'
import * as ja from './ja/Coi'

const PAGES: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function coiMetadata(locale: Locale): Metadata {
  const m = PAGES[locale].meta
  return { title: m.title, description: m.description, alternates: pageAlternates('/coi/', locale) }
}

export function CoiView({ locale }: { locale: Locale }) {
  const { Page } = PAGES[locale]
  return <Page />
}
