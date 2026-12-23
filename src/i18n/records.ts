// The names of the record states and fields in each language. English comes from lib/records and lib/schema, which
// define them; every other language has a file of its own (records-zh-Hans.ts).
import { COLLECTIONS, FRESHNESS, VERIFICATION, type Collection, type Freshness, type Verification } from '@/lib/records'
import { BASIS, FIELD_BY_KEY, type Basis } from '@/lib/schema'
import type { Locale } from './config'
import { BASIS_ZH_HANT, COLLECTIONS_ZH_HANT, FIELD_LABEL_ZH_HANT, FRESHNESS_ZH_HANT, VERIFICATION_ZH_HANT, fieldSourceZhHant } from './records-zh-Hant'
import { RECORDS_JA } from './records-ja'
import { RECORDS_ES } from './records-es'
import { RECORDS_FR } from './records-fr'
import { RECORDS_KO } from './records-ko'
import { BASIS_ZH, COLLECTIONS_ZH, FIELD_LABEL_ZH, FRESHNESS_ZH, VERIFICATION_ZH, fieldSourceZh } from './records-zh-Hans'

export interface RecordTerms {
  collections: Record<Collection, { label: string; description: string }>
  verification: Record<Verification, { label: string; rule: string }>
  freshness: Record<Freshness, { label: string; rule: string }>
  basis: Record<Basis, { label: string; description: string }>
  /** Field labels by schema key; a field without one keeps its English label. */
  fields: Record<string, string>
  /** A field's source as the schema states it. */
  source: (source: string) => string
}

export const RECORD_TERMS: Record<Locale, RecordTerms> = {
  en: { collections: COLLECTIONS, verification: VERIFICATION, freshness: FRESHNESS, basis: BASIS, fields: {}, source: s => s },
  'zh-Hans': { collections: COLLECTIONS_ZH, verification: VERIFICATION_ZH, freshness: FRESHNESS_ZH, basis: BASIS_ZH, fields: FIELD_LABEL_ZH, source: fieldSourceZh },
  'zh-Hant': { collections: COLLECTIONS_ZH_HANT, verification: VERIFICATION_ZH_HANT, freshness: FRESHNESS_ZH_HANT, basis: BASIS_ZH_HANT, fields: FIELD_LABEL_ZH_HANT, source: fieldSourceZhHant },
  ko: RECORDS_KO,
  fr: RECORDS_FR,
  es: RECORDS_ES,
  ja: RECORDS_JA,
}

export const fieldLabel = (locale: Locale, key: string): string => RECORD_TERMS[locale].fields[key] ?? FIELD_BY_KEY[key]?.label ?? key
