// The publisher list (/publishers/), in every language it is published in.
import type { Metadata } from 'next'
import { getDirectory, getPublishers } from '@/lib/global-journals'
import { PublisherBrowser } from '@/components/PublisherBrowser'
import { PageHeader, fmt } from '@/components/db'
import { dataUrl } from '@/lib/data-base'
import type { Locale } from '@/i18n/config'
import { localizedHref, pageAlternates } from '@/i18n/alternates'
import { fill } from '@/i18n/format'
import { text as en } from '@/i18n/pages/en/PublishersView'
import { text as zhHans } from '@/i18n/pages/zh-Hans/PublishersView'
import { text as zhHant } from '@/i18n/pages/zh-Hant/PublishersView'
import { text as ko } from '@/i18n/pages/ko/PublishersView'
import { text as fr } from '@/i18n/pages/fr/PublishersView'
import { text as es } from '@/i18n/pages/es/PublishersView'
import { text as ja } from '@/i18n/pages/ja/PublishersView'

const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function publishersMetadata(locale: Locale): Metadata {
  const w = WORDS[locale]
  return { title: w.title, description: w.description, alternates: pageAlternates('/publishers/', locale) }
}

export function PublishersView({ locale }: { locale: Locale }) {
  const w = WORDS[locale]
  const all = getPublishers()
  const journals = all.reduce((s, r) => s + r.n, 0)
  const { source } = getDirectory()
  return (
    <div className="wrap">
      <PageHeader tone="olive" art="press" float locale={locale} title={w.title} crumbs={[{ label: 'POSI', href: localizedHref(locale, '/') }, { label: w.title }]}>
        <p>
          {fill(w.lead, { n: fmt(all.length, locale), journals: fmt(journals, locale) })}
          {source === 'global' ? w.global : w.curated}
          {w.names}<a href={dataUrl('meta/publishers.json')} className="tlink">JSON</a>{w.tail}
        </p>
      </PageHeader>
      <PublisherBrowser top={all.slice(0, 50)} />
    </div>
  )
}
