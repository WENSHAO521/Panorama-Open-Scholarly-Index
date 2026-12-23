// The News list (/announcements/), in every language it is published in. An item with a version in the page's
// language is listed and linked in that language; the others are listed in English and link to the English page.
import Link from 'next/link'
import type { Metadata } from 'next'
import { ANNOUNCEMENTS, announcementText } from '@/lib/announcements'
import { PageHeader } from '@/components/db'
import type { Locale } from '@/i18n/config'
import { localizedHref, pageAlternates } from '@/i18n/alternates'
import { formatLongDate } from '@/i18n/format'

const en = {
  title: 'News', about: 'About',
  description: 'Updates to POSI coverage, methodology and services.',
  english: null as string | null,
}
const WORDS: Record<Locale, typeof en> = {
  en,
  'zh-Hans': {
    title: '新闻动态', about: '关于',
    description: 'POSI 收录范围、评价方法与服务的更新。',
    english: '英文',
  },
}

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
