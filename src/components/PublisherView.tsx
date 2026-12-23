'use client'

// One publisher: summary figures, where its journals are registered, what
// they cover, and every journal it has in POSI. Rendered by the static
// /publishers/<slug>/ pages and by the in-browser /publisher/ viewer.

import Link from 'next/link'
import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import psc from '@/lib/psc-v1.0.snapshot.json'
import { publisherHref, publisherJsonHref, type PublisherDetail, type PublisherJournal } from '@/lib/publishers'
import { fetchPublisherCandidates, type PublisherIdentifierCandidate } from '@/lib/publisher-identifiers'
import { Note, PageHeader, SectionTitle, fmt } from './db'
import { useLocale } from '@/i18n/LocaleProvider'
import { localizedHref } from '@/i18n/alternates'
import { fill, subjectName } from '@/i18n/format'
import { formatPercent } from '@/i18n/number'
import { countryNameIn } from '@/i18n/places'
import { text as en } from '@/i18n/pages/en/PublisherView'
import { text as zhHans } from '@/i18n/pages/zh-Hans/PublisherView'
import { text as zhHant } from '@/i18n/pages/zh-Hant/PublisherView'
import { text as ko } from '@/i18n/pages/ko/PublisherView'
import { text as fr } from '@/i18n/pages/fr/PublisherView'
import { text as es } from '@/i18n/pages/es/PublisherView'
import { text as ja } from '@/i18n/pages/ja/PublisherView'
import type { Locale } from '@/i18n/config'

const PAGE = 50
type Sort = 'works' | 'title'
type Scope = 'all' | 'core' | 'oa' | 'doaj'

const PSC_NAME: Record<string, string> = { multidisciplinary: 'Multidisciplinary', ...Object.fromEntries(psc.categories.map(c => [c.code, c.name])) }
const pct = (locale: Locale, a: number, b: number) => (b ? formatPercent(locale, (a / b) * 100) : '-')

