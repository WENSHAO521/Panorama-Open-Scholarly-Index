// The comparison population (/benchmark/), in every language. Every figure is read at build time from the synced
// snapshot (src/lib/benchmark.ts); only the explanations are written here (src/i18n/pages). The page must say that an
// experimental snapshot ranks nothing, and keep benchmark journals apart from journals POSI indexes or certifies.
import Link from 'next/link'
import type { Metadata } from 'next'
import { Figures, Note, OnThisPage, PageHeader, SectionTitle, fmt } from '@/components/db'
import { BENCHMARK as B, DIMENSIONS, groupsOf, type Dimension } from '@/lib/benchmark'
import type { Locale } from '@/i18n/config'
import { HTML_LANG } from '@/i18n/config'
import { localizedHref, pageAlternates } from '@/i18n/alternates'
import { fill, formatDate, subjectName } from '@/i18n/format'
import { formatPercent } from '@/i18n/number'
import { countryNameIn } from '@/i18n/places'
import { text as en } from '@/i18n/pages/en/BenchmarkView'
import { text as zhHans } from '@/i18n/pages/zh-Hans/BenchmarkView'
import { text as zhHant } from '@/i18n/pages/zh-Hant/BenchmarkView'
import { text as ko } from '@/i18n/pages/ko/BenchmarkView'
import { text as fr } from '@/i18n/pages/fr/BenchmarkView'
import { text as es } from '@/i18n/pages/es/BenchmarkView'
import { text as ja } from '@/i18n/pages/ja/BenchmarkView'

const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }
const DATA = 'https://data.posi.panorama-sg.com/benchmarks/'
const SPEC = 'https://github.com/WENSHAO521/posi-data/blob/master/GLOBAL-BENCHMARK-1.0-SPEC.md'
const muted = { color: 'var(--muted)' }

export function benchmarkMetadata(locale: Locale): Metadata {
  const w = WORDS[locale]
  return { title: w.title, description: w.description, alternates: pageAlternates('/benchmark/', locale) }
}

/** A share that says 0% or 100% only when that is exact. */
const share = (locale: Locale, n: number, of: number) => {
  const p = (n / of) * 100
  return p > 0 && p < 1 ? `<\u202f${formatPercent(locale, 1)}` : formatPercent(locale, n < of ? Math.min(99, p) : 100)
}

function groupLabel(w: typeof en, locale: Locale, d: Dimension, id: string): string {
  const own = w.groups[id]
  if (own) return own
  if (d === 'country') return countryNameIn(locale, id) ?? id
  if (d === 'language') {
    const name = new Intl.DisplayNames([HTML_LANG[locale]], { type: 'language' }).of(id) ?? id
    return name.charAt(0).toLocaleUpperCase(HTML_LANG[locale]) + name.slice(1)
  }
  return id
}

