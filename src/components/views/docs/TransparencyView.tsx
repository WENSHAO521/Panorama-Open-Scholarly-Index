// Data transparency (/transparency/), in every language it is published in. Every figure, date and version is read at
// build time from the data the site is built from; only the explanations are written here (src/i18n/pages).
import Link from 'next/link'
import type { Metadata } from 'next'
import { PageHeader, SectionTitle, fmt } from '@/components/db'
import { getCorpusCoverage } from '@/lib/global-journals'
import { getCoreCollection } from '@/lib/data'
import { ajrOf } from '@/lib/evaluation/journal'
import { getPQFStatus } from '@/lib/evaluation/rules'
import { getRankings, RANKING_SNAPSHOT } from '@/lib/rankings'
import { getEditionList } from '@/lib/ranking-editions'
import { DATA_CUTOFF, RELEASE_ID } from '@/lib/release'
import editions from '@/lib/data-editions.json'
import totals from '@/lib/openalex-totals.json'
import citationStats from '@/lib/citation-stats.json'
import scopus from '@/lib/scopus-sources.json'
import pubmed from '@/lib/pubmed-journals.json'
import registry from '@/lib/source-registry.json'
import type { Locale } from '@/i18n/config'
import { localizedHref, pageAlternates } from '@/i18n/alternates'
import { fill } from '@/i18n/format'
import { formatPercent } from '@/i18n/number'
import { text as en } from '@/i18n/pages/en/TransparencyView'
import { text as zhHans } from '@/i18n/pages/zh-Hans/TransparencyView'
import { text as zhHant } from '@/i18n/pages/zh-Hant/TransparencyView'
import { text as ko } from '@/i18n/pages/ko/TransparencyView'
import { text as fr } from '@/i18n/pages/fr/TransparencyView'
import { text as es } from '@/i18n/pages/es/TransparencyView'
import { text as ja } from '@/i18n/pages/ja/TransparencyView'

const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function transparencyMetadata(locale: Locale): Metadata {
  const w = WORDS[locale]
  return { title: w.title, description: w.description, alternates: pageAlternates('/transparency/', locale) }
}

const SPEC = 'https://github.com/WENSHAO521/posi-data/blob/master/'
/** The published specification of each method; PQF is specified on the site. */
const SPEC_OF: Record<string, string> = {
  evaluation: 'POSI-EVAL-1.0-SPEC.md', ajr_e: 'AJR-E-1.1-SPEC.md', ajr_m: 'AJR-M-1.0-SPEC.md', evidence: 'AJR-SPEC.md',
  pnci: 'PNCI-1.0-SPEC.md', pci: 'PJR-SPEC.md', pcs: 'PCS-1.0-SPEC.md', citation_rank: 'POSI-EVAL-1.0-SPEC.md',
  zones: 'POSI-EVAL-1.0-SPEC.md', psc_crosswalk: 'PSC-CROSSWALK.md',
}
/** Licences named the same way in every language; any other licence is reached through its terms. */
const LICENCE: Record<string, string> = { 'CC0-1.0': 'CC0', 'CC-BY-4.0': 'CC BY 4.0' }

/** A whole percentage that says 100 only when nothing is missing. */
const share = (n: number, of: number) => (n < of ? Math.min(99, (n / of) * 100) : 100)

const muted = { color: 'var(--muted)' }

