// /pci/ in every language it is published in. The text of each language is a component of its own: ./<language>/Pci.tsx.
import type { Metadata } from 'next'
import type { Locale } from '@/i18n/config'
import { pageAlternates } from '@/i18n/alternates'
import * as en from './en/Pci'
import * as zhHans from './zh-Hans/Pci'
import * as zhHant from './zh-Hant/Pci'
import * as ko from './ko/Pci'
import * as fr from './fr/Pci'
import * as es from './es/Pci'
import * as ja from './ja/Pci'

const PAGES: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function pciMetadata(locale: Locale): Metadata {
  const m = PAGES[locale].meta
  return { title: m.title, description: m.description, alternates: pageAlternates('/pci/', locale) }
}

export function PciView({ locale }: { locale: Locale }) {
  const { Page } = PAGES[locale]
  return <Page />
}
