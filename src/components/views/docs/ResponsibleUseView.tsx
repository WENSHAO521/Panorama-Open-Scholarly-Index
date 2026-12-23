// /responsible-use/ in every language it is published in. The text of each language is a component of its own: ./<language>/ResponsibleUse.tsx.
import type { Metadata } from 'next'
import type { Locale } from '@/i18n/config'
import { pageAlternates } from '@/i18n/alternates'
import * as en from './en/ResponsibleUse'
import * as zhHans from './zh-Hans/ResponsibleUse'
import * as zhHant from './zh-Hant/ResponsibleUse'
import * as ko from './ko/ResponsibleUse'
import * as fr from './fr/ResponsibleUse'
import * as es from './es/ResponsibleUse'
import * as ja from './ja/ResponsibleUse'

const PAGES: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function responsibleUseMetadata(locale: Locale): Metadata {
  const m = PAGES[locale].meta
  return { title: m.title, description: m.description, alternates: pageAlternates('/responsible-use/', locale) }
}

export function ResponsibleUseView({ locale }: { locale: Locale }) {
  const { Page } = PAGES[locale]
  return <Page />
}
