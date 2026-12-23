// The journal directory (/journals/), in every language it is published in.
import { Suspense } from 'react'
import Link from 'next/link'
import type { Metadata } from 'next'
import { getDirectory, getDirectoryCategories } from '@/lib/global-journals'
import { JournalSearch } from '@/components/JournalSearch'
import { Figures, PageHeader, SectionTitle, fmt } from '@/components/db'
import { SubjectGrid } from '@/components/SubjectGrid'
import type { Locale } from '@/i18n/config'
import { localizedHref, pageAlternates } from '@/i18n/alternates'
import { fill } from '@/i18n/format'
import { text as en } from '@/i18n/pages/en/JournalsView'
import { text as zhHans } from '@/i18n/pages/zh-Hans/JournalsView'
import { text as zhHant } from '@/i18n/pages/zh-Hant/JournalsView'
import { text as ko } from '@/i18n/pages/ko/JournalsView'
import { text as fr } from '@/i18n/pages/fr/JournalsView'
import { text as es } from '@/i18n/pages/es/JournalsView'
import { text as ja } from '@/i18n/pages/ja/JournalsView'
import { COMMON } from '@/i18n/common'

const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function journalsMetadata(locale: Locale): Metadata {
  const w = WORDS[locale]
  return { title: w.title, description: w.description, alternates: pageAlternates('/journals/', locale) }
}

export function JournalsView({ locale }: { locale: Locale }) {
  const w = WORDS[locale]
  const href = (p: string) => localizedHref(locale, p)
  const { records } = getDirectory()
  const cats = getDirectoryCategories()
  const classified = cats.filter(c => c.code !== 'unclassified' && c.code !== 'multidisciplinary' && c.count > 0)
  const unclassified = cats.find(c => c.code === 'unclassified')
  const core = records.filter(r => r.core).length
  const oa = records.filter(r => r.oa).length

  return (
    <div className="wrap">
      <PageHeader tone="sand" art="shelf" float locale={locale} title={w.title} crumbs={[{ label: 'POSI', href: href('/') }, { label: w.title }]}>
        <p>{fill(w.lead, { n: fmt(records.length, locale) })}</p>
      </PageHeader>

      <Suspense fallback={null}>
        <JournalSearch />
      </Suspense>

      <div className="mt-14">
        <Figures items={[
          { label: w.stats.indexed, value: fmt(records.length, locale) },
          { label: w.stats.core, value: fmt(core, locale), href: href('/core-collection/') },
          { label: w.stats.oa, value: fmt(oa, locale), href: href('/journals/open-access/') },
          { label: w.stats.subjects, value: fmt(classified.length, locale), href: href('/subjects/') },
        ]} />
      </div>

      <section aria-labelledby="by-subject" className="mt-20">
        <SectionTitle id="by-subject">{w.bySubject}</SectionTitle>
        <SubjectGrid cats={cats} locale={locale} />
        {unclassified && unclassified.count > 0 && (
          <div className="callout mt-10 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
            <p className="flex-1">
              <span className="font-medium" style={{ color: 'var(--ink)' }}>{fill(w.unclassifiedTitle, { n: fmt(unclassified.count, locale) })}</span>{COMMON[locale].space}
              {w.unclassifiedBody}
            </p>
            <Link href={href('/journals/subject/unclassified/')} className="btn shrink-0">{w.az}</Link>
          </div>
        )}
      </section>
    </div>
  )
}
