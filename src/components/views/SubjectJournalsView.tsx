// The journals of one subject category (/journals/subject/<code>/), in every language it is published in.
import { Suspense } from 'react'
import Link from 'next/link'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getDirectoryCategories, categoryFiles, categoryLabel } from '@/lib/global-journals'
import { CategoryJournals } from '@/components/CategoryJournals'
import { PageHeader, fmt } from '@/components/db'
import type { Locale } from '@/i18n/config'
import { localizedHref, pageAlternates } from '@/i18n/alternates'
import { fill, subjectName } from '@/i18n/format'
import { text as en } from '@/i18n/pages/en/SubjectJournalsView'
import { text as zhHans } from '@/i18n/pages/zh-Hans/SubjectJournalsView'
import { text as zhHant } from '@/i18n/pages/zh-Hant/SubjectJournalsView'
import { text as ko } from '@/i18n/pages/ko/SubjectJournalsView'
import { text as fr } from '@/i18n/pages/fr/SubjectJournalsView'
import { text as es } from '@/i18n/pages/es/SubjectJournalsView'
import { text as ja } from '@/i18n/pages/ja/SubjectJournalsView'

const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

/** The categories with journals, one page each. */
export function subjectJournalsParams() {
  return getDirectoryCategories().filter(c => c.count > 0).map(c => ({ code: c.code }))
}

function nameOf(locale: Locale, code: string): string {
  return subjectName(locale, code, categoryLabel(code))
}

export function subjectJournalsMetadata(code: string, locale: Locale): Metadata {
  const w = WORDS[locale]
  const name = nameOf(locale, code)
  return {
    title: fill(w.metaTitle, { name }),
    description: fill(w.metaDescription, { name }),
    alternates: pageAlternates(`/journals/subject/${code}/`, locale),
  }
}

export function SubjectJournalsView({ code, locale }: { code: string; locale: Locale }) {
  const cat = getDirectoryCategories().find(c => c.code === code)
  if (!cat || !cat.count) notFound()
  const w = WORDS[locale]
  const href = (p: string) => localizedHref(locale, p)
  const special = code === 'unclassified' || code === 'multidisciplinary'

  return (
    <div className="wrap">
      <PageHeader
        tone="sand"
        art="tiles"
        float
        locale={locale}
        title={nameOf(locale, code)}
        crumbs={[{ label: 'POSI', href: href('/') }, { label: w.journals, href: href('/journals/') }, { label: code === 'unclassified' ? w.unclassified : code === 'multidisciplinary' ? w.multi : code }]}
        actions={!special ? <Link href={href(`/rankings/${code}/`)} className="btn">{w.rankings}</Link> : undefined}
      >
        <p>
          {fill(w.count, { n: fmt(cat.count, locale) })}{cat.core ? fill(w.core, { n: fmt(cat.core, locale) }) : ''}{w.end}
          {code === 'unclassified'
            ? w.unclassifiedNote
            : code === 'multidisciplinary'
              ? w.multiNote
              : fill(w.domain, { domain: subjectName(locale, cat.domain, cat.domainName) })}
        </p>
      </PageHeader>
      <Suspense fallback={<TableSkeleton />}>
        <CategoryJournals code={code} files={categoryFiles(code)} total={cat.count} />
      </Suspense>
    </div>
  )
}

function TableSkeleton() {
  return (
    <div className="space-y-3" aria-hidden="true">
      <div className="h-16 rounded-[var(--radius)] animate-pulse" style={{ background: 'var(--posi-surface-sunken)' }} />
      {Array.from({ length: 10 }).map((_, i) => <div key={i} className="h-11 rounded-[var(--radius)] animate-pulse" style={{ background: 'var(--posi-surface-soft)' }} />)}
    </div>
  )
}