const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function PublisherView({ p }: { p: PublisherDetail }) {
  const locale = useLocale()
  const t = WORDS[locale]
  const href = (h: string) => localizedHref(locale, h)
  const country = (c: string) => countryNameIn(locale, c) ?? c
  const subject = (code: string) => subjectName(locale, code, PSC_NAME[code] ?? code)
  // Static pages embed only the first journals; the full list loads from the publisher's shard.
  const [loaded, setLoaded] = useState<{ slug: string; journals: PublisherJournal[] } | null>(null)
  const partial = p.journals.length < p.n
  const journals = loaded?.slug === p.slug ? loaded.journals : p.journals
  useEffect(() => {
    if (!partial) return
    let cancelled = false
    fetch(publisherJsonHref(p.slug))
      .then(r => r.json())
      .then((rows: PublisherDetail[]) => {
        const full = rows.find(x => x.slug === p.slug)
        if (!cancelled && full) setLoaded({ slug: p.slug, journals: full.journals })
      })
      .catch(() => {})
    return () => { cancelled = true }
  }, [p.slug, partial])

  const [ids, setIds] = useState<{ name: string; items: PublisherIdentifierCandidate[] | null } | null>(null)
  useEffect(() => {
    const ctrl = new AbortController()
    fetchPublisherCandidates(p.name, ctrl.signal)
      .then(items => setIds({ name: p.name, items }))
      .catch(e => { if ((e as Error).name !== 'AbortError') setIds({ name: p.name, items: null }) })
    return () => ctrl.abort()
  }, [p.name])

  const [q, setQ] = useState('')
  const [sort, setSort] = useState<Sort>('works')
  const [scope, setScope] = useState<Scope>('all')
  const dq = useDeferredValue(q)
  const filterKey = `${q}|${sort}|${scope}`
  const [pageState, setPageState] = useState({ key: filterKey, n: 1 })
  const page = pageState.key === filterKey ? pageState.n : 1
  const tableTop = useRef<HTMLDivElement>(null)
  const setPage = (f: (p: number) => number) => { setPageState({ key: filterKey, n: f(page) }); tableTop.current?.scrollIntoView({ block: 'start' }) }

  const filtered = useMemo(() => {
    const n = dq.trim().toLowerCase()
    let out = journals
    if (scope === 'core') out = out.filter(j => j.core)
    else if (scope === 'oa') out = out.filter(j => j.oa)
    else if (scope === 'doaj') out = out.filter(j => j.dj)
    if (n) out = out.filter(j => j.t.toLowerCase().includes(n) || j.i?.toLowerCase().includes(n))
    if (sort === 'title') out = [...out].sort((a, b) => a.t.localeCompare(b.t, 'en', { sensitivity: 'base' }))
    return out
  }, [journals, dq, sort, scope])

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE))
  const shown = filtered.slice((page - 1) * PAGE, page * PAGE)
  const topCountries = p.countries.slice(0, 8)
  const classified = p.subjects.reduce((s, [, n]) => s + n, 0)

  return (
    <div>
      <PageHeader
        tone="olive" art="press"
        title={p.name}
        locale={locale}
        crumbs={[{ label: 'POSI', href: href('/') }, { label: t.publishers, href: href('/publishers/') }, { label: p.name }]}
        actions={<a href={publisherJsonHref(p.slug)} className="btn">{t.download}</a>}
      >
        <p className="max-w-[68ch]">
          {fmt(p.n, locale)} {p.n === 1 ? t.lead1 : t.leadN}
          {topCountries.length > 0 && fill(t.mainly, { countries: topCountries.slice(0, 3).map(c => country(c[0])).join(t.listSep) })}{t.end}
        </p>
      </PageHeader>

      <dl className="figures">
        {([
          [t.stats.indexed, fmt(p.n, locale), null],
          [t.stats.core, fmt(p.core, locale), p.core ? t.stats.certified : t.stats.noneCertified],
          [t.stats.oa, pct(locale, p.oa, p.n), fill(t.stats.oaNote, { n: fmt(p.oa, locale) })],
          [t.stats.doaj, fmt(p.doaj, locale), pct(locale, p.doaj, p.n)],
          [t.stats.works, fmt(p.works, locale), t.stats.worksNote],
          [t.stats.countries, fmt(p.countries.length, locale), null],
        ] as const).map(([label, value, note]) => (
          <div key={label}><dt>{label}</dt><dd>{value}</dd>{note && <dd className="note">{note}</dd>}</div>
        ))}
      </dl>

      {p.variants.length > 0 && (
        <div className="mt-6">
          <Note>
            {t.alsoAs}
            {p.variants.map((v, i) => (
              <span key={v.slug}>
                {i > 0 && (i === p.variants.length - 1 ? t.and : t.listSep)}
                <Link href={href(publisherHref(v))} prefetch={false} className="tlink">{v.name}</Link> ({fmt(v.n, locale)})
              </span>
            ))}
            {t.noMerge} {t.variantBasis}
          </Note>
        </div>
      )}

      <section aria-labelledby="pub-identifiers" className="mt-20">
        <SectionTitle id="pub-identifiers">{t.identifiers}</SectionTitle>
        <p className="max-w-[76ch] text-[15px]" style={{ color: 'var(--muted)' }}>{t.identifiersNote}</p>
        {ids?.name !== p.name ? (
          <p className="mt-3 text-[15px]" style={{ color: 'var(--muted)' }} aria-live="polite">{t.idLoading}</p>
        ) : ids.items === null ? (
          <p className="mt-3 text-[15px]" style={{ color: 'var(--muted)' }}>{t.idError}</p>
        ) : ids.items.length === 0 ? (
          <p className="mt-3 text-[15px]" style={{ color: 'var(--muted)' }}>{t.idNone}</p>
        ) : (
          <ul className="editions mt-6 text-[15px]">
            {ids.items.map(c => (
              <li key={c.openalexId}>
                <span className="h3">{c.displayName}</span>
                <span className="tag ml-2">{t.match[c.match]}</span>
                <span className="block mt-1 font-mono text-[14px]" style={{ color: 'var(--muted)' }}>
                  <a href={`https://openalex.org/${c.openalexId}`} target="_blank" rel="noreferrer" className="tlink">OpenAlex {c.openalexId}</a>
                  {c.ror && <> · <a href={c.ror} target="_blank" rel="noreferrer" className="tlink">ROR {c.ror.replace('https://ror.org/', '')}</a></>}
                  {c.wikidata && <> · <a href={c.wikidata} target="_blank" rel="noreferrer" className="tlink">Wikidata {c.wikidata.split('/').pop()}</a></>}
                </span>
                <span className="block text-[14px]" style={{ color: 'var(--muted)' }}>
                  {[c.countryCodes.join(', '), c.worksCount !== null && fill(t.idWorks, { n: fmt(c.worksCount, locale) }),
                    c.sourcesCount !== null && fill(t.idSources, { n: fmt(c.sourcesCount, locale) })].filter(Boolean).join(' · ')}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="mt-20 grid gap-16 lg:grid-cols-2">
        <section aria-labelledby="pub-subjects">
          <SectionTitle id="pub-subjects" aside={classified < p.n ? fill(t.notClassified, { n: fmt(p.n - classified, locale) }) : undefined}>{t.subjects}</SectionTitle>
          {p.subjects.length ? (
            <ul className="topics">
              {p.subjects.slice(0, 10).map(([code, n]) => (
                <li key={code}><span><Link href={href(`/journals/subject/${code}/`)} className="name">{subject(code)}</Link></span><b>{fmt(n, locale)}</b><i aria-hidden style={{ ['--v' as string]: `${(n / p.subjects[0][1]) * 100}%` }} /></li>
              ))}
            </ul>
          ) : (
            <p className="text-[15px]" style={{ color: 'var(--muted)' }}>{t.noSubjects}</p>
          )}
        </section>

        <section aria-labelledby="pub-countries">
          <SectionTitle id="pub-countries">{t.countries}</SectionTitle>
          {topCountries.length ? (
            <ul className="topics">
              {topCountries.map(([c, n]) => (
                <li key={c}><span>{country(c)}</span><b>{fmt(n, locale)}</b><i aria-hidden style={{ ['--v' as string]: `${(n / topCountries[0][1]) * 100}%` }} /></li>
              ))}
            </ul>
          ) : (
            <p className="text-[15px]" style={{ color: 'var(--muted)' }}>{t.noCountries}</p>
          )}
          {p.countries.length > topCountries.length && (
            <p className="mt-2 text-[14px]" style={{ color: 'var(--muted)' }}>{fill(t.more, { n: fmt(p.countries.length - topCountries.length, locale) })}</p>
          )}
        </section>
      </div>

      <section aria-labelledby="pub-journals" className="mt-20">
        <SectionTitle id="pub-journals">{t.journals}</SectionTitle>
        {p.n > 5 && (
          <div className="toolbar toolbar--fields">
            <label htmlFor="pub-j-search" className="sr-only">{t.filter}</label>
            <input id="pub-j-search" type="search" value={q} onChange={e => setQ(e.target.value)} placeholder={t.placeholder} className="input" />
            <label htmlFor="pub-j-scope" className="sr-only">{t.show}</label>
            <select id="pub-j-scope" value={scope} onChange={e => setScope(e.target.value as Scope)} className="input">
              <option value="all">{t.scope.all}</option>
              <option value="core">{t.scope.core}</option>
              <option value="oa">{t.scope.oa}</option>
              <option value="doaj">{t.scope.doaj}</option>
            </select>
            <label htmlFor="pub-j-sort" className="sr-only">{t.sort}</label>
            <select id="pub-j-sort" value={sort} onChange={e => setSort(e.target.value as Sort)} className="input">
              <option value="works">{t.mostWorks}</option>
              <option value="title">{t.titleAz}</option>
            </select>
          </div>
        )}

        {p.n > 5 && (
          <p className="mt-4 mb-2 text-[14px]" style={{ color: 'var(--muted)' }} aria-live="polite">
            <span className="font-medium tnum" style={{ color: 'var(--ink)' }}>{fmt(filtered.length, locale)}</span>{fill(t.of, { n: fmt(p.n, locale) })}
            {journals.length < p.n && <span style={{ color: 'var(--posi-faint)' }}>{t.loadingFull}</span>}
          </p>
        )}

        <div ref={tableTop} className="ledger-scroll" style={{ scrollMarginTop: 88 }}>
          <table className="ledger ledger--stack min-w-[720px]">
            <thead>
              <tr>
                <th>{t.cols.journal}</th>
                <th>{t.cols.issn}</th>
                <th>{t.cols.subject}</th>
                <th>{t.cols.oa}</th>
                <th className="num">{t.cols.works}</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((j, idx) => (
                <tr key={`${j.i ?? j.t}-${idx}`}>
                  <td className="max-w-[380px]">
                    <Link href={href(j.h)} prefetch={false} className="name">{j.t}</Link>
                    {j.core && <span className="tag tag--brand ml-2">{t.core}</span>}
                    {j.co && <span className="block text-[14px]" style={{ color: 'var(--muted)' }}>{country(j.co)}</span>}
                  </td>
                  <td data-l={t.cols.issn} className="font-mono text-[14px] whitespace-nowrap">{j.i ?? '-'}</td>
                  <td data-l={t.cols.subject} className="text-[14px]" style={{ color: j.s ? 'var(--ink-2)' : 'var(--posi-faint)' }}>{j.s ? subject(j.s) : t.unclassified}</td>
                  <td data-l={t.cols.oa} className="text-[14px]" style={{ color: j.oa ? 'var(--ink)' : 'var(--posi-faint)' }}>
                    {j.oa ? (j.dj ? t.yesDoaj : t.yes) : j.oa === false ? t.no : '-'}
                  </td>
                  <td data-l={t.cols.works} className="num" style={{ color: 'var(--muted)' }}>{fmt(j.w, locale)}</td>
                </tr>
              ))}
              {!shown.length && (
                <tr><td colSpan={5} className="empty">{t.none}</td></tr>
              )}
            </tbody>
          </table>
        </div>

        {pages > 1 && (
          <nav aria-label={t.pagination} className="pager">
            <button type="button" className="btn btn-sm" disabled={page === 1} onClick={() => setPage(p => p - 1)}>{t.previous}</button>
            <span>{fill(t.page, { page, pages: fmt(pages, locale) })}</span>
            <button type="button" className="btn btn-sm" disabled={page === pages} onClick={() => setPage(p => p + 1)}>{t.next}</button>
          </nav>
        )}
      </section>
    </div>
  )
}
