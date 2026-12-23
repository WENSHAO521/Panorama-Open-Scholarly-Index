// The Core Collection (/core-collection/), in every language it is published in.
import Link from 'next/link'
import type { Metadata } from 'next'
import { getCoreCollection } from '@/lib/data'
import { getJournalRanking, categoryName, RANKING_AVAILABLE } from '@/lib/rankings'
import { ajrOf } from '@/lib/evaluation/journal'
import { getPQFStatus, type PqfStatus } from '@/lib/evaluation/rules'
import { fmtScore, pqfStatusLabel } from '@/lib/evaluation/display'
import { QuartileBadge, ZoneBadge } from '@/components/Evaluation'
import { Figures, PageHeader, fmt } from '@/components/db'
import type { Locale } from '@/i18n/config'
import { localizedHref, pageAlternates } from '@/i18n/alternates'
import { fill, subjectName } from '@/i18n/format'
import { Binding } from '@/components/Binding'
import { countryNameIn } from '@/i18n/places'
import { text as en } from '@/i18n/pages/en/CoreCollectionView'
import { text as zhHans } from '@/i18n/pages/zh-Hans/CoreCollectionView'
import { text as zhHant } from '@/i18n/pages/zh-Hant/CoreCollectionView'
import { text as ko } from '@/i18n/pages/ko/CoreCollectionView'
import { text as fr } from '@/i18n/pages/fr/CoreCollectionView'
import { text as es } from '@/i18n/pages/es/CoreCollectionView'
import { text as ja } from '@/i18n/pages/ja/CoreCollectionView'

const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function coreCollectionMetadata(locale: Locale): Metadata {
  const w = WORDS[locale]
  return { title: w.title, description: w.description, alternates: pageAlternates('/core-collection/', locale) }
}

export function CoreCollectionView({ locale }: { locale: Locale }) {
  const w = WORDS[locale]
  const href = (p: string) => localizedHref(locale, p)
  const pqfLabel = (s: PqfStatus | null | undefined) => (w.pqf ? (s ? w.pqf[s] : w.notAssessed) : pqfStatusLabel(s))
  const journals = getCoreCollection().slice().sort((a, b) => a.title.localeCompare(b.title))
  const rows = journals.map(j => ({ j, r: getJournalRanking(j.posi_id) }))
  const ranked = rows.filter(x => x.r?.rank != null).length

  return (
    <div className="wrap">
      <PageHeader
        tone="blue"
        art="spread"
        locale={locale}
        title={w.title}
        crumbs={[{ label: 'POSI', href: href('/') }, { label: w.journals, href: href('/journals/') }, { label: w.title }]}
        actions={<Link href={href('/certification/')} className="btn btn-primary">{w.apply}</Link>}
      >
        <p>
          {w.leadA}<Link href={href('/journals/')} className="tlink">{w.directory}</Link>{w.leadB}
          <Link href={href('/editorial-policy/#certification')} className="tlink">{w.policy}</Link>{w.leadC}
        </p>
      </PageHeader>

      <Figures items={[
        { label: w.stats.certified, value: fmt(journals.length, locale) },
        // Before the first ranking edition the ranked count would always read 0.
        RANKING_AVAILABLE ? { label: w.stats.ranked, value: fmt(ranked, locale) } : { label: w.stats.rated, value: fmt(journals.filter(j => ajrOf(j).rating).length, locale) },
        { label: w.stats.publishers, value: fmt(new Set(journals.map(j => j.publisher)).size, locale) },
      ]} />

      <div className="ledger-scroll mt-16">
        <table className="ledger ledger--stack ledger--mid">
          <thead>
            <tr>
              <th>{w.cols.journal}</th>
              <th className="max-xl:hidden">{w.cols.issn}</th>
              <th className="max-xl:hidden">{w.cols.subject}</th>
              <th>{w.cols.pqf}</th>
              <th>{w.cols.ajr}</th>
              {RANKING_AVAILABLE && <>
                <th className="num">{w.cols.pnci}</th>
                <th>{w.cols.quartile}</th>
                <th>{w.cols.zone}</th>
              </>}
            </tr>
          </thead>
          <tbody>
            {rows.map(({ j, r }) => {
              const country = countryNameIn(locale, j.registration_country || j.country)
              const a = ajrOf(j)
              return (
                <tr key={j.id}>
                  <td className="xl:min-w-[320px]">
                    <span className="flex items-center gap-4">
                      <Binding id={j.posi_id ?? j.journal_code} title={j.title} size="sm" />
                      <span className="min-w-0">
                        <Link href={href(`/journal/${j.journal_code}/`)} className="entry__title hover:underline" style={{ fontSize: 19 }}>{j.title}</Link>
                        <span style={{ color: 'var(--muted)' }}>{j.publisher}{country && `${w.sep}${country}`}</span>
                      </span>
                    </span>
                  </td>
                  <td data-l={w.cols.issn} className="font-mono text-[14px] whitespace-nowrap sm:max-xl:hidden">{j.issn_online ?? j.issn_print ?? '-'}</td>
                  <td data-full data-l={w.cols.subject} className="text-[15px] sm:max-xl:hidden">{j.psc_category ? subjectName(locale, j.psc_category, categoryName(j.psc_category) ?? j.psc_category) : <span style={{ color: 'var(--muted)' }}>{w.unclassified}</span>}</td>
                  <td data-l={w.cols.pqf} className="text-[15px] xl:whitespace-nowrap">{pqfLabel(getPQFStatus((j.pqf ?? j.ojqf)?.total))}</td>
                  <td data-l={w.cols.ajr} className="text-[15px] xl:whitespace-nowrap">{a.rating ? fill(w.rating, { model: a.model ?? '', r: a.rating }) : <span style={{ color: 'var(--muted)' }}>{a.lifecycle === 'observation' ? w.observation : a.model === 'AJR-M' ? w.ajrMUnrated : w.notRated}</span>}</td>
                  {RANKING_AVAILABLE && <>
                    <td data-l={w.cols.pnci} className="num">{fmtScore(r?.pnci, '-')}</td>
                    <td data-l={w.cols.quartile}><QuartileBadge q={r?.q} provisional={r?.status === 'provisional'} locale={locale} /></td>
                    <td data-l={w.cols.zone}><ZoneBadge z={r?.zone} status={r?.zoneStatus} locale={locale} /></td>
                  </>}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-[14px]" style={{ color: 'var(--muted)' }}>
        {w.noteA}{RANKING_AVAILABLE ? '' : w.notePending}{w.noteB}<Link href={href('/methodology/')} className="tlink">{w.methodology}</Link>{w.noteC}
      </p>
    </div>
  )
}
