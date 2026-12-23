// The pages of every language except English share one set of route files, src/app/[lang]/, where [lang] is the
// language's address prefix ("zh"). A page is built in a language only when TRANSLATED_PATHS or TRANSLATED_SECTIONS
// (./alternates.ts) lists it, so adding a language adds no route files.
import type { ComponentType } from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { DEFAULT_LOCALE, LOCALES, URL_PREFIX, type Locale } from './config'
import { availableLocales } from './alternates'

export type TranslatedLocale = Exclude<Locale, typeof DEFAULT_LOCALE>

export const TRANSLATED_LOCALES = LOCALES.filter((l): l is TranslatedLocale => l !== DEFAULT_LOCALE)

/** The value of [lang] for a language: its prefix without the slash. */
const segmentOf = (locale: Locale) => URL_PREFIX[locale].slice(1)

/** The parameters of a route under [lang], as Next.js passes them. */
export type LangProps<P extends object = object> = { params: Promise<{ lang: string } & P> }

/** The language of a page under [lang]. */
export async function localeOf(props: LangProps): Promise<TranslatedLocale> {
  const { lang } = await props.params
  return TRANSLATED_LOCALES.find(l => segmentOf(l) === lang) ?? notFound()
}

/**
 * generateStaticParams of a page with its own parameters: `params` gives them for each language, and `path` the
 * page's address without the language prefix. Pages that do not exist in a language are left out.
 */
export function langParams<P extends object>(params: (locale: TranslatedLocale) => P[], path: (p: P) => string): ({ lang: string } & P)[] {
  return TRANSLATED_LOCALES.flatMap(l => params(l).filter(p => availableLocales(path(p)).includes(l)).map(p => ({ lang: segmentOf(l), ...p })))
}

/** The exports of a page without parameters of its own, at `path` in each language that has it. */
export function translatedPage(path: string, metadata: (locale: TranslatedLocale) => Metadata, View: ComponentType<{ locale: Locale }>) {
  return {
    params: () => langParams(() => [{}], () => path),
    metadata: async (props: LangProps) => metadata(await localeOf(props)),
    Page: async (props: LangProps) => <View locale={await localeOf(props)} />,
  }
}
