// /docs/certificates/ in every language it is published in. The text of each language is a component of its own: ./<language>/CertificatesDoc.tsx.
import type { Metadata } from 'next'
import type { Locale } from '@/i18n/config'
import { pageAlternates } from '@/i18n/alternates'
import * as en from './en/CertificatesDoc'
import * as zhHans from './zh-Hans/CertificatesDoc'
import * as zhHant from './zh-Hant/CertificatesDoc'
import * as ko from './ko/CertificatesDoc'
import * as fr from './fr/CertificatesDoc'
import * as es from './es/CertificatesDoc'
import * as ja from './ja/CertificatesDoc'

const PAGES: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function certificatesDocMetadata(locale: Locale): Metadata {
  const m = PAGES[locale].meta
  return { title: m.title, description: m.description, alternates: pageAlternates('/docs/certificates/', locale) }
}

export function CertificatesDocView({ locale }: { locale: Locale }) {
  const { Page } = PAGES[locale]
  return <Page />
}
