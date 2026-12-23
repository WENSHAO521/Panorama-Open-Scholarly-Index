// Data downloads (/datasets/), in every language they are published in. File paths, field names and licence names
// are not translated.
import Link from 'next/link'
import type { Metadata } from 'next'
import { getAllRecords, getStaticRecordJournals } from '@/lib/records-data'
import { toIndexRecord, type Collection } from '@/lib/records'
import { DISCOVERED_JOURNALS } from '@/lib/data'
import { getDirectory, getDirectoryCategories, getPublishers } from '@/lib/global-journals'
import { getRankings, RANKING_DOWNLOADS } from '@/lib/rankings'
import { DATA_BASE, dataUrl } from '@/lib/data-base'
import { PUBLISHER_SHARD_COUNT } from '@/lib/publishers'
import psc from '@/lib/psc-v1.0.snapshot.json'
import { PageHeader, SectionTitle, fmt } from '@/components/db'
import { SnapshotPanel } from '@/components/SnapshotPanel'
import type { Locale } from '@/i18n/config'
import { localizedHref, pageAlternates } from '@/i18n/alternates'
import { fill } from '@/i18n/format'
import { text as en } from '@/i18n/pages/en/DatasetsView'
import { text as zhHans } from '@/i18n/pages/zh-Hans/DatasetsView'
import { text as zhHant } from '@/i18n/pages/zh-Hant/DatasetsView'
import { text as ko } from '@/i18n/pages/ko/DatasetsView'
import { text as fr } from '@/i18n/pages/fr/DatasetsView'
import { text as es } from '@/i18n/pages/es/DatasetsView'
import { text as ja } from '@/i18n/pages/ja/DatasetsView'

const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function datasetsMetadata(locale: Locale): Metadata {
  const w = WORDS[locale]
  return { title: w.title, description: w.description, alternates: pageAlternates('/datasets/', locale) }
}