export function BenchmarkView({ locale }: { locale: Locale }) {
  const w = WORDS[locale]
  const L = (href: string) => localizedHref(locale, href)
  const n = (x: number) => fmt(x, locale)
  const p = B.populations
  const window = `${B.window.items[0]}–${B.window.items[1]}`
  const experimental = B.status === 'experimental'
  const populations = ([
    ['registry', p.registry], ['active', p.active], ['evaluation_eligible', p.evaluation_eligible], ['benchmark', p.benchmark],
    ['ranking_eligible', p.ranking_eligible], ['core_collection', p.core_collection],
  ] as const)
  const vars = { window, provisional: n(p.benchmark_provisional), size: B.category_size.rank, core: n(p.core_collection_in_benchmark) }
  const categories = [...B.categories].sort((a, b) => a.category.localeCompare(b.category, 'en', { numeric: true }))
  const years = new Set(B.snapshots.map(s => s.metric_year)).size

  return (
    <div>
      <PageHeader title={w.title} locale={locale} crumbs={[{ label: w.docs, href: L('/docs/') }, { label: w.title }]}>
        <p className="max-w-[68ch]">{w.lead}</p>
      </PageHeader>

      <div className="space-y-16">
        <div className="space-y-10">
          {experimental && <Note tone="warn"><strong>{w.experimentalTitle}</strong> {fill(w.experimental, { id: B.id })}</Note>}
          <Figures items={[
            { label: w.populationRows.registry[0], value: n(p.registry) },
            { label: w.populationRows.active[0], value: n(p.active) },
            { label: w.populationRows.benchmark[0], value: n(p.benchmark) },
          ]} />
          <OnThisPage locale={locale} items={[['populations', w.populations], ['subjects', w.subjects], ['composition', w.composition], ['rules', w.rules], ['revisions', w.revisions], ['limits', w.limits], ['files', w.files]]} />
        </div>

        <section aria-labelledby="populations">
          <SectionTitle id="populations" aside={<span className="font-mono text-[13px]">{B.id}</span>}>{w.populations}</SectionTitle>
          <p className="mb-6 max-w-[70ch]" style={muted}>{fill(w.populationsLead, { window, cutoff: formatDate(locale, B.cutoff) })}</p>
          <div className="ledger-scroll">
            <table className="ledger ledger--stack">
              <thead><tr><th>{w.populationsTh[0]}</th><th className="num">{w.populationsTh[1]}</th><th className="num">{w.populationsTh[2]}</th><th>{w.populationsTh[3]}</th></tr></thead>
              <tbody>
                {populations.map(([k, v]) => (
                  <tr key={k}>
                    <td className="font-medium">{w.populationRows[k][0]}</td>
                    <td data-l={w.populationsTh[1]} className="num">{n(v)}</td>
                    <td data-l={w.populationsTh[2]} className="num">{share(locale, v, p.registry)}</td>
                    <td data-l={w.populationsTh[3]} data-full className="text-[15px]">{fill(w.populationRows[k][1], vars)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="doc mt-6"><p>{w.meaning}</p><p>{w.notTheSet}</p></div>
        </section>

        <section aria-labelledby="subjects">
          <SectionTitle id="subjects">{w.subjects}</SectionTitle>
          <p className="mb-6 max-w-[70ch]" style={muted}>{fill(w.subjectsLead, { ...vars, zone: B.category_size.zone })}</p>
          <div className="ledger-scroll">
            <table className="ledger ledger--stack">
              <thead><tr>{w.subjectsTh.map((h, i) => <th key={h} className={i > 0 && i < 5 ? 'num' : undefined}>{fill(h, { window })}</th>)}</tr></thead>
              <tbody>
                {categories.map(c => (
                  <tr key={c.category}>
                    <td className="text-[15px]"><span className="font-medium">{subjectName(locale, c.category, c.name)}</span><span className="block font-mono text-[13px]" style={muted}>{c.category}</span></td>
                    <td data-l={w.subjectsTh[1]} className="num">{n(c.benchmark)}</td>
                    <td data-l={w.subjectsTh[2]} className="num">{n(c.provisional)}</td>
                    <td data-l={w.subjectsTh[3]} className="num">{n(c.left_out)}</td>
                    <td data-l={fill(w.subjectsTh[4], { window })} className="num">{n(c.items)}</td>
                    <td data-l={w.subjectsTh[5]} className="text-[15px]">{w.use[c.use] ?? c.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="composition">
          <SectionTitle id="composition">{w.composition}</SectionTitle>
          <p className="mb-8 max-w-[70ch]" style={muted}>{w.compositionLead}</p>
          <div className="grid gap-x-12 gap-y-12 xl:grid-cols-2">
            {DIMENSIONS.map(d => {
              const { rows, more } = groupsOf(d)
              return (
                <div key={d} className="min-w-0">
                  <h3 id={`by-${d}`} className="h3 mb-4">{w.dimensions[d]}</h3>
                  <div className="ledger-scroll">
                    <table className="ledger ledger--stack ledger--three" aria-labelledby={`by-${d}`}>
                      <thead><tr>{w.compositionTh.map((h, i) => <th key={h} className={i ? 'num' : undefined}>{h}</th>)}</tr></thead>
                      <tbody>
                        {rows.map(g => (
                          <tr key={g.id}>
                            <td className="text-[15px]">{groupLabel(w, locale, d, g.id)}</td>
                            <td data-l={w.compositionTh[1]} className="num">{n(g.active)}</td>
                            <td data-l={w.compositionTh[2]} className="num">{n(g.benchmark)}</td>
                            <td data-l={w.compositionTh[3]} className="num">{share(locale, g.benchmark, g.active)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {more > 0 && <p className="mt-3 text-[14px]" style={muted}>{fill(w.more, { n: more })}</p>}
                </div>
              )
            })}
          </div>
        </section>

        <section aria-labelledby="rules">
          <SectionTitle id="rules">{w.rules}</SectionTitle>
          <p className="mb-6 max-w-[70ch]" style={muted}>{w.rulesLead}</p>
          <div className="ledger-scroll">
            <table className="ledger ledger--stack">
              <thead><tr>{w.rulesTh.map((h, i) => <th key={h} className={i > 1 ? 'num' : undefined}>{h}</th>)}</tr></thead>
              <tbody>
                {B.exclusions.map(x => (
                  <tr key={x.id}>
                    <td className="text-[15px]" style={muted}>{w.steps[x.step] ?? x.step}</td>
                    <td data-full className="font-medium">{w.reasons[x.id] ?? x.id}</td>
                    <td data-l={w.rulesTh[2]} className="num">{n(x.left_here)}</td>
                    <td data-l={w.rulesTh[3]} className="num">{n(x.applies_to)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="doc mt-6"><p>{w.neutral}</p><p>{fill(w.provisionalRule, { items: B.provisional_items_under })}</p></div>
        </section>

        <section aria-labelledby="revisions">
          <SectionTitle id="revisions">{w.revisions}</SectionTitle>
          <p className="mb-6 max-w-[70ch]" style={muted}>{years === 1 ? w.oneYear : ''}{w.revisionsLead}</p>
          <div className="ledger-scroll">
            <table className="ledger ledger--stack">
              <thead><tr>{w.revisionsTh.map((h, i) => <th key={h} className={i === 3 || i === 4 ? 'num' : undefined}>{h}</th>)}</tr></thead>
              <tbody>
                {B.snapshots.map(s => (
                  <tr key={s.id}>
                    <td className="font-mono text-[14px]"><a href={`${DATA}${s.id}/manifest.json`} className="tlink">{s.id}</a></td>
                    <td data-l={w.revisionsTh[1]} className="text-[15px] tnum">{s.metric_year}</td>
                    <td data-l={w.revisionsTh[2]} className="font-mono text-[14px] whitespace-nowrap">{s.created}</td>
                    <td data-l={w.revisionsTh[3]} className="num">{n(s.active)}</td>
                    <td data-l={w.revisionsTh[4]} className="num">{n(s.benchmark)}</td>
                    <td data-l={w.revisionsTh[5]} className="text-[15px]">{s.replaced_by ? fill(w.replaced, { id: s.replaced_by }) : s.status === 'experimental' ? w.currentExperimental : w.inForce}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="limits">
          <SectionTitle id="limits">{w.limits}</SectionTitle>
          <ul className="lines">
            {w.limitRows.map(([title, body]) => <li key={title}><h3 className="h3">{title}</h3><p className="mt-1" style={muted}>{body}</p></li>)}
          </ul>
        </section>

        <section aria-labelledby="files">
          <SectionTitle id="files">{w.files}</SectionTitle>
          <p className="max-w-[70ch]">{w.filesLead}</p>
          <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            <a href={`${DATA}index.json`} className="tlink">{w.fileIndex}</a>
            <a href={`${DATA}${B.id}/manifest.json`} className="tlink">{w.fileManifest}</a>
            <a href={SPEC} className="tlink" target="_blank" rel="noopener noreferrer">{w.specification}</a>
            <Link href={L('/transparency/')} className="tlink">{w.transparency}</Link>
          </p>
        </section>
      </div>
    </div>
  )
}
