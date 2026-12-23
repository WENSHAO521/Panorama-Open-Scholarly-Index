// The News list (/announcements/), in every language it is published in. An item with a version in the page's
// language is listed and linked in that language; the others are listed in English and link to the English page.
import Link from 'next/link'
import type { Metadata } from 'next'
import { ANNOUNCEMENTS, announcementText } from '@/lib/announcements'
import { PageHeader } from '@/components/db'
import type { Locale } from '@/i18n/config'
import { localizedHref, pageAlternates } from '@/i18n/alternates'
import { formatLongDate } from '@/i18n/format'
import { text as en } from '@/i18n/pages/en/AnnouncementsView'
import { text as zhHans } from '@/i18n/pages/zh-Hans/AnnouncementsView'
import { text as zhHant } from '@/i18n/pages/zh-Hant/AnnouncementsView'
import { text as ko } from '@/i18n/pages/ko/AnnouncementsView'
import { text as fr } from '@/i18n/pages/fr/AnnouncementsView'
import { text as es } from '@/i18n/pages/es/AnnouncementsView'
import { text as ja } from '@/i18n/pages/ja/AnnouncementsView'

const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function announcementsMetadata(locale: Locale): Metadata {
  const w = WORDS[locale]
  return { title: w.title, description: w.description, alternates: pageAlternates('/announcements/', locale) }
}

export function AnnouncementsView({ locale }: { locale: Locale }) {
  const w = WORDS[locale]
  const href = (p: string) => localizedHref(locale, p)
  return (
    <div>
      <PageHeader locale={locale} title={w.title} crumbs={[{ label: 'POSI', href: href('/') }, { label: w.about, href: href('/about/') }, { label: w.title }]}>
        <p className="max-w-[68ch]">{w.description}</p>
      </PageHeader>
      <ol className="news-list">
        {ANNOUNCEMENTS.map(a => {
          const text = announcementText(a, locale)
          const lang = text.lang === locale ? undefined : text.lang
          return (
            <li key={a.slug}>
              <Link href={href(`/announcements/${a.slug}/`)}>
                <time dateTime={a.date}>{formatLongDate(locale, a.date)}</time>
                <div>
                  <h2 lang={lang} className="h3">{text.title}</h2>
                  <p lang={lang}>{text.summary}</p>
                  {lang && w.english && <span className="tag mt-3">{w.english}</span>}
                </div>
              </Link>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
