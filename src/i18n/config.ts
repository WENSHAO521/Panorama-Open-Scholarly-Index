// The interface languages. English is the default and lives at the root of the site; every other language
// gets a path prefix (for example /zh/ for Simplified Chinese). A language is added here only together with
// its message file, so that `Record<Locale, …>` below stays complete.
export const LOCALES = ['en', 'zh-Hans', 'zh-Hant', 'ko', 'ja', 'es', 'fr'] as const
export type Locale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE = 'en' satisfies Locale

/** Path prefix of each language, without a trailing slash. English has none, so its addresses do not change. */
export const URL_PREFIX: Record<Locale, string> = { en: '', 'zh-Hans': '/zh', 'zh-Hant': '/zh-hant', ko: '/ko', ja: '/ja', es: '/es', fr: '/fr' }

/** The `lang` attribute of the <html> element, also the hreflang value of the language's pages. */
export const HTML_LANG: Record<Locale, string> = { en: 'en', 'zh-Hans': 'zh-Hans', 'zh-Hant': 'zh-Hant', ko: 'ko', ja: 'ja', es: 'es', fr: 'fr' }

/** Each language's name in that language, as shown in the language switcher. Not translated. */
export const LANGUAGE_NAME: Record<Locale, string> = { en: 'English', 'zh-Hans': '简体中文', 'zh-Hant': '繁體中文', ko: '한국어', ja: '日本語', es: 'Español', fr: 'Français' }

/** `openGraph.locale` of each language's pages. */
export const OG_LOCALE: Record<Locale, string> = { en: 'en_US', 'zh-Hans': 'zh_CN', 'zh-Hant': 'zh_TW', ko: 'ko_KR', ja: 'ja_JP', es: 'es_ES', fr: 'fr_FR' }

/** Address of `href` (a path starting with "/") in the given language. */
export function localePath(locale: string, href: string, prefix: Record<string, string> = URL_PREFIX): string {
  return /^\/(?!\/)/.test(href) ? `${prefix[locale]}${href}` : href
}

/** The language of an address: the one whose prefix it starts with, otherwise English. */
export function localeOfPath(pathname: string): Locale {
  return LOCALES.find(l => URL_PREFIX[l] && (pathname === URL_PREFIX[l] || pathname.startsWith(`${URL_PREFIX[l]}/`))) ?? DEFAULT_LOCALE
}

/** The path without a language prefix: "/zh/journals/" becomes "/journals/". */
export function stripLocale(pathname: string, prefixes: Record<string, string> = URL_PREFIX): string {
  for (const prefix of Object.values(prefixes)) {
    if (prefix && (pathname === prefix || pathname.startsWith(`${prefix}/`))) return pathname.slice(prefix.length) || '/'
  }
  return pathname
}
