import { en } from './messages/en.ts'
import { zhHans } from './messages/zh-Hans.ts'
import { zhHant } from './messages/zh-Hant.ts'
import { ko } from './messages/ko.ts'
import { fr } from './messages/fr.ts'
import { es } from './messages/es.ts'
import { ja } from './messages/ja.ts'
import type { Locale } from './config.ts'

export type Messages = typeof en

const MESSAGES: Record<Locale, Messages> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function getMessages(locale: Locale): Messages {
  return MESSAGES[locale]
}

/** The part of the messages that client components read, passed through LocaleProvider. */
export type ClientMessages = Pick<Messages, 'common' | 'header' | 'footer' | 'nav' | 'docs' | 'search'>

export function clientMessages(m: Messages): ClientMessages {
  return { common: m.common, header: m.header, footer: m.footer, nav: m.nav, docs: m.docs, search: m.search }
}
