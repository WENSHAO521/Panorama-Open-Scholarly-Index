// One News item (/announcements/<slug>/), in every language it is published in. The text comes from
// content/announcements/<slug>.json; only the words around it are here.
import { Fragment } from 'react'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { announcementsIn, getAnnouncementBySlug } from '@/lib/announcements'
import { PageHeader } from '@/components/db'
import { DEFAULT_LOCALE, HTML_LANG, LOCALES, localePath, type Locale } from '@/i18n/config'
import { localizedHref, pageAlternates } from '@/i18n/alternates'
import { formatLongDate } from '@/i18n/format'

const en = { news: 'News', all: 'All news', notFound: 'News item not found' }
const WORDS: Record<Locale, typeof en> = {
  en,
  'zh-Hans': { news: '新闻动态', all: '全部动态', notFound: '未找到该新闻' },
}

/** The link to the item in each language, written in that language. */
const READ_IN: Record<Locale, string> = { en: 'English version', 'zh-Hans': '阅读中文版' }

export function announcementParams(locale: Locale) {
  return announcementsIn(locale).map(a => ({ slug: a.slug }))
}

export function announcementMetadata(slug: string, locale: Locale): Metadata {
  const text = getAnnouncementBySlug(slug)?.text[locale]
  return text
    ? { title: text.title, description: text.summary, alternates: pageAlternates(`/announcements/${slug}/`, locale) }
    : { title: WORDS[locale].notFound }
}

export function AnnouncementView({ slug, locale }: { slug: string; locale: Locale }) {
  const a = getAnnouncementBySlug(slug)
  const text = a?.text[locale]
  if (!a || !text) notFound()
  const w = WORDS[locale]
  const date = formatLongDate(locale, a.date)
  return (
    <div>
      <PageHeader locale={locale} title={text.title} crumbs={[{ label: 'POSI', href: localizedHref(locale, '/') }, { label: w.news, href: localizedHref(locale, '/announcements/') }, { label: date }]}>
        <time dateTime={a.date} className={locale === DEFAULT_LOCALE ? 'font-mono text-[14px]' : 'text-[14px] tnum'} style={{ color: 'var(--muted)' }}>{date}</time>
      </PageHeader>
      <div className="doc">
        {text.body.map((p, i) => <p key={i}>{p}</p>)}
        <p className="pt-4">
          <Link href={localizedHref(locale, '/announcements/')}>{w.all}</Link>
          {LOCALES.filter(l => l !== locale && a.text[l]).map(l => (
            <Fragment key={l}> · <Link href={localePath(l, `/announcements/${a.slug}/`)} lang={HTML_LANG[l]}>{READ_IN[l]}</Link></Fragment>
          ))}
        </p>
      </div>
    </div>
  )
}
