// The table that turns an AJR Score into an AJR Rating.
import { AJR_RATING_SCALE, ajrRatingRange } from '@/lib/evaluation/rules'
import type { Locale } from '@/i18n/config'
import { text as en } from '@/i18n/pages/en/AjrRatingScale'
import { text as zhHans } from '@/i18n/pages/zh-Hans/AjrRatingScale'
import { text as zhHant } from '@/i18n/pages/zh-Hant/AjrRatingScale'
import { text as ko } from '@/i18n/pages/ko/AjrRatingScale'
import { text as fr } from '@/i18n/pages/fr/AjrRatingScale'
import { text as es } from '@/i18n/pages/es/AjrRatingScale'
import { text as ja } from '@/i18n/pages/ja/AjrRatingScale'

const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function AjrRatingScale({ locale = 'en' }: { locale?: Locale }) {
  const w = WORDS[locale]
  return (
    <div className="ledger-scroll max-w-[420px]">
      <table className="ledger">
        <thead><tr><th>{w.score}</th><th>{w.rating}</th></tr></thead>
        <tbody>{AJR_RATING_SCALE.map(([r]) => <tr key={r}><td className="font-mono text-[14px]">{ajrRatingRange(r)}</td><td className="font-medium">{w.value(r)}</td></tr>)}</tbody>
      </table>
    </div>
  )
}
