// Words and punctuation used by many components.
import type { Locale } from './config.ts'
import { text as en } from './pages/en/Common.ts'
import { text as zhHans } from './pages/zh-Hans/Common.ts'
import { text as zhHant } from './pages/zh-Hant/Common.ts'
import { text as ko } from './pages/ko/Common.ts'
import { text as fr } from './pages/fr/Common.ts'
import { text as es } from './pages/es/Common.ts'
import { text as ja } from './pages/ja/Common.ts'

export const COMMON: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }
