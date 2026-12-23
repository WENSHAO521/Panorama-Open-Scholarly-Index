// /docs/schema/ in every language it is published in. The text of each language is a component of its own: ./<language>/Schema.tsx.
import type { Metadata } from 'next'
import type { Locale } from '@/i18n/config'
import { pageAlternates } from '@/i18n/alternates'
import * as en from './en/Schema'
import * as zhHans from './zh-Hans/Schema'
import * as zhHant from './zh-Hant/Schema'
import * as ko from './ko/Schema'
import * as fr from './fr/Schema'
import * as es from './es/Schema'
import * as ja from './ja/Schema'

const PAGES: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function schemaMetadata(locale: Locale): Metadata {
  const m = PAGES[locale].meta
  return { title: m.title, description: m.description, alternates: pageAlternates('/docs/schema/', locale) }
}

export function SchemaView({ locale }: { locale: Locale }) {
  const { Page } = PAGES[locale]
  return <Page />
}