export function TransparencyView({ locale }: { locale: Locale }) {
  const w = WORDS[locale]
  const L = (href: string) => localizedHref(locale, href)
  const { all, ranked, year } = getRankings()
  const core = getCoreCollection()
  const corpus = getCorpusCoverage()
  const versions: Record<string, string> = editions.versions

  const statDates = Object.values(citationStats).map(s => s.fetched_at.slice(0, 10)).sort()
  const dates: [keyof typeof w.freshnessRows, string | null][] = [
    ['snapshot', editions.snapshot], ['ranking', RANKING_SNAPSHOT], ['totals', totals.fetched_at], ['citations', statDates[0] ?? null],
    ['scopus', scopus.as_of], ['pubmed', pubmed.as_of], ['registry', registry.checked_at],
  ]
  const shares: [keyof typeof w.coverageRows, number, number][] = [
    ...(corpus ? (['crossrefDois', 'publisher', 'country', 'openAccess', 'category'] as const).map((k): [keyof typeof w.coverageRows, number, number] => [k, corpus[k], corpus.journals]) : []),
    ['ranked', ranked.length, all.length],
    ['ajr', core.filter(j => ajrOf(j).score !== null).length, core.length],
  ]
  const belowPqf = core.filter(j => j.pqf && getPQFStatus(j.pqf.total) !== 'eligible').length
  const pqfVersion = [...new Set(core.map(j => j.pqf?.version).filter(Boolean))].join(', ')
  const methods: [string, string][] = Object.entries(w.versionRows).flatMap(([k]): [string, string][] => {
    const v = k === 'pqf' ? pqfVersion : versions[k]
    return v ? [[k, v]] : []
  })

  return (
    <div>
      <PageHeader title={w.title} locale={locale} crumbs={[{ label: w.docs, href: L('/docs/') }, { label: w.title }]}>
        <p className="max-w-[68ch]">{w.lead}</p>
      </PageHeader>

      <div className="space-y-16">
        <section aria-labelledby="dates">
          <SectionTitle id="dates">{w.freshness}</SectionTitle>
          <p className="mb-6 max-w-[70ch]" style={muted}>{w.freshnessLead}<Link href={L('/status/')} className="tlink">{w.statusLink}</Link>{w.end}</p>
          <div className="ledger-scroll">
            <table className="ledger ledger--stack">
              <thead><tr>{w.freshnessTh.map(h => <th key={h}>{h}</th>)}</tr></thead>
              <tbody>
                {dates.map(([k, date]) => (
                  <tr key={k}>
                    <td className="font-medium">{fill(w.freshnessRows[k][0], { year })}</td>
                    <td data-l={w.freshnessTh[1]} className="font-mono text-[14px] whitespace-nowrap">{date}</td>
                    <td data-l={w.freshnessTh[2]} className="text-[15px]">{w.freshnessRows[k][1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="coverage">
          <SectionTitle id="coverage">{w.coverage}</SectionTitle>
          <p className="mb-6 max-w-[70ch]" style={muted}>{w.coverageLead}</p>
          <div className="ledger-scroll">
            <table className="ledger ledger--stack ledger--three">
              <thead><tr>{w.coverageTh.map((h, i) => <th key={h} className={i % 2 ? 'num' : undefined}>{h}</th>)}</tr></thead>
              <tbody>
                {shares.map(([k, n, of]) => (
                  <tr key={k}>
                    <td className="font-medium">{w.coverageRows[k][0]}</td>
                    <td data-l={w.coverageTh[1]} className="num">{fmt(n, locale)}</td>
                    <td data-l={w.coverageTh[2]} className="text-[15px]">{fmt(of, locale)} {fill(w.coverageRows[k][1], { year })}</td>
                    <td data-l={w.coverageTh[3]} className="num">{formatPercent(locale, share(n, of))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[15px] max-w-[70ch]" style={muted}>{w.coverageNote}</p>
        </section>

        <section aria-labelledby="sources">
          <SectionTitle id="sources">{w.sources}</SectionTitle>
          <p className="mb-6 max-w-[70ch]" style={muted}>{fill(w.sourcesLead, { date: registry.checked_at })}</p>
          <div className="ledger-scroll">
            <table className="ledger ledger--stack">
              <thead><tr>{w.sourcesTh.map(h => <th key={h}>{h}</th>)}</tr></thead>
              <tbody>
                {registry.sources.map(s => (
                  <tr key={s.id}>
                    <td className="font-medium">{s.name}</td>
                    <td data-l={w.sourcesTh[1]} className="text-[15px]">{w.status[s.status] ?? s.status}</td>
                    <td data-l={w.sourcesTh[2]} className="text-[15px]">{s.citation_edges ? w.citation.edges : s.aggregate_citations ? w.citation.totals : w.citation.none}</td>
                    <td data-l={w.sourcesTh[3]} className="text-[15px]">{w.redistribute[s.redistribute] ?? s.redistribute}</td>
                    <td data-l={w.sourcesTh[4]} className="text-[15px]">
                      {s.terms_url
                        ? <a href={s.terms_url} className="tlink" target="_blank" rel="noopener noreferrer" aria-label={`${LICENCE[s.licence] ?? w.terms}: ${s.name}`}>{LICENCE[s.licence] ?? w.terms}</a>
                        : w.noTerms}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[15px] max-w-[70ch]" style={muted}>{w.sourcesNote}<Link href={L('/docs/data/')} className="tlink">{w.sourcesLink}</Link>{w.end}</p>
        </section>

        <section aria-labelledby="versions">
          <SectionTitle id="versions">{w.versions}</SectionTitle>
          <p className="mb-6 max-w-[70ch]" style={muted}>{w.versionsLead}<Link href={L('/methodology/')} className="tlink">{w.methodologyLink}</Link>{w.end}</p>
          <div className="ledger-scroll">
            <table className="ledger ledger--stack">
              <thead><tr>{w.versionsTh.map(h => <th key={h}>{h}</th>)}</tr></thead>
              <tbody>
                {methods.map(([k, v]) => (
                  <tr key={k}>
                    <td className="font-medium">{w.versionRows[k]}</td>
                    <td data-l={w.versionsTh[1]} className="font-mono text-[14px] whitespace-nowrap">{v}</td>
                    <td data-l={w.versionsTh[2]} className="text-[15px]">
                      {SPEC_OF[k]
                        ? <a href={SPEC + SPEC_OF[k]} className="tlink" target="_blank" rel="noopener noreferrer" aria-label={`${w.specification}: ${w.versionRows[k]}`}>{w.specification}</a>
                        : <Link href={L('/pqf/')} className="tlink" aria-label={`${w.specification}: ${w.versionRows[k]}`}>{w.specification}</Link>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[15px] max-w-[70ch]" style={muted}>{w.benchmarkNote}<Link href={L('/benchmark/')} className="tlink">{w.benchmarkLink}</Link>{w.end}</p>
        </section>

        <section aria-labelledby="releases">
          <SectionTitle id="releases">{w.releases}</SectionTitle>
          <div className="ledger-scroll">
            <table className="ledger ledger--stack">
              <thead><tr>{w.releasesTh.map(h => <th key={h}>{h}</th>)}</tr></thead>
              <tbody>
                {getEditionList().map(e => (
                  <tr key={e.year}>
                    <td className="font-medium"><Link href={L(e.current ? '/rankings/' : `/rankings/edition/${e.year}/`)} className="tlink">{e.ranking_methodology_version} · {e.year}</Link></td>
                    <td data-l={w.releasesTh[1]} className="font-mono text-[14px] whitespace-nowrap">{e.ranking_snapshot_date}</td>
                    <td data-l={w.releasesTh[2]} className="text-[15px]">{fill(w.releaseRanking, { ranked: fmt(e.ranked, locale), journals: fmt(e.journals, locale) })}</td>
                  </tr>
                ))}
                <tr>
                  <td className="font-medium"><a href={`https://data.posi.panorama-sg.com/releases/${RELEASE_ID}/manifest.json`} className="tlink">{RELEASE_ID}</a></td>
                  <td data-l={w.releasesTh[1]} className="font-mono text-[14px] whitespace-nowrap">{DATA_CUTOFF}</td>
                  <td data-l={w.releasesTh[2]} className="text-[15px]">{w.releaseData}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[15px]" style={muted}>{w.releasesNote}<Link href={L('/datasets/#canonical')} className="tlink">{w.datasetsLink}</Link>{w.end}</p>
        </section>

        <section aria-labelledby="revisions">
          <SectionTitle id="revisions">{w.revisions}</SectionTitle>
          <p className="mb-6 max-w-[70ch]" style={muted}>{w.revisionsLead}<a href={`${SPEC}CHANGELOG.md`} className="tlink" target="_blank" rel="noopener noreferrer">{w.changelogLink}</a>{w.end}</p>
          <ol className="lines">
            {w.revisionRows.map(([date, change]) => (
              <li key={date}>
                <h3 className="font-mono text-[14px]"><time dateTime={date}>{date}</time></h3>
                <p className="mt-1">{change}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="limitations">
          <SectionTitle id="limitations">{w.limitations}</SectionTitle>
          <ul className="lines">
            {w.limitationRows.filter(([, body]) => belowPqf > 0 || !body.includes('{n}')).map(([title, body]) => (
              <li key={title}>
                <h3 className="h3">{title}</h3>
                <p className="mt-1" style={muted}>{fill(body, { n: fmt(belowPqf, locale) })}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="independence" className="doc">
          <h2 id="independence" style={{ marginTop: 0 }}>{w.independence}</h2>
          <p>{w.independenceA}<Link href={L('/coi/')}>{w.coiLink}</Link>{w.end}</p>
          <h2 id="corrections">{w.corrections}</h2>
          <p>{w.correctionsA}<Link href={L('/contact/')}>{w.contactLink}</Link>{w.end}</p>
        </section>
      </div>
    </div>
  )
}
