// Static journal record pages (/journal/<code>/), in every language they are published in: English for every
// Core, curated and Benchmark record, Simplified Chinese for the Core Collection (see TRANSLATED_PATHS).
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { collectionOf } from '@/lib/records'
import { getStaticRecordJournals } from '@/lib/records-data'
import { getPcsEntry } from '@/lib/pcs'
import { getPciEntry } from '@/lib/pci'
import { getCitationStats } from '@/lib/citation-stats'
import psc from '@/lib/psc-v1.0.snapshot.json'
import { RecordView } from '@/components/RecordView'
import { getCitationRecord, getPcsEdition, getPcsValue, categoryName } from '@/lib/rankings'
import { getRankingHistory } from '@/lib/ranking-editions'
import { buildJournalEvaluation } from '@/lib/evaluation/journal'
import Link from 'next/link'
import { Certificate, ChartLine, FilePdf } from '@phosphor-icons/react/dist/ssr'
import { dataUrl } from '@/lib/data-base'
import type { Locale } from '@/i18n/config'
import { localizedHref, pageAlternates } from '@/i18n/alternates'
import { subjectName } from '@/i18n/format'
import { jsonLdText, periodicalJsonLd } from '@/lib/structured-data'
import { COMMON } from '@/i18n/common'
import { text as en } from '@/i18n/pages/en/JournalRecordView'
import { text as zhHans } from '@/i18n/pages/zh-Hans/JournalRecordView'
import { text as zhHant } from '@/i18n/pages/zh-Hant/JournalRecordView'
import { text as ko } from '@/i18n/pages/ko/JournalRecordView'
import { text as fr } from '@/i18n/pages/fr/JournalRecordView'
import { text as es } from '@/i18n/pages/es/JournalRecordView'
import { text as ja } from '@/i18n/pages/ja/JournalRecordView'

// Core, other curated and Global Benchmark records get a static page. Discovered
// records (~24k) are served by the in-browser viewer at /record/ to stay
// inside Cloudflare Pages' 20,000-file limit.
export function journalRecordParams(locale: Locale) {
  const journals = locale === 'en' ? getStaticRecordJournals() : getStaticRecordJournals().filter(j => collectionOf(j) === 'core')
  return journals.map(j => ({ code: j.journal_code }))
}

function find(code: string) {
  return getStaticRecordJournals().find(j => j.journal_code === code)
}

export function journalRecordMetadata(code: string, locale: Locale): Metadata {
  const j = find(code)
  if (!j) return { title: WORDS[locale].notFound }
  const issn = j.issn_online ? COMMON[locale].paren(`eISSN ${j.issn_online}`) : ''
  return {
    title: j.title,
    description: WORDS[locale].description(`${j.title}${issn}`),
    alternates: pageAlternates(`/journal/${j.journal_code}/`, locale),
  }
}

const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

const PSC_NAME: Record<string, string> = Object.fromEntries(psc.categories.map(c => [c.code, c.name]))

export function JournalRecordView({ code, locale }: { code: string; locale: Locale }) {
  const w = WORDS[locale]
  const href = (p: string) => localizedHref(locale, p)
  const j = find(code)
  if (!j) notFound()
  const record = getCitationRecord(j.posi_id)
  const pcs = getPcsEntry(j.posi_id)
  const pci = getPciEntry(j.posi_id)
  const evaluation = buildJournalEvaluation({
    journal: j, ranking: record, pci: pci?.pci ?? null, pcs: pcs?.pcs ?? getPcsValue(j.posi_id),
    categoryName: categoryName(record?.ranking_category_id ?? null),
  })

  const issn = j.issn_online ?? j.issn_print

  return (
    <div className="wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(periodicalJsonLd(j, `/journal/${j.journal_code}/`)) }} />
      <RecordView
        locale={locale}
        journal={j}
        jsonHref={dataUrl(`journal/${j.journal_code}.json`)}
        metrics={{
          pcs,
          pci,
          citationStats: getCitationStats(j.journal_code),
          pscName: j.psc_category && PSC_NAME[j.psc_category] ? subjectName(locale, j.psc_category, PSC_NAME[j.psc_category]) : null,
          evaluation,
          pcsEdition: getPcsEdition(),
          rankingHistory: getRankingHistory(j.posi_id),
        }}
        links={issn && (
          <>
            <Link href={href(`/journal/?issn=${issn}`)} className="btn w-full justify-start"><ChartLine className="h-4 w-4" /> {w.profile}</Link>
            {evaluation.ranking.zone != null && (
              <Link href={href(`/certificate/zone/?issn=${issn}`)} className="btn w-full justify-start" prefetch={false}><Certificate className="h-4 w-4" /> {w.zone}</Link>
            )}
            {collectionOf(j) === 'core' && (
              <a href={`/api/certificate/${j.journal_code}/pdf`} className="btn w-full justify-start" target="_blank" rel="noopener"><FilePdf className="h-4 w-4" /> {w.certification}</a>
            )}
          </>
        )}
      />
    </div>
  )
}
