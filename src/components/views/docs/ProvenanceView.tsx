// /docs/provenance/ in every language it is published in. The text of each language is a component of its own: ./<language>/Provenance.tsx.
import type { Metadata } from 'next'
import type { Locale } from '@/i18n/config'
import { pageAlternates } from '@/i18n/alternates'
import * as en from './en/Provenance'
import * as zhHans from './zh-Hans/Provenance'
import * as zhHant from './zh-Hant/Provenance'
import * as ko from './ko/Provenance'
import * as fr from './fr/Provenance'
import * as es from './es/Provenance'
import * as ja from './ja/Provenance'

const PAGES: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function provenanceMetadata(locale: Locale): Metadata {
  const m = PAGES[locale].meta
  return { title: m.title, description: m.description, alternates: pageAlternates('/docs/provenance/', locale) }
}

export function ProvenanceView({ locale }: { locale: Locale }) {
  const { Page } = PAGES[locale]
  return <Page />
}
