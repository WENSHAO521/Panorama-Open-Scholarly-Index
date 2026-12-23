// /ratings/early-stage/ in every language it is published in. The text of each language is a component of its own: ./<language>/AjrEarlyStage.tsx.
import type { Metadata } from 'next'
import type { Locale } from '@/i18n/config'
import { pageAlternates } from '@/i18n/alternates'
import * as en from './en/AjrEarlyStage'
import * as zhHans from './zh-Hans/AjrEarlyStage'
import * as zhHant from './zh-Hant/AjrEarlyStage'
import * as ko from './ko/AjrEarlyStage'
import * as fr from './fr/AjrEarlyStage'
import * as es from './es/AjrEarlyStage'
import * as ja from './ja/AjrEarlyStage'

const PAGES: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function ajrEarlyStageMetadata(locale: Locale): Metadata {
  const m = PAGES[locale].meta
  return { title: m.title, description: m.description, alternates: pageAlternates('/ratings/early-stage/', locale) }
}

export function AjrEarlyStageView({ locale }: { locale: Locale }) {
  const { Page } = PAGES[locale]
  return <Page />
}
