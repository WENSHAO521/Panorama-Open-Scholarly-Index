// Small formatting helpers for translated text.
import type { Locale } from './config.ts'
import { PSC_JA } from './psc-ja.ts'
import { PSC_ES } from './psc-es.ts'
import { PSC_FR } from './psc-fr.ts'
import { PSC_KO } from './psc-ko.ts'
import { PSC_ZH_HANT } from './psc-zh-Hant.ts'
import { PSC_ZH_HANS } from './psc-zh-Hans.ts'

/** The Intl locale that writes each language's dates. */
const DATE_LOCALE: Record<Locale, string> = { en: 'en-GB', 'zh-Hans': 'zh-Hans-CN', 'zh-Hant': 'zh-Hant-TW', ko: 'ko-KR', ja: 'ja-JP', es: 'es-ES', fr: 'fr-FR' }

/** Subject category names by PSC code; English names come with the data. */
const PSC_NAMES: Record<Locale, Record<string, string>> = { en: {}, 'zh-Hans': PSC_ZH_HANS, 'zh-Hant': PSC_ZH_HANT, ko: PSC_KO, ja: PSC_JA, es: PSC_ES, fr: PSC_FR }

/** Fills `{name}` placeholders in a message. */
export function fill(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m))
}

/** A calendar date (YYYY-MM-DD) as the language writes it: "12 Oct 2026", "2026年10月12日". */
export function formatDate(locale: Locale, date: string): string {
  const d = new Date(`${date}T00:00:00Z`)
  return d.toLocaleDateString(DATE_LOCALE[locale], { day: 'numeric', month: locale === 'en' ? 'short' : 'long', year: 'numeric', timeZone: 'UTC' })
}

/** A calendar date with the month in full: "12 October 2026", "2026年10月12日". */
export function formatLongDate(locale: Locale, date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString(DATE_LOCALE[locale], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
}

/** A month (from a YYYY-MM-DD date) as the language writes it: "October 2026", "2026年10月". */
export function formatMonth(locale: Locale, date: string): string {
  const d = new Date(`${date}T00:00:00Z`)
  return d.toLocaleDateString(DATE_LOCALE[locale], { month: 'long', year: 'numeric', timeZone: 'UTC' })
}

/**
 * The name of a PSC subject category (or domain) in the language; `english` is the name the data carries, used for
 * English and for any code without a translation. The codes (P1.01 …) are the same in every language.
 */
export function subjectName(locale: Locale, code: string, english: string): string {
  return PSC_NAMES[locale][code] ?? english
}
