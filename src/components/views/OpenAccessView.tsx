// The open access journal directory (/journals/open-access/), in every language it is published in.
import Link from 'next/link'
import type { Metadata } from 'next'
import { getDirectory, getDirectoryCategories } from '@/lib/global-journals'
import { PageHeader, fmt } from '@/components/db'
import { SubjectGrid } from '@/components/SubjectGrid'
import type { Locale } from '@/i18n/config'
import { localizedHref, pageAlternates } from '@/i18n/alternates'
import { fill } from '@/i18n/format'
import { text as en } from '@/i18n/pages/en/OpenAccessView'
import { text as zhHans } from '@/i18n/pages/zh-Hans/OpenAccessView'
import { text as zhHant } from '@/i18n/pages/zh-Hant/OpenAccessView'
import { text as ko } from '@/i18n/pages/ko/OpenAccessView'
import { text as fr } from '@/i18n/pages/fr/OpenAccessView'
import { text as es } from '@/i18n/pages/es/OpenAccessView'
import { text as ja } from '@/i18n/pages/ja/OpenAccessView'

const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function openAccessMetadata(locale: Locale): Metadata {
  const w = WORDS[locale]
  return { title: w.title, description: w.description, alternates: pageAlternates('/journals/open-access/', locale) }
}

export function OpenAccessView({ locale }: { locale: Locale }) {
  const w = WORDS[locale]
  const href = (p: string) => localizedHref(locale, p)
  const { records } = getDirectory()
  const oa = records.filter(r => r.oa)
  const doaj = oa.filter(r => r.dj).length
  return (
    <div className="wrap">
      <PageHeader tone="sand" art="open" locale={locale} title={w.title} crumbs={[{ label: 'POSI', href: href('/') }, { label: w.journals, href: href('/journals/') }, { label: w.crumb }]}>
        <p>{fill(w.lead, { n: fmt(oa.length, locale), doaj: fmt(doaj, locale) })}</p>
      </PageHeader>
      <SubjectGrid cats={getDirectoryCategories()} count={c => c.oa} query="?oa=1" locale={locale} level="h2" />
      <p className="mt-8 text-[15px]" style={{ color: 'var(--muted)' }}>
        {w.source} <Link href={href('/journals/')} className="tlink">{w.all}</Link>
      </p>
    </div>
  )
}
