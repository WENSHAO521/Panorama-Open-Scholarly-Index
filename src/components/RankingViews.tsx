// The Citation Ranking pages, for any edition: the current one at /rankings/
// and every year's at /rankings/edition/<year>/ (see src/lib/ranking-editions.ts).
// Server components.

import Link from 'next/link'
import { RANKING_AVAILABLE, RANKING_DOWNLOADS } from '@/lib/rankings'
import { editionCategories, editionCategoryRanking, editionCategoryUnranked, getEditionList, type Edition } from '@/lib/ranking-editions'
import { fmtSnapshot } from '@/lib/evaluation/display'
import { PageHeader, SectionTitle, fmt } from '@/components/db'
import { RankingsPending } from '@/components/Evaluation'
import { DOMAIN_COLOR } from './SubjectGrid'
import { RankingTable } from '@/components/RankingTable'
import type { Locale } from '@/i18n/config'
import { localizedHref } from '@/i18n/alternates'
import { fill, formatMonth, subjectName } from '@/i18n/format'
import { text as en } from '@/i18n/pages/en/RankingViews'
import { text as zhHans } from '@/i18n/pages/zh-Hans/RankingViews'
import { text as zhHant } from '@/i18n/pages/zh-Hant/RankingViews'
import { text as ko } from '@/i18n/pages/ko/RankingViews'
import { text as fr } from '@/i18n/pages/fr/RankingViews'
import { text as es } from '@/i18n/pages/es/RankingViews'
import { text as ja } from '@/i18n/pages/ja/RankingViews'
import { text as categoryEn } from '@/i18n/pages/en/CategoryRanking'
import { text as categoryZhHans } from '@/i18n/pages/zh-Hans/CategoryRanking'
import { text as categoryZhHant } from '@/i18n/pages/zh-Hant/CategoryRanking'
import { text as categoryKo } from '@/i18n/pages/ko/CategoryRanking'
import { text as categoryFr } from '@/i18n/pages/fr/CategoryRanking'
import { text as categoryEs } from '@/i18n/pages/es/CategoryRanking'
import { text as categoryJa } from '@/i18n/pages/ja/CategoryRanking'

// The overview's words.
const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

const snapshotOf = (locale: Locale, d: string | null | undefined) => (locale !== 'en' && d && /^\d{4}-\d{2}-\d{2}$/.test(d) ? formatMonth(locale, d) : fmtSnapshot(d))

/** Where an edition's pages live: the current edition at /rankings/ (and at
 *  its year's permanent address when `byYear`), others by year. */
export const editionBase = (e: { year: number; current: boolean }, byYear = false) => (e.current && !byYear ? '/rankings' : `/rankings/edition/${e.year}`)

/** One link per edition, newest first; `code` keeps the reader on the same category. */
export function EditionNav({ year, code, locale = 'en' }: { year: number; code?: string; locale?: Locale }) {
  const list = getEditionList()
  const w = WORDS[locale]
  return (
    <nav aria-label={w.editions} className="mb-10 flex flex-wrap items-center gap-4 text-[15px]">
      <span style={{ color: 'var(--muted)' }}>{w.edition}</span>
      <span className="tabs">
        {list.map(e => (
          <Link key={e.year} href={localizedHref(locale, `${editionBase(e)}/${code ? `${code}/` : ''}`)} aria-current={e.year === year ? 'page' : undefined}>
            {e.year}{e.current ? w.current : ''}
          </Link>
        ))}
      </span>
    </nav>
  )
}

function EditionNote({ e, locale = 'en' }: { e: Edition; locale?: Locale }) {
  if (e.current) return null
  const archive = e.info.edition
  const w = WORDS[locale]
  return (
    <p className="callout mb-10">
      {fill(w.archived, { year: e.year, snapshot: e.snapshot ? fill(w.snapshot, { date: snapshotOf(locale, e.snapshot) }) : '', archive: archive ? fill(w.archive, { archive }) : '', version: e.version, pnciVersion: e.pnciVersion })}
    </p>
  )
}

