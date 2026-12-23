// The News items. Each is one file, content/announcements/<slug>.json, holding its date and its text in every
// language it is published in (see content/announcements/README.md). Read from disk at build time, so only server
// components, routes and tests may import this module; client code that needs to know which items exist in a
// language uses src/i18n/news-languages.json (through src/i18n/alternates.ts).
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { DEFAULT_LOCALE, type Locale } from '../i18n/config.ts'

export interface AnnouncementText {
  title: string
  summary: string
  /** Paragraphs, rendered in order. */
  body: string[]
}

export interface Announcement {
  /** The file name without .json, and the address: /announcements/<slug>/. */
  slug: string
  /** ISO yyyy-mm-dd. */
  date: string
  /** Among items of the same date, the higher is listed first. */
  order: number
  /** English is always present; every other language is optional. */
  text: Partial<Record<Locale, AnnouncementText>> & Record<typeof DEFAULT_LOCALE, AnnouncementText>
}

const DIR = join(process.cwd(), 'content/announcements')

/** Every News item, newest first. */
export const ANNOUNCEMENTS: Announcement[] = readdirSync(DIR)
  .filter(f => f.endsWith('.json'))
  .map(f => {
    const { date, order = 0, ...text } = JSON.parse(readFileSync(join(DIR, f), 'utf8'))
    return { slug: f.slice(0, -'.json'.length), date, order, text }
  })
  .sort((a, b) => b.date.localeCompare(a.date) || b.order - a.order || a.slug.localeCompare(b.slug))

export function getAnnouncementBySlug(slug: string): Announcement | undefined {
  return ANNOUNCEMENTS.find(a => a.slug === slug)
}

/** The items published in `locale`. */
export function announcementsIn(locale: Locale): Announcement[] {
  return ANNOUNCEMENTS.filter(a => a.text[locale])
}

/** The item's text in `locale`, or in English when it has not been translated; `lang` is the language returned. */
export function announcementText(a: Announcement, locale: Locale): AnnouncementText & { lang: Locale } {
  const own = a.text[locale]
  return own ? { ...own, lang: locale } : { ...a.text[DEFAULT_LOCALE], lang: DEFAULT_LOCALE }
}
