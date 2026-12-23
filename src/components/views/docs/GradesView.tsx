// /grades/ in every language it is published in. The text of each language is a component of its own: ./<language>/Grades.tsx.
import type { Metadata } from 'next'
import type { Locale } from '@/i18n/config'
import { pageAlternates } from '@/i18n/alternates'
import * as en from './en/Grades'
import * as zhHans from './zh-Hans/Grades'
import * as zhHant from './zh-Hant/Grades'
import * as ko from './ko/Grades'
import * as fr from './fr/Grades'
import * as es from './es/Grades'
import * as ja from './ja/Grades'

const PAGES: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function gradesMetadata(locale: Locale): Metadata {
  const m = PAGES[locale].meta
  return { title: m.title, description: m.description, alternates: pageAlternates('/grades/', locale) }
}

export function GradesView({ locale }: { locale: Locale }) {
  const { Page } = PAGES[locale]
  return <Page />
}
