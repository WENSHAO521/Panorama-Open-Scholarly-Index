// The current Citation Ranking overview (/rankings/), in every language it is published in.
import type { Metadata } from 'next'
import { getRankings } from '@/lib/rankings'
import { getEdition } from '@/lib/ranking-editions'
import { RankingsOverview } from '@/components/RankingViews'
import type { Locale } from '@/i18n/config'
import { pageAlternates } from '@/i18n/alternates'
import { text as en } from '@/i18n/pages/en/RankingsView'
import { text as zhHans } from '@/i18n/pages/zh-Hans/RankingsView'
import { text as zhHant } from '@/i18n/pages/zh-Hant/RankingsView'
import { text as ko } from '@/i18n/pages/ko/RankingsView'
import { text as fr } from '@/i18n/pages/fr/RankingsView'
import { text as es } from '@/i18n/pages/es/RankingsView'
import { text as ja } from '@/i18n/pages/ja/RankingsView'

const META: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function rankingsMetadata(locale: Locale): Metadata {
  return { ...META[locale], alternates: pageAlternates('/rankings/', locale) }
}

export function RankingsView({ locale }: { locale: Locale }) {
  return <RankingsOverview e={getEdition(getRankings().year)!} locale={locale} />
}
