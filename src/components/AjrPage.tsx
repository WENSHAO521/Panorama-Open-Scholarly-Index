// Shared body of the AJR pages (/ratings/, /ratings/early-stage/, /ratings/mature/). The text of each language is a
// component of its own: ./views/docs/<language>/AjrCommon.tsx.
import type { Locale } from '@/i18n/config'
import { AjrCommon as En } from './views/docs/en/AjrCommon'
import { AjrCommon as ZhHans } from './views/docs/zh-Hans/AjrCommon'
import { AjrCommon as ZhHant } from './views/docs/zh-Hant/AjrCommon'
import { AjrCommon as Ko } from './views/docs/ko/AjrCommon'
import { AjrCommon as Fr } from './views/docs/fr/AjrCommon'
import { AjrCommon as Es } from './views/docs/es/AjrCommon'
import { AjrCommon as Ja } from './views/docs/ja/AjrCommon'

const COMMON: Record<Locale, () => React.ReactNode> = { en: En, 'zh-Hans': ZhHans, 'zh-Hant': ZhHant, ko: Ko, fr: Fr, es: Es, ja: Ja }

export function AjrCommon({ locale = 'en' }: { locale?: Locale }) {
  const Body = COMMON[locale]
  return <Body />
}
