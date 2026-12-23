// /psg-format/ in every language it is published in. The text of each language is a component of its own: ./<language>/PsgFormat.tsx.
import type { Metadata } from 'next'
import type { Locale } from '@/i18n/config'
import { pageAlternates } from '@/i18n/alternates'
import * as en from './en/PsgFormat'
import * as zhHans from './zh-Hans/PsgFormat'
import * as zhHant from './zh-Hant/PsgFormat'
import * as ko from './ko/PsgFormat'
import * as fr from './fr/PsgFormat'
import * as es from './es/PsgFormat'
import * as ja from './ja/PsgFormat'

const PAGES: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function psgFormatMetadata(locale: Locale): Metadata {
  const m = PAGES[locale].meta
  return { title: m.title, description: m.description, alternates: pageAlternates('/psg-format/', locale) }
}

export function PsgFormatView({ locale }: { locale: Locale }) {
  const { Page } = PAGES[locale]
  return <Page />
}
