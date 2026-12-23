// Words and punctuation used by many components.
import type { Locale } from './config.ts'
import { text as en } from './pages/en/Common.ts'
import { text as zhHans } from './pages/zh-Hans/Common.ts'

export const COMMON: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans }
