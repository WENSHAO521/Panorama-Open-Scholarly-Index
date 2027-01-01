'use client'

// Journal profile: one page per indexed journal, read from the static profile
// shards (no live registry calls). ?issn=<any ISSN> or ?id=<OpenAlex source id>.

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Books, Certificate, SealCheck } from '@phosphor-icons/react/dist/ssr'
import { getJournalProfile, type JournalProfile } from '@/lib/journal-profile'
import { journalWorksTotal } from '@/lib/openalex'
import { recordHref } from '@/lib/records'
import { countryNameIn } from '@/i18n/places'
import { usePosiIssnMap, matchIssn } from '@/lib/use-posi-issn'
import { EvaluationCards } from '@/components/Evaluation'
import { evaluationFromProfile } from '@/lib/evaluation/journal'
import { metricStatements } from '@/lib/evaluation/metrics'
import { IndicatorTable, indicatorTitle } from '@/components/IndicatorTable'
import { hasZone } from '@/lib/zone-certificate'
import psc from '@/lib/psc-v1.0.snapshot.json'
import { Figures, PageHeader, SectionTitle, fmt } from '@/components/db'
import { JournalHeader } from '@/components/JournalHeader'
import { YearTrend } from '@/components/YearTrend'
import { PosiGrades } from '@/components/PosiGrades'
import { IndexChecks } from '@/components/IndexChecks'
import { RankingHistory, type RankingHistoryRow } from '@/components/RankingHistory'
import type { Locale } from '@/i18n/config'
import { useLocale } from '@/i18n/LocaleProvider'
import { localizedHref } from '@/i18n/alternates'
import { fill, subjectName } from '@/i18n/format'
import { text as en } from '@/i18n/pages/en/JournalProfileView'
import { text as zhHans } from '@/i18n/pages/zh-Hans/JournalProfileView'
import { text as zhHant } from '@/i18n/pages/zh-Hant/JournalProfileView'
import { text as ko } from '@/i18n/pages/ko/JournalProfileView'
import { text as fr } from '@/i18n/pages/fr/JournalProfileView'
import { text as es } from '@/i18n/pages/es/JournalProfileView'
import { text as ja } from '@/i18n/pages/ja/JournalProfileView'
import { COMMON } from '@/i18n/common'

const PSC_NAME: Record<string, string> = Object.fromEntries(psc.categories.map(c => [c.code, c.name]))

type State = { key: string; profile: JournalProfile | null; error?: boolean }

// The page's words. Journal titles, publishers, topics (OpenAlex's English names) and identifiers are not translated.
const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function JournalProfileView() {
  const locale = useLocale()
  const w = WORDS[locale]
  const href = (p: string) => localizedHref(locale, p)
  const sp = useSearchParams()
  const key = sp.get('issn') ?? sp.get('id') ?? ''
  const [state, setState] = useState<State | null>(null)
  const issnMap = usePosiIssnMap()

  useEffect(() => {
    if (!key) return
    const ctrl = new AbortController()
    getJournalProfile(key, ctrl.signal)
      .then(profile => setState({ key, profile }))
      .catch(e => { if (e.name !== 'AbortError') setState({ key, profile: null, error: true }) })
    return () => ctrl.abort()
  }, [key])

  // Publications: OpenAlex, Crossref and DataCite (Zenodo included) merged, each record counted once, the total the
  // journal's listing shows. The directory's figure stands until it arrives, or if no registry answers.
  const [merged, setMerged] = useState<{ key: string; total: number } | null>(null)
  useEffect(() => {
    if (!key) return
    const ctrl = new AbortController()
    journalWorksTotal(key, ctrl.signal)
      .then(t => { if (t) setMerged({ key, total: t.total }) })
      .catch(() => {})
    return () => ctrl.abort()
  }, [key])

  if (!key) return <Empty title={w.noneTitle} body={w.noneBody} w={w} />
  const current = state?.key === key ? state : null
  if (!current) return <Skeleton label={w.loading} />
  if (current.error) return <Empty title={w.errorTitle} body={w.errorBody} w={w} />
  if (!current.profile) return <Empty title={w.missingTitle} body={fill(w.missingBody, { key })} w={w} />

  const j = current.profile
  const curated = matchIssn(issnMap, j.is)
  const core = curated?.k === 'core'
  const ev = evaluationFromProfile(j.ev, j.ev?.cat ? PSC_NAME[j.ev.cat] ?? null : null)
  const catName = j.sc === 'multidisciplinary' ? w.multidisciplinary : j.s ? (PSC_NAME[j.s] ? subjectName(locale, j.s, PSC_NAME[j.s]) : j.s) : null
  const catHref = j.sc === 'multidisciplinary' ? href('/journals/subject/multidisciplinary/') : j.s ? href(`/journals/subject/${j.s}/`) : null
  const country = countryNameIn(locale, j.cc)
  const years = j.y0 ? (j.y1 && j.y1 < new Date().getFullYear() - 1 ? `${j.y0}–${String(j.y1).slice(2)}` : fill(w.since, { y: j.y0 })) : null

  return (
    <article className="pb-12">
      <JournalHeader
        locale={locale} title={j.t} id={j.k} issn={j.is[0]}
        publisher={[j.pub ?? curated?.p, country].filter(Boolean).join(' · ') || w.publisherMissing}
        note={j.ab || j.alt?.length ? <>{w.alsoKnown}{[j.ab, ...(j.alt ?? [])].filter((x, i, a) => x && a.indexOf(x) === i).join('; ')}</> : undefined}
        ids={j.is.map(i => `ISSN ${i}`)}
        crumbs={[{ label: 'POSI', href: href('/') }, { label: w.journals, href: href('/journals/') }, ...(catName && catHref ? [{ label: catName, href: catHref }] : [])]}
        grades={
          <div className="flex flex-wrap items-center gap-2">
            <PosiGrades size="md" showEmpty tier={core ? 'core' : 'indexed'} locale={locale}
              ajr={ev.ajr.rating} quartile={ev.ranking.quartile} quartileProvisional={ev.ranking.status === 'provisional'}
              zone={ev.ranking.zone} zoneStatus={ev.ranking.zoneStatus} />
          </div>
        }
        actions={<>
          <Link href={href(`/publications/?issn=${encodeURIComponent(j.k)}&sort=newest`)} className="btn btn-primary" prefetch={false}><Books className="h-4 w-4" /> {w.browse}</Link>
          {j.hp && <a href={j.hp} className="btn" target="_blank" rel="noopener noreferrer">{w.website}</a>}
          {curated && <Link href={href(recordHref(curated))} className="btn" prefetch={false}>{w.record}</Link>}
          <Link href={href(`/journals/compare/?issn=${encodeURIComponent(j.k)}`)} className="btn" prefetch={false}>{w.compare}</Link>
        </>}
      />

      <Figures items={([
        [w.stats.publications, merged?.key === key ? merged.total : j.w ?? j.cr],
        [w.stats.citations, j.c],
        ['h-index', j.h],
        ['i10-index', j.i10],
        [j.apcx ? w.stats.apc : w.stats.apcUsd, j.apcx ?? (j.apc === 0 ? w.stats.none : j.apc)],
        [w.stats.years, years],
      ] as const).filter(([, v]) => v != null).map(([label, v]) => ({ label, value: typeof v === 'number' ? fmt(v, locale) : v }))} />

      <div className="split mt-16">
        <div className="min-w-0 space-y-16">
          {!!j.cy?.length && <YearTrend rows={j.cy} />}

          <EvaluationSection j={j} core={core} w={w} locale={locale} />

          <section aria-labelledby="subject">
            <SectionTitle id="subject">{w.subject}</SectionTitle>
            <div>
              <p className="h3">
                {catName && catHref
                  ? <Link href={catHref} className="tlink">{j.s && j.sc !== 'multidisciplinary' ? `${j.s} ` : ''}{catName}</Link>
                  : <span style={{ color: 'var(--muted)' }}>{w.notClassified}</span>}
              </p>
              <p className="mt-3 text-[15px]" style={{ color: 'var(--muted)' }}>
                {w.confidence[j.sc ?? 'unclassified'] ?? j.sc}{w.classA}{COMMON[locale].space}<Link href={href('/subjects/')} className="tlink">{w.psc}</Link>{COMMON[locale].space}{w.classB}
              </p>
              {!!j.tp?.length && (
                <h3 className="mt-10 mb-2 text-[15px]" style={{ color: 'var(--muted)' }}>{w.topics}</h3>
              )}
              {!!j.tp?.length && (
                <ul className="topics">
                  {j.tp.map(([topic, subfield, field, n]) => {
                    const max = j.tp![0][3] || 1
                    return (
                      <li key={topic}>
                        <span>{topic}<small>{[field, subfield].filter(Boolean).join(' › ')}</small></span>
                        <b>{fmt(n, locale)}</b>
                        <i aria-hidden style={{ ['--v' as string]: `${Math.max(2, (n / max) * 100)}%` }} />
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>
          </section>
        </div>

        <aside className="side">
          <section aria-labelledby="coverage">
            <h2 id="coverage">{w.coverage}</h2>
            <p className="mt-3 leading-relaxed" style={{ color: 'var(--ink-2)' }}>{core ? w.coverageCore : w.coverageIndexed}</p>
            {j.oa && <p className="mt-3 flex gap-2"><span className="tag">{w.openAccess}</span>{j.dj && <span className="tag">DOAJ</span>}</p>}
            <p className="mt-2" style={{ color: 'var(--muted)' }}>
              {w.sources}{(j.src ?? []).map(s => (s === 'openalex' ? 'OpenAlex' : s === 'crossref' ? 'Crossref' : s)).join(', ') || 'POSI'}
            </p>
            <div className="side__links mt-4">
              {!core && <Link href={href('/certification/')} className="btn"><SealCheck className="h-4 w-4" /> {w.apply}</Link>}
              <Link href={href('/certificate/')} className="btn"><Certificate className="h-4 w-4" /> {w.certificate}</Link>
              <IndexChecks issns={[j.k, ...j.is.filter(i => i !== j.k)]} />
            </div>
          </section>

          <section aria-labelledby="ids">
            <h2 id="ids">{w.identifiers}</h2>
            <dl className="pairs">
              <Row k="ISSN-L" v={j.k} mono />
              <Row k="ISSN" v={j.is.map((i, n) => <span key={i}>{n > 0 && ', '}<span className="whitespace-nowrap">{i}</span></span>)} mono />
              <Row k="POSI ID" v={j.pid} mono />
              {j.oid && <Row k="OpenAlex" v={<a href={`https://openalex.org/${j.oid}`} className="tlink" target="_blank" rel="noopener noreferrer">{j.oid}</a>} mono />}
              {j.cr != null && <Row k={w.crossrefDois} v={fmt(j.cr, locale)} mono />}
              {country && <Row k={w.country} v={country} />}
              {!!j.soc?.length && <Row k={w.society} v={j.soc.join('; ')} />}
            </dl>
          </section>
        </aside>
      </div>
    </article>
  )
}

function Row({ k, v, mono }: { k: string; v: React.ReactNode; mono?: boolean }) {
  return <div><dt>{k}</dt><dd className={mono ? 'font-mono' : undefined}>{v}</dd></div>
}

function EvaluationSection({ j, core, w, locale }: { j: JournalProfile; core: boolean; w: typeof en; locale: Locale }) {
  const href = (p: string) => localizedHref(locale, p)
  const ev = evaluationFromProfile(j.ev, j.ev?.cat ? PSC_NAME[j.ev.cat] ?? null : null)
  const history = historyRows(j)
  const m = j.ev?.pcim
  const statements = metricStatements({
    ev, core, pcsEdition: j.pcsEdition,
    pci: m && j.ev?.y != null ? { metric_year: j.ev.y, pci: j.ev.pci ?? null, pci_window_start_year: m[0], pci_window_end_year: m[1], pci_citable_items: m[2], pci_source_retrieved_at: m[3], pci_methodology_version: m[4] } : null,
  })
  return (
    <section aria-labelledby="evaluation">
      <SectionTitle id="evaluation" aside={<Link href={href('/methodology/')} className="tlink">{w.how}</Link>}>{w.evaluation}</SectionTitle>
      <EvaluationCards ev={ev} core={core ? 'core' : 'indexed'} showScores locale={locale} />
      {statements.length > 0 && (
        <div className="mt-10">
          <h3 id="indicator-details" className="h3 mb-3">{indicatorTitle(locale)}</h3>
          <IndicatorTable rows={statements} locale={locale} />
        </div>
      )}
      {history.length > 0 && (
        <div className="mt-8">
          <h3 id="history" className="h3 mb-3">{w.history}</h3>
          <RankingHistory rows={history} locale={locale} />
        </div>
      )}
      {hasZone(j) && (
        <Link href={href(`/certificate/zone/?issn=${encodeURIComponent(j.k)}`)} className="btn mt-6" prefetch={false}>
          <Certificate className="h-4 w-4" /> {w.zoneCertificate}
        </Link>
      )}
      <p className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
        <Link href={href('/editorial-policy/#appeals')} className="tlink">{w.appeal}</Link>
      </p>
    </section>
  )
}

function historyRows(j: JournalProfile): RankingHistoryRow[] {
  const rows: RankingHistoryRow[] = []
  const ev = j.ev
  if (ev?.r != null && ev.y != null && ev.st) {
    rows.push({ year: ev.y, current: true, cat: ev.cat ?? null, catName: ev.cat ? PSC_NAME[ev.cat] ?? null : null, rank: ev.r, total: ev.rt ?? null, q: ev.q ?? null, zone: ev.z ?? null, zoneStatus: ev.zs ?? null, status: ev.st })
  }
  for (const [year, cat, rank, total, q, zone, zoneStatus, status] of j.hist ?? []) {
    if (year === ev?.y) continue
    rows.push({ year, current: false, cat, catName: cat ? PSC_NAME[cat] ?? null : null, rank, total, q, zone, zoneStatus, status })
  }
  return rows
}

function Skeleton({ label }: { label: string }) {
  return (
    <div aria-busy="true" aria-label={label}>
      <div className="band volume animate-pulse" data-tone="blue"><span className="binding binding--lg" style={{ ['--cloth' as string]: 'var(--shelf-2)' }} /></div>
    </div>
  )
}

function Empty({ title, body, w }: { title: string; body: string; w: typeof en }) {
  const locale = useLocale()
  return (
    <PageHeader tone="blue" art="gap" locale={locale} title={title}
      actions={<Link href={localizedHref(locale, '/journals/')} className="btn btn-primary">{w.search}</Link>}>
      <p>{body}</p>
    </PageHeader>
  )
}
