// About POSI (/about/), in every language it is published in.
import type { Metadata } from 'next'
import { getDirectory, getPublishers } from '@/lib/global-journals'
import { getCoreCollection, PSG_JOURNALS } from '@/lib/data'
import { getRankings, RANKING_AVAILABLE } from '@/lib/rankings'
import { Figures, PageHeader, fmt } from '@/components/db'
import type { Locale } from '@/i18n/config'
import { localizedHref, pageAlternates } from '@/i18n/alternates'
import { Page as En, type Data } from './en/About'
import { Page as ZhHans } from './zh-Hans/About'
import { Page as ZhHant } from './zh-Hant/About'
import { Page as Ko } from './ko/About'
import { Page as Fr } from './fr/About'
import { Page as Es } from './es/About'
import { Page as Ja } from './ja/About'
import { text as en } from '@/i18n/pages/en/AboutView'
import { text as zhHans } from '@/i18n/pages/zh-Hans/AboutView'
import { text as zhHant } from '@/i18n/pages/zh-Hant/AboutView'
import { text as ko } from '@/i18n/pages/ko/AboutView'
import { text as fr } from '@/i18n/pages/fr/AboutView'
import { text as es } from '@/i18n/pages/es/AboutView'
import { text as ja } from '@/i18n/pages/ja/AboutView'

const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

const BODY: Record<Locale, (d: Data) => React.ReactNode> = { en: En, 'zh-Hans': ZhHans, 'zh-Hant': ZhHant, ko: Ko, fr: Fr, es: Es, ja: Ja }

export function aboutMetadata(locale: Locale): Metadata {
  const w = WORDS[locale]
  return { title: w.title, description: w.description, alternates: pageAlternates('/about/', locale) }
}

export function AboutView({ locale }: { locale: Locale }) {
  const w = WORDS[locale]
  const Body = BODY[locale]
  const indexed = getDirectory().records.length
  const core = getCoreCollection().length
  const { ranked } = getRankings()
  const psg = PSG_JOURNALS.length
  const publishers = getPublishers().length
  const d: Data = { core, psg }

  return (
    <div>
      <PageHeader locale={locale} title={w.title} crumbs={[{ label: 'POSI', href: localizedHref(locale, '/') }, { label: w.crumb }]}>
        <p className="max-w-[68ch]">{w.lead}</p>
      </PageHeader>

      <Figures items={([
        [w.stats.indexed, fmt(indexed, locale)],
        [w.stats.core, fmt(core, locale)],
        // Before the first ranking edition, show a figure that exists rather than "Pending".
        RANKING_AVAILABLE ? [w.stats.ranked, fmt(ranked.length, locale)] : [w.stats.publishers, fmt(publishers, locale)],
        [w.stats.publications, w.stats.publicationsValue],
      ] as const).map(([label, value]) => ({ label, value }))} />
      <div className="h-14" />

      <Body {...d} />
    </div>
  )
}
