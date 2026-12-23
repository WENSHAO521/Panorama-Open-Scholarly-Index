// Publication search (/publications/), in every language it is published in.
import { Suspense } from 'react'
import type { Metadata } from 'next'
import { PublicationSearch } from '@/components/PublicationSearch'
import { PageHeader } from '@/components/db'
import type { Locale } from '@/i18n/config'
import { localizedHref, pageAlternates } from '@/i18n/alternates'
import { text as en } from '@/i18n/pages/en/PublicationsView'
import { text as zhHans } from '@/i18n/pages/zh-Hans/PublicationsView'
import { text as zhHant } from '@/i18n/pages/zh-Hant/PublicationsView'
import { text as ko } from '@/i18n/pages/ko/PublicationsView'
import { text as fr } from '@/i18n/pages/fr/PublicationsView'
import { text as es } from '@/i18n/pages/es/PublicationsView'
import { text as ja } from '@/i18n/pages/ja/PublicationsView'

const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function publicationsMetadata(locale: Locale): Metadata {
  return { ...WORDS[locale], alternates: pageAlternates('/publications/', locale) }
}

export function PublicationsView({ locale }: { locale: Locale }) {
  const w = WORDS[locale]
  return (
    <div className="wrap">
      <PageHeader tone="blue" art="results" float locale={locale} title={w.title} crumbs={[{ label: 'POSI', href: localizedHref(locale, '/') }, { label: w.title }]} />
      <Suspense fallback={null}>
        <PublicationSearch />
      </Suspense>
    </div>
  )
}