function kb(bytes: number) {
  return bytes > 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`
}

interface DataFile { path: string; alt?: string; rows: number | null; bytes: number | null; what: string }

/** Short name shown for a file: its path under the data or rankings folder. */
const fileName = (url: string) => url.replace(`${RANKING_DOWNLOADS}/`, 'rankings/').replace(`${DATA_BASE}/`, '')

function FileTable({ files, w, locale }: { locale: Locale; files: DataFile[]; w: typeof en }) {
  return (
    <div className="ledger-scroll">
      <table className="ledger ledger--stack ledger--three min-w-[720px]">
        <thead><tr><th>{w.th.path}</th><th>{w.th.contents}</th><th className="num">{w.th.records}</th><th className="num">{w.th.size}</th><th>{w.th.formats}</th></tr></thead>
        <tbody>
          {files.map(f => (
            <tr key={f.path}>
              <td className="font-mono text-[14px] sm:whitespace-nowrap">
                {f.path.includes('{') ? fileName(f.path) : <a className="tlink" href={f.path}>{fileName(f.path)}</a>}
              </td>
              <td data-full className="text-[15px]" style={{ color: 'var(--ink-2)' }}>{f.what}</td>
              <td data-l={w.th.records} className="num">{f.rows === null ? '' : fmt(f.rows, locale)}</td>
              <td data-l={w.th.size} className="num" style={{ color: 'var(--muted)' }}>{f.bytes ? kb(f.bytes) : ''}</td>
              <td data-l={w.th.formats} className="text-[14px] whitespace-nowrap">
                {f.path.endsWith('.csv') ? 'CSV' : 'JSON'}{f.alt && <>, <a className="tlink" href={f.alt}>CSV</a></>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const AUDIT_BASE = 'https://github.com/WENSHAO521/posi-data/tree/master/audits/'

// Audits published in posi-data, newest first; their names and summaries are the `audit` entries of the words above,
// in the same order.
const AUDITS = [
  { date: '2026-09-28', path: 'migrations/evaluation-architecture-1.0-2026' },
  { date: '2026-09-27', path: 'global-index/global-index-2026-09-26' },
  { date: '2026-08-14', path: 'pcs-etl/pcs-etl-v1-global1024-2026' },
  { date: '2026-08-14', path: 'ratings/ajr-e-1.1-rerate-core30-2026' },
  { date: '2026-08-13', path: 'migrations/publisher-expansion-canonical-records-2026' },
  { date: '2026-08-13', path: 'migrations/citation-preview-correction-2026' },
  { date: '2026-08-12', path: 'migrations/elsevier-jnlactive-expansion-2026' },
  { date: '2026-08', path: 'migrations/benchmark-identity-remap-2026' },
  { date: '2026', path: 'migrations/initial-journal-migration' },
]

export function DatasetsView({ locale }: { locale: Locale }) {
  const w = WORDS[locale]
  const f = w.files
  const idx = getAllRecords().map(toIndexRecord)
  const group = (ks: Collection[]) => idx.filter(r => ks.includes(r.k))
  const core = group(['core'])
  const bench = group(['benchmark'])
  const disc = group(['discovered', 'curated'])

  const { records: directory, source } = getDirectory()
  const categories = getDirectoryCategories().filter(c => c.count > 0)
  const publishers = getPublishers()
  const { all, ranked, year } = getRankings()

  const global: DataFile[] = [
    { path: dataUrl('journals/index.json'), rows: categories.length, bytes: null, what: f.directoryIndex },
    { path: dataUrl('journals/{category}.json'), rows: directory.length, bytes: JSON.stringify(directory).length, what: f.directory },
    { path: dataUrl('meta/publishers.json'), rows: publishers.length, bytes: JSON.stringify(publishers).length, what: f.publishers },
    { path: `${DATA_BASE}/publishers/{00-${(PUBLISHER_SHARD_COUNT - 1).toString(16)}}.json`, rows: publishers.length, bytes: null, what: fill(f.publisherShards, { n: PUBLISHER_SHARD_COUNT }) },
    { path: `${RANKING_DOWNLOADS}/citation-${year}.json`, alt: `${RANKING_DOWNLOADS}/citation-${year}.csv`, rows: all.length, bytes: null, what: fill(f.ranking, { year, ranked: fmt(ranked.length, locale) }) },
    { path: `${RANKING_DOWNLOADS}/citation-${year}-all.csv`, rows: all.length, bytes: null, what: f.rankingAll },
    { path: `${RANKING_DOWNLOADS}/citation-${year}-{category}.json`, rows: all.length, bytes: null, what: f.rankingCategory },
  ]

  const curated: DataFile[] = [
    { path: dataUrl('index/core.json'), alt: dataUrl('index/core.csv'), rows: core.length, bytes: JSON.stringify(core).length, what: f.core },
    { path: dataUrl('index/benchmark.json'), alt: dataUrl('index/benchmark.csv'), rows: bench.length, bytes: JSON.stringify(bench).length, what: f.benchmark },
    { path: dataUrl('index/discovered.json'), alt: dataUrl('index/discovered.csv'), rows: disc.length, bytes: JSON.stringify(disc).length, what: f.discovered },
    { path: dataUrl('journal/{code}.json'), rows: getStaticRecordJournals().length, bytes: null, what: f.journal },
    { path: dataUrl('records/discovered-{00-63}.json'), rows: DISCOVERED_JOURNALS.length, bytes: JSON.stringify(DISCOVERED_JOURNALS).length, what: f.discoveredShards },
    { path: dataUrl('meta/psc.json'), rows: psc.categories.length, bytes: JSON.stringify(psc).length, what: fill(f.psc, { version: psc.version }) },
    { path: dataUrl('meta/schema.json'), rows: null, bytes: null, what: f.schema },
    { path: dataUrl('meta/stats.json'), rows: null, bytes: null, what: f.stats },
  ]

  return (
    <div className="wrap">
      <PageHeader tone="sand" art="files" locale={locale} title={w.title} crumbs={[{ label: 'POSI', href: localizedHref(locale, '/') }, { label: w.title }]}>
        <p className="max-w-[65ch]">{w.lead}</p>
      </PageHeader>

      <div className="space-y-20">
        <section aria-labelledby="global-files">
          <SectionTitle id="global-files">{w.global}</SectionTitle>
          <p className="text-[15px] mb-6 max-w-[70ch]" style={{ color: 'var(--muted)' }}>
            {source === 'global'
              ? fill(w.globalLead, { journals: fmt(directory.length, locale), publishers: fmt(publishers.length, locale) })
              : w.globalMissing}
          </p>
          <FileTable locale={locale} files={global} w={w} />
        </section>

        <section aria-labelledby="site-files">
          <SectionTitle id="site-files">{w.curated}</SectionTitle>
          <p className="text-[15px] mb-6 max-w-[70ch]" style={{ color: 'var(--muted)' }}>
            {w.curatedLeadA}<Link href={localizedHref(locale, '/docs/schema/')} className="tlink">{w.schemaLink}</Link>{w.curatedLeadB}
          </p>
          <FileTable locale={locale} files={curated} w={w} />
        </section>

        <section aria-labelledby="canonical">
          <SectionTitle id="canonical">{w.canonical}</SectionTitle>
          <p className="text-[15px] mb-6 max-w-[70ch]" style={{ color: 'var(--muted)' }}>
            {w.canonicalLead}
          </p>
          <SnapshotPanel />
        </section>

        <section aria-labelledby="audits">
          <SectionTitle id="audits" aside={<a href={AUDIT_BASE} className="tlink" target="_blank" rel="noopener">{w.allAudits}</a>}>{w.audits}</SectionTitle>
          <p className="text-[15px] mb-6 max-w-[70ch]" style={{ color: 'var(--muted)' }}>
            {w.auditsLead}
          </p>
          <div className="ledger-scroll">
            <table className="ledger ledger--stack min-w-[720px]">
              <thead><tr><th>{w.auditTh.audit}</th><th>{w.auditTh.date}</th><th>{w.auditTh.summary}</th></tr></thead>
              <tbody>
                {AUDITS.map((a, i) => (
                  <tr key={a.path}>
                    <td className="align-top sm:min-w-[260px]">
                      <a href={AUDIT_BASE + a.path} className="tlink font-medium" target="_blank" rel="noopener">{w.audit[i][0]}</a>
                    </td>
                    <td className="font-mono text-[14px] whitespace-nowrap align-top" data-full style={{ color: 'var(--muted)' }}>{a.date}</td>
                    <td data-full className="text-[15px] leading-relaxed" style={{ color: 'var(--ink-2)' }}>{w.audit[i][1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="licences" className="max-w-[760px]">
          <SectionTitle id="licences">{w.licences}</SectionTitle>
          <div>
            <table className="ledger">
              <tbody>
                {w.licenceRows.map(([what, licence], i) => (
                  <tr key={what}><td>{what}</td><td className={i < 2 ? 'font-mono whitespace-nowrap' : 'whitespace-nowrap'}>{licence}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[14px]" style={{ color: 'var(--muted)' }}>{w.licenceNote}</p>
        </section>

        <section aria-labelledby="cite" className="max-w-[820px] pb-10">
          <SectionTitle id="cite">{w.citeTitle}</SectionTitle>
          <pre className="code whitespace-pre-wrap"><code>{`Panorama Open Scholarly Index (${new Date().getFullYear()}). POSI journal records. Panorama Scholarly Group. https://posi.panorama-sg.com/datasets/. Accessed [date]. Licence: CC BY 4.0.`}</code></pre>
        </section>
      </div>
    </div>
  )
}
