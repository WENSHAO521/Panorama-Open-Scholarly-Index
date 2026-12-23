// Metadata of the client-rendered journal pages: the profile (/journal/?issn=) and the Discovered record viewer (/record/).
import type { Metadata } from 'next'
import type { Locale } from '@/i18n/config'
import { text as enProfile } from '@/i18n/pages/en/journal-metadataProfile'
import { text as zhHansProfile } from '@/i18n/pages/zh-Hans/journal-metadataProfile'
import { text as zhHantProfile } from '@/i18n/pages/zh-Hant/journal-metadataProfile'
import { text as koProfile } from '@/i18n/pages/ko/journal-metadataProfile'
import { text as frProfile } from '@/i18n/pages/fr/journal-metadataProfile'
import { text as esProfile } from '@/i18n/pages/es/journal-metadataProfile'
import { text as jaProfile } from '@/i18n/pages/ja/journal-metadataProfile'
import { text as enRecord } from '@/i18n/pages/en/journal-metadataRecord'
import { text as zhHansRecord } from '@/i18n/pages/zh-Hans/journal-metadataRecord'
import { text as zhHantRecord } from '@/i18n/pages/zh-Hant/journal-metadataRecord'
import { text as koRecord } from '@/i18n/pages/ko/journal-metadataRecord'
import { text as frRecord } from '@/i18n/pages/fr/journal-metadataRecord'
import { text as esRecord } from '@/i18n/pages/es/journal-metadataRecord'
import { text as jaRecord } from '@/i18n/pages/ja/journal-metadataRecord'

const PROFILE: Record<Locale, typeof enProfile> = { en: enProfile, 'zh-Hans': zhHansProfile, 'zh-Hant': zhHantProfile, ko: koProfile, fr: frProfile, es: esProfile, ja: jaProfile }

const RECORD: Record<Locale, typeof enRecord> = { en: enRecord, 'zh-Hans': zhHansRecord, 'zh-Hant': zhHantRecord, ko: koRecord, fr: frRecord, es: esRecord, ja: jaRecord }

// No canonical or hreflang: one address serves every journal through its query string, so a canonical would fold
// them all into one page.
export function journalProfileMetadata(locale: Locale): Metadata {
  return PROFILE[locale]
}

export function recordMetadata(locale: Locale): Metadata {
  return { ...RECORD[locale], robots: { index: false } }
}
