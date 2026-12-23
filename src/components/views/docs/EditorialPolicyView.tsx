// /editorial-policy/ in every language it is published in. The text of each language is a component of its own: ./<language>/EditorialPolicy.tsx.
import type { Metadata } from 'next'
import type { Locale } from '@/i18n/config'
import { pageAlternates } from '@/i18n/alternates'
import * as en from './en/EditorialPolicy'
import * as zhHans from './zh-Hans/EditorialPolicy'
import * as zhHant from './zh-Hant/EditorialPolicy'
import * as ko from './ko/EditorialPolicy'
import * as fr from './fr/EditorialPolicy'
import * as es from './es/EditorialPolicy'
import * as ja from './ja/EditorialPolicy'

const PAGES: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function editorialPolicyMetadata(locale: Locale): Metadata {
  const m = PAGES[locale].meta
  return { title: m.title, description: m.description, alternates: pageAlternates('/editorial-policy/', locale) }
}

export function EditorialPolicyView({ locale }: { locale: Locale }) {
  const { Page } = PAGES[locale]
  return <Page />
}