export function RankingsOverview({ e, byYear = false, locale = 'en' }: { e: Edition; byYear?: boolean; locale?: Locale }) {
  const w = WORDS[locale]
  const href = (p: string) => localizedHref(locale, p)
  const base = editionBase(e, byYear)
  const cats = editionCategories(e).map(c => ({ ...c, name: subjectName(locale, c.code, c.name), domainName: subjectName(locale, c.domain, c.domainName) }))
  const rankedCats = cats.filter(c => c.ranked > 0)
  const domains = [...new Map(cats.map(c => [c.domain, c.domainName])).entries()]
  const top = e.ranked.slice(0, 300)
  const t = e.thresholds
  const available = e.current ? RANKING_AVAILABLE : e.ranked.length > 0
  const title = e.current && !byYear ? w.title : fill(w.titleYear, { year: e.year })
  const stats = w.stats.map(([k, v, note]) => [k, fill(v, { items: t.officialItems }), fill(note, {
    pnci: e.pnciVersion, zone: t.categoryOfficialZone, items: t.officialItems, years: t.officialPublicationYears,
    coverage: t.minCoverage * 100, prov: t.provisionalItems, max: t.officialItems - 1, catq: t.categoryQuartile,
  })])

  return (
    <div className="wrap">
      <PageHeader
        tone="gold" art="ranks"
        locale={locale}
        title={title}
        crumbs={e.current && !byYear ? [{ label: 'POSI', href: href('/') }, { label: w.rankings }] : [{ label: 'POSI', href: href('/') }, { label: w.rankings, href: href('/rankings/') }, { label: String(e.year) }]}
        actions={available ? <a href={`${RANKING_DOWNLOADS}/citation-${e.year}.csv`} className="btn btn-primary">{fill(w.download, { year: e.year })}</a> : undefined}
      >
        <p className="max-w-[70ch]">
          {w.leadA}<strong>PNCI</strong>{w.leadB}
          {available ? fill(w.leadAvailable, { n: fmt(e.ranked.length, locale), cats: rankedCats.length, date: snapshotOf(locale, e.snapshot) }) : null}
          {w.methodologyPre}<Link href={href('/methodology/#ranking')} className="tlink">{w.methodology}</Link>{w.end}
        </p>
      </PageHeader>

      <EditionNav year={e.year} locale={locale} />
      <EditionNote e={e} locale={locale} />
      {!available && <div className="mb-16"><RankingsPending locale={locale} /></div>}

      <dl className="figures figures--text mb-20">
        {stats.map(([k, v, note]) => <div key={k}><dt>{k}</dt><dd>{v}</dd><dd className="note">{note}</dd></div>)}
      </dl>

      <section aria-labelledby="cats" className="mb-20">
        <SectionTitle id="cats" aside={`${e.version}, PSC v1.0`}>{w.cats}</SectionTitle>
        {!available && <p className="-mt-1 mb-4 text-[15px]" style={{ color: 'var(--muted)' }}>{w.catsPending}</p>}
        <div className="domains">
          {domains.map(([d, name]) => {
            const list = cats.filter(c => c.domain === d)
            const size = (c: typeof list[number]) => (available ? c.ranked : c.core)
            const max = Math.max(1, ...cats.map(size))
            return (
              <div key={d} className="domain" style={{ ['--c' as string]: DOMAIN_COLOR[d] }}>
                <h3><i aria-hidden />{name}</h3>
                <ul>
                  {list.map(c => (
                    <li key={c.code}>
                      <Link href={href(`${base}/${c.code}/`)} data-none={(available && !c.ranked) || undefined}>
                        <span>{c.name}</span>
                        {available && !!c.ranked && <b>{fmt(c.ranked, locale)}</b>}
                        <small>{[c.code, available && !c.ranked ? w.notRanked : null, c.core > 0 ? fill(w.core, { n: c.core }) : null].filter(Boolean).join(' · ')}</small>
                        {available && !!c.ranked && <u aria-hidden style={{ ['--v' as string]: `${(size(c) / max) * 100}%` }} />}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </section>

      {available && (
        <section aria-labelledby="highest">
          <SectionTitle id="highest" aside={<Link href={href(`${base}/all/`)} className="tlink">{w.all}</Link>}>{fill(w.highest, { n: top.length })}</SectionTitle>
          <p className="mb-4 text-[15px] max-w-[70ch]" style={{ color: 'var(--muted)' }}>{w.highestNote}</p>
          <RankingTable rows={top} categories={rankedCats.map(c => ({ code: c.code, name: c.name }))} fileName={`posi-citation-ranking-highest-pnci-top${top.length}-${e.year}.csv`} />
        </section>
      )}
    </div>
  )
}

// A category page's words, for any edition.
const CAT_WORDS: Record<Locale, typeof categoryEn> = { en: categoryEn, 'zh-Hans': categoryZhHans, 'zh-Hant': categoryZhHant, ko: categoryKo, fr: categoryFr, es: categoryEs, ja: categoryJa }

export function CategoryRankingView({ e, code, byYear = false, locale = 'en' }: { e: Edition; code: string; byYear?: boolean; locale?: Locale }) {
  const w = CAT_WORDS[locale]
  const href = (p: string) => localizedHref(locale, p)
  const base = editionBase(e, byYear)
  const all = code === 'all'
  const cats = editionCategories(e).map(x => ({ ...x, name: subjectName(locale, x.code, x.name), domainName: subjectName(locale, x.domain, x.domainName) }))
  const c = all ? null : cats.find(x => x.code === code)!
  const allRows = all ? e.ranked : editionCategoryRanking(e, code)
  const unranked = all ? [] : editionCategoryUnranked(e, code)
  const available = e.current ? RANKING_AVAILABLE : e.ranked.length > 0
  const t = e.thresholds
  // Very large lists render their top part; the full list is in the CSV.
  const CAP = 1000
  const rows = allRows.slice(0, CAP)
  const n = allRows[0]?.n ?? 0
  const yearLabel = e.current && !byYear ? '' : ` ${e.year}`
  const csv = (f: string, label: string) => <a href={`${RANKING_DOWNLOADS}/${f}`} className="tlink">{label}</a>

  return (
    <div className="wrap">
      <PageHeader
        tone="gold" art="ranks"
        locale={locale}
        title={(all ? w.allTitle : c!.name) + yearLabel}
        crumbs={[
          { label: 'POSI', href: href('/') }, { label: w.rankings, href: href('/rankings/') },
          ...(e.current && !byYear ? [] : [{ label: String(e.year), href: href(`${base}/`) }]),
          { label: all ? w.allCrumb : c!.code },
        ]}
        actions={available ? <a href={`${RANKING_DOWNLOADS}/citation-${e.year}.csv`} className="btn">{w.csv}</a> : undefined}
      >
        <p className="max-w-[70ch]">
          {all
            ? w.allLead(fmt(allRows.length, locale))
            : allRows.length
              ? w.lead(fmt(allRows.length, locale), c!.code, c!.name, c!.domainName, c!.core)
              : w.none(c!.code, c!.name, c!.domainName, e.current ? w.yet : w.inYear(e.year), available ? w.tooFew(t.categoryQuartile) : '')}
          {e.snapshot && <>{w.snapshot(snapshotOf(locale, e.snapshot))}</>}{' '}
          <Link href={href('/methodology/#ranking')} className="tlink">{w.how}</Link>{w.end}
        </p>
      </PageHeader>
      <EditionNav year={e.year} code={code} locale={locale} />
      <EditionNote e={e} locale={locale} />
      {!available && <div className="mb-16"><RankingsPending locale={locale} /></div>}
      {allRows.length > CAP && (
        <p className="mb-4 text-[15px]" style={{ color: 'var(--muted)' }}>
          {w.capped(fmt(CAP, locale), fmt(allRows.length, locale), csv(`citation-${e.year}.csv`, w.rankedCsv), csv(`citation-${e.year}-all.csv`, w.completeCsv), csv(`citation-${e.year}.json`, w.editionIndex))}
        </p>
      )}
      {!all && n > 0 && n < t.categoryOfficialZone && (
        <p className="mb-4 text-[15px]" style={{ color: 'var(--muted)' }}>
          {n >= t.categoryProvisionalZone ? w.provisionalZones(n, t.categoryOfficialZone) : w.noZones(n, t.categoryProvisionalZone)}
        </p>
      )}
      {allRows.length > 0 && (
        <RankingTable rows={rows} fileName={`posi-citation-ranking-${code}-${e.year}.csv`}
          categories={all ? cats.filter(x => x.ranked > 0).map(x => ({ code: x.code, name: x.name })) : undefined} />
      )}
      <p className="mt-6 text-[14px]" style={{ color: 'var(--muted)' }}>
        {w.footer(e.version, t.provisionalItems, t.officialItems - 1)}
        {unranked.length > 0 && w.unranked(fmt(unranked.length, locale), e.current)}
      </p>
    </div>
  )
}
