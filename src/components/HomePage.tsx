import type { Metadata } from 'next'
import { HomeSearch, LiveWorksCount } from '@/components/HomeSearch'
import { HomeKit } from '@/components/HomeKit'
import { IndexGlance } from '@/components/IndexGlance'
import { Binding } from '@/components/Binding'
import { PageArt } from '@/components/PageArt'
import { serratedPath } from '@/lib/seal'
import { getDirectory, getDirectoryCategories, getPublishers } from '@/lib/global-journals'
import { getCoreCollection } from '@/lib/data'
import { publisherHref } from '@/lib/publishers'
import { ajrOf } from '@/lib/evaluation/journal'
import { countryNameIn } from '@/i18n/places'
import type { Journal } from '@/lib/types'
import { getRankings, getCategories, getCategoryRanking, RANKING_AVAILABLE, RANKING_SNAPSHOT } from '@/lib/rankings'
import { fmtScore, fmtSnapshot } from '@/lib/evaluation/display'
import { getSortedAnnouncements } from '@/lib/announcements'
import { psgArticle } from '@/lib/psg'
import { fmt } from '@/components/db'
import { getMessages, type Messages } from '@/i18n'
import type { Locale } from '@/i18n/config'
import { localizedHref, pageAlternates } from '@/i18n/alternates'
import { fill, formatDate, formatMonth, subjectName } from '@/i18n/format'

// The home page, shared by the root of every language (src/app/(en)/page.tsx, src/app/zh/page.tsx).
//
// It is the one page built on the design kit in public/assets (style sheets here, scripts in HomeKit): one section
// per screen, class names from the kit, the page's own rules in src/styles/home.css. The pictures are drawn in
// HTML and SVG from real records. Links are plain anchors, see LocalizedLink.

type Home = Messages['home']
type Graded = { j: Journal; ajr: string }

const KIT_STYLES = ['system.css', 'ui/cards.css', 'motion/motion.css', 'layout/layout.css', 'diagrams/diagram.css']

/** Hides the hero's words until motion.js brings them in, for at most 700 ms. */
const ENTER_SCRIPT = "document.documentElement.classList.add('m-enter');setTimeout(function(){document.documentElement.classList.add('m-enter-done')},700)"

// The ranking snapshot's month; English keeps fmtSnapshot's wording.
const snapshotDate = (locale: Locale, d: string) => (locale === 'en' ? fmtSnapshot(d) : formatMonth(locale, d))

/** Core Collection journals with a PQF score, an AJR rating and a Latin-script title. Real data only. */
function gradedJournals(): Graded[] {
  return getCoreCollection().flatMap(j => {
    const ajr = ajrOf(j).rating
    return ajr && j.pqf && j.issn_online && j.posi_id && /^[\x20-\x7e]+$/.test(j.title) ? [{ j, ajr }] : []
  })
}

/** The journals of the record window, one publisher after the other, starting with the build day's journal. */
function windowJournals(pool: Graded[], n: number): Graded[] {
  if (!pool.length) return []
  const day = Math.floor(Date.now() / 86_400_000) % pool.length
  const byPublisher = new Map<string, Graded[]>()
  for (const g of [...pool.slice(day), ...pool.slice(0, day)]) byPublisher.set(g.j.publisher, [...(byPublisher.get(g.j.publisher) ?? []), g])
  const queues = [...byPublisher.values()]
  const out: Graded[] = []
  while (out.length < Math.min(n, pool.length)) for (const q of queues) { const g = q.shift(); if (g) out.push(g) }
  return out.slice(0, n)
}

/** A library shelf drawn behind the first screen's window: bound journal volumes, the same on every build. */
function Shelf() {
  let seed = 11
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const inks = ['var(--shelf-1)', 'var(--shelf-2)', 'var(--shelf-3)', 'var(--shelf-4)', 'var(--shelf-5)']
  const books: React.ReactNode[] = []
  let x = 0
  while (x < 1280) {
    // A run of volumes of one journal: same height and colour, a different number of bands.
    const run = 2 + Math.floor(rand() * 5), w = 18 + Math.floor(rand() * 20), h = 196 + Math.floor(rand() * 116)
    const ink = inks[Math.floor(rand() * inks.length)]
    for (let i = 0; i < run && x < 1280; i++, x += w + 1) {
      books.push(
        <g key={x} transform={`translate(${x} ${340 - h})`}>
          <rect width={w} height={h} rx="1.5" fill={ink} />
          <rect y="16" width={w} height="2" fill="var(--shelf-foil)" />
          <rect y="22" width={w} height="1" fill="var(--shelf-foil)" />
          <rect x={w * 0.3} y="40" width={w * 0.4} height={h * 0.34} rx="1" fill="var(--shelf-foil)" opacity=".55" />
          <rect x={w * 0.2} y={h - 58} width={w * 0.6} height="20" rx="1" fill="var(--shelf-label)" />
          <rect x={w * 0.36} y={h - 51} width={w * 0.28} height="6" fill={ink} opacity={0.4 + 0.12 * i} />
          <rect y={h - 24} width={w} height="2" fill="var(--shelf-foil)" />
        </g>,
      )
    }
    x += 5
  }
  return (
    <svg className="shelf" viewBox="0 0 1280 352" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      {books}
      <rect y="340" width="1280" height="12" fill="var(--shelf-board)" />
    </svg>
  )
}

/** The search window of the first screen: a journal search and its graded results, arriving one by one. */
function SearchWindow({ m, pool }: { m: Home; pool: Graded[] }) {
  const w = m.window
  const hits = pool.filter(g => g.j.title.toLowerCase().includes(w.query))
  const rows = [...hits, ...pool.filter(g => !hits.includes(g))].slice(0, Math.max(4, Math.min(hits.length, 5)))
  return (
    <div className="hero__window" role="img" aria-label={w.label}>
      <Shelf />
      <div className="ly-piece win" aria-hidden="true">
        <div className="win__bar">
          <span className="win__field"><svg viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.5" /><path d="m10.5 10.5 3 3" /></svg>{hits.length ? w.query : ''}</span>
          <span className="win__count">{fill(w.results, { n: hits.length || pool.length })}</span>
        </div>
        <div className="win__rows" data-ly-steps="420" data-ly-hold="2400">
          {rows.map(({ j, ajr }, i) => (
            <div key={j.posi_id} className="win__row" data-step={i ? '' : undefined}>
              <b lang="en">{j.title}</b>
              <span className="win__pub" lang="en">{j.publisher}</span>
              <code>{j.issn_online}</code>
              <span className="win__grades">
                <span className="grade"><small>PQF</small>{j.pqf!.total}</span>
                <span className="grade"><small>AJR</small>{ajr}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/** The four registries flowing into one list (public/assets/diagrams, spec in references of the kit's presets). */
function SourceDiagram({ m }: { m: Home['publications'] }) {
  const spec = {
    layout: 'fanin', size: 'section', alt: m.diagram,
    sources: [
      { label: 'OpenAlex', icon: 'ui:book-open', sub: m.sources.openalex },
      { label: 'Crossref', icon: 'ui:link', sub: m.sources.crossref },
      { label: 'DataCite', icon: 'ui:database', sub: m.sources.datacite },
      { label: 'Zenodo', icon: 'ui:archive', sub: m.sources.zenodo },
    ],
    target: { label: m.merge, icon: 'ui:layers' },
    then: { label: m.list, icon: 'ui:list-checks', meta: m.listMeta },
  }
  return (
    <div className="panel sources" data-icon-base="/assets/icons">
      {/* The kit replaces what is inside; React leaves it alone because the markup never changes. */}
      <div className="dg" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: `<script type="application/json">${JSON.stringify(spec).replace(/</g, '\\u003c')}</script>` }} data-diagram="" />
    </div>
  )
}

/** A Core Collection record as the site shows it: the list on the left, the open journal on the right. */
function RecordWindow({ locale, m, pool, total }: { locale: Locale; m: Home['records']; pool: Graded[]; total: number }) {
  const href = (p: string) => localizedHref(locale, p)
  const list = windowJournals(pool, 6)
  if (!list.length) return null
  const { j, ajr } = list[0]
  const s = j.pqf!.subfactors
  const factors = [[s.jtf, 25], [s.mqf, 25], [s.egf, 20], [s.tdf, 15], [s.cvf, 10], [s.rif, 5]]
  const country = countryNameIn(locale, j.registration_country ?? j.country)
  const facts: [string, React.ReactNode][] = [
    [m.facts.articles, fmt(j.article_count)],
    [m.facts.access, j.open_access ? m.openAccess : null],
    [m.facts.licence, j.license],
    [m.facts.country, country],
  ]
  return (
    <div className="records fill" data-ui="record">
      <div className="records__list">
        <p className="records__head"><b>{m.list}</b><a href={href('/core-collection/')}>{fill(m.all, { n: fmt(total) })}</a></p>
        <ul>
          {list.map(g => (
            <li key={g.j.posi_id}>
              <a href={href(`/journal/${g.j.journal_code}/`)} data-open={g.j === j || undefined}>
                <b lang="en">{g.j.title}</b><span lang="en">{g.j.publisher}</span><i>{g.j.pqf!.total}</i>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="records__open">
        <div className="records__title">
          <Binding id={j.posi_id!} title={j.title} size="sm" />
          <div>
            <p className="records__ids"><code>{j.posi_id}</code><code>ISSN {j.issn_online}</code></p>
            <h3 lang="en">{j.title}</h3>
            <p className="records__pub" lang="en">{j.publisher}</p>
          </div>
        </div>
        <div className="records__grades">
          <p><small>{m.pqf}</small><b>{j.pqf!.total}</b><span>{m.of}</span></p>
          <p><small>{m.ajr}</small><b>{ajr}</b></p>
        </div>
        <ul className="factors">
          {factors.map(([v, max], i) => (
            <li key={m.factors[i]}><span>{m.factors[i]}</span><i style={{ ['--v' as string]: `${(v / max) * 100}%` }} /><b>{v}/{max}</b></li>
          ))}
        </ul>
        <dl>{facts.filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <a href={href(`/journal/${j.journal_code}/`)} className="hm-link">{m.open}</a>
      </div>
    </div>
  )
}

// The worked example of the citation card: the paper that describes OpenAlex, one of the four sources.
const EXAMPLE = {
  authors: [{ family: 'Priem', given: 'Jason' }, { family: 'Piwowar', given: 'Heather' }, { family: 'Orr', given: 'Richard' }],
  year: 2022,
  title: 'OpenAlex: A fully-open index of scholarly works, authors, venues, institutions, and concepts',
  journal: 'arXiv',
  doi: '10.48550/arXiv.2205.01833',
}

/** The seal of the drawn certificate, without the lettering that would be unreadable at this size. */
function SealMark() {
  return (
    <svg width="104" height="104" viewBox="0 0 104 104" fill="none" stroke="#1c4f8f">
      <path d={serratedPath(52, 52, 50)} />
      <circle cx="52" cy="52" r="43" strokeWidth="2" /><circle cx="52" cy="52" r="32" />
      <path d="M36 36h15v15H36zM55 36h15v15H55zM36 55h15v15H36zM55 55h15v5H55z" fill="#1c4f8f" stroke="none" />
    </svg>
  )
}

function Tools({ locale, m }: { locale: Locale; m: Home['tools'] }) {
  const href = (p: string) => localizedHref(locale, p)
  return (
    <section className="section tools" id="services" style={{ ['--hm' as string]: 2 }} aria-labelledby="services-h">
      <div className="wrap">
        <div className="hm-head"><h2 id="services-h">{m.title}</h2></div>
        <div className="tools__row">
          <article className="tool">
            <div className="tool__pic tool__pic--cite" role="img" aria-label="PSG, RIS">
              <div className="slip" aria-hidden="true" lang="en"><code>{EXAMPLE.doi}</code></div>
              <div className="slip slip--ref" aria-hidden="true" lang="en"><small>PSG</small>{psgArticle(EXAMPLE)}</div>
              <pre className="slip slip--ris" aria-hidden="true">{`TY  - PREP\nAU  - Priem, Jason\nAU  - Piwowar, Heather\nPY  - 2022\nPB  - arXiv\nDO  - 10.48550/arXiv.2205.01833\nER  -`}</pre>
            </div>
            <h3>{m.cite.title}</h3>
            <p>{m.cite.body}</p>
            <a href={href('/cite/')} className="hm-link">{m.cite.cta}</a>
          </article>
          <article className="tool">
            <div className="tool__pic tool__pic--cert" role="img" aria-label={m.certificate.heading}>
              <div className="sheet-paper" aria-hidden="true" lang="en">
                <small>Panorama Open Scholarly Index</small>
                <b>{m.certificate.heading}</b>
                <i /><i /><i />
                <SealMark />
              </div>
            </div>
            <h3>{m.certificate.title}</h3>
            <p>{m.certificate.body}</p>
            <span className="tool__links">
              <a href={href('/certificate/')} className="hm-link">{m.certificate.cta}</a>
              <a href={href('/certificate/verify/')} className="hm-link">{m.certificate.verify}</a>
            </span>
          </article>
          <article className="tool">
            <div className="tool__pic tool__pic--path" role="img" aria-label={m.certification.steps.join(', ')}>
              <ol aria-hidden="true">
                {m.certification.steps.map((s, i) => (
                  <li key={s} data-last={i === 2 || undefined}>
                    <svg viewBox="0 0 24 24"><path d={i === 0 ? 'M7 3h7l4 4v14H7zM10 11h5M10 15h5' : i === 1 ? 'M4 6h9M4 12h9M4 18h9M17 5l1.5 1.5L21 4M17 11l1.5 1.5L21 10M17 17l1.5 1.5L21 16' : 'M5 12.5l4.5 4.5L19 7.5'} /></svg>
                    {s}
                  </li>
                ))}
              </ol>
            </div>
            <h3>{m.certification.title}</h3>
            <p>{m.certification.body}</p>
            <a href={href('/certification/')} className="hm-link">{m.certification.cta}</a>
          </article>
        </div>
      </div>
    </section>
  )
}

/** The ranking's largest categories; only once an edition is published. */
function Rankings({ locale, m }: { locale: Locale; m: Home['rankings'] }) {
  if (!RANKING_AVAILABLE) return null
  const href = (p: string) => localizedHref(locale, p)
  const top = getCategories().filter(c => c.ranked > 0).sort((a, b) => b.ranked - a.ranked).slice(0, 8)
    .map(c => ({ ...c, name: subjectName(locale, c.code, c.name), lead: getCategoryRanking(c.code)[0] }))
  const most = Math.max(...top.map(c => c.lead?.pnci ?? 0), 1)
  return (
    <section className="section ranks" id="rankings" aria-labelledby="rankings-h">
      <div className="wrap">
        <div className="hm-head">
          <h2 id="rankings-h">{fill(m.title, { year: getRankings().year })}</h2>
          <p>{RANKING_SNAPSHOT ? fill(m.introSnapshot, { date: snapshotDate(locale, RANKING_SNAPSHOT) }) : m.intro} <a href={href('/rankings/')} className="hm-link">{m.allCategories}</a></p>
        </div>
        <div className="ranks__row">
        <table>
          <thead><tr><th>{m.colCategory}</th><th className="num">{m.colRanked}</th></tr></thead>
          <tbody>
            {top.map(c => (
              <tr key={c.code}>
                <td><a href={href(`/rankings/${c.code}/`)}>{c.name}</a></td>
                <td className="num">{fmt(c.ranked)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {/* Each category's leading journal, row by row beside the table. */}
        <div className="ranks__chart" role="img" aria-label={`${m.colHighest}: ${top.map(c => `${c.name}, ${c.lead?.title ?? '-'}, ${fmtScore(c.lead?.pnci, '-')}`).join('; ')}`}>
          <p><span>{m.colHighest}</span><span>{m.colPnci}</span></p>
          <ol>
            {top.map(c => (
              <li key={c.code}>
                <span lang="en">{c.lead?.title ?? '-'}</span><b>{fmtScore(c.lead?.pnci, '-')}</b>
                <i style={{ ['--v' as string]: `${((c.lead?.pnci ?? 0) / most) * 100}%` }} />
              </li>
            ))}
          </ol>
        </div>
        </div>
      </div>
    </section>
  )
}

/** The Panorama Scholarly Group logo: its block mark (ink follows the colour scheme, the red stays) and wordmark. */
function PsgLogo() {
  return (
    <span className="psg-logo">
      <svg viewBox="88 88 214 226" aria-hidden="true">
        <g transform="translate(100, 100)">
          <rect x="0" y="0" width="30" height="200" fill="currentColor" />
          <path d="M30 0 H120 C150 0, 150 70, 120 70 H30 Z" fill="#CC0000" />
          <path d="M0 100 H120 V130 H30 V150 H120 V200 H0 V170 H90 V150 H0 Z" fill="currentColor" />
          <path d="M150 200 H50 V170 H150 V50 H180 V200 Z" fill="currentColor" />
          <rect x="160" y="10" width="30" height="30" fill="#CC0000" />
        </g>
      </svg>
      <span><b>PANORAMA</b><small>SCHOLARLY GROUP</small></span>
    </span>
  )
}

/** News, and POSI's publisher and publishing partner with the conflict-of-interest note that has to go with them. */
function NewsAndPartners({ locale, h }: { locale: Locale; h: Home }) {
  const href = (p: string) => localizedHref(locale, p)
  const atri = getPublishers().find(p => /^Asia Technology Research Institute$/i.test(p.name))
  const gap = locale === 'en' ? ' ' : ''
  return (
    <section className="section news" id="news" style={{ ['--hm' as string]: 2 }} aria-labelledby="news-h">
      <div className="wrap">
        <div className="hm-head">
          <h2 id="news-h">{h.news.title}</h2>
          <p><a href={href('/announcements/')} className="hm-link">{h.news.all}</a></p>
        </div>
        <div className="news__row">
        <ul className="news__list">
          {getSortedAnnouncements().slice(0, 5).map(a => {
            const zh = locale === 'zh-Hans' ? a.zh : undefined
            return (
              <li key={a.slug}>
                <a href={href(`/announcements/${a.slug}/`)}>
                  <time dateTime={a.date}>{formatDate(locale, a.date)}</time>
                  <span lang={locale === 'en' || zh ? undefined : 'en'}>{zh ? zh.title : a.title}</span>
                </a>
              </li>
            )
          })}
        </ul>
        <div className="news__pic" aria-hidden="true"><PageArt kind="open" /></div>
        </div>
        <div className="partners">
          <div>
            <h3>{h.partners.title}</h3>
            <p>{h.partners.note}{gap}<a href={href('/coi/')} className="hm-link">{h.partners.coi}</a></p>
          </div>
          <a className="partner" href="https://panorama-sg.com/" target="_blank" rel="noopener noreferrer"><PsgLogo /><span>{h.partners.publisher}</span></a>
          <a className="partner" href={atri ? href(publisherHref(atri)) : href('/publishers/')}>
            {/* eslint-disable-next-line @next/next/no-img-element -- a small static logo; the site is a static export without image optimisation */}
            <img src="/partners/atri-logo.webp" alt="Asia Technology Research Institute" width={110} height={48} className="partner-raster" />
            <span>{h.partners.partner}</span>
          </a>
        </div>
        <p className="news__policy">{h.policyNote}{gap}<a href={href('/editorial-policy/')} className="hm-link">{h.editorialPolicy}</a> <a href={href('/responsible-use/')} className="hm-link">{h.responsibleUse}</a></p>
      </div>
    </section>
  )
}

/** The metadata of the home page in a language. */
export function homeMetadata(locale: Locale): Metadata {
  const m = getMessages(locale).home
  return {
    title: { absolute: m.metaTitle },
    description: m.metaDescription,
    alternates: pageAlternates('/', locale),
    // Read by the design kit's checks.
    other: { 'site-kind': 'software', 'page-type': 'software' },
  }
}

/** The home page, in the language of the root layout it is rendered under. */
export function HomePage({ locale }: { locale: Locale }) {
  const h = getMessages(locale).home
  const href = (p: string) => localizedHref(locale, p)
  const records = getDirectory().records
  const pool = gradedJournals()
  const [countBefore, countAfter] = h.publications.count.split('{n}')

  return (
    <>
      {KIT_STYLES.map(f => <link key={f} rel="stylesheet" href={`/assets/${f}`} precedence="kit" />)}
      <script dangerouslySetInnerHTML={{ __html: ENTER_SCRIPT }} />

      <section className="hero hero--centred" data-enter="" aria-labelledby="hero-h">
        <div className="wrap"><div className="hero-text">
          <div className="hero__c">
            <h1 id="hero-h">{h.title}</h1>
            <p className="hero__lead">{fill(h.lead, { journals: fmt(records.length) })}</p>
            <HomeSearch />
          </div>
          <SearchWindow m={h} pool={pool} />
        </div></div>
      </section>

      <section className="section pubs" id="publications" aria-labelledby="publications-h">
        <div className="wrap">
          <div className="hm-head">
            <h2 id="publications-h">{h.publications.title}</h2>
            <p>{h.publications.body}</p>
            <p className="pubs__act"><a href={href('/publications/')} className="btn btn--secondary">{h.publications.cta}</a><span>{countBefore}<LiveWorksCount />{countAfter}</span></p>
          </div>
          <SourceDiagram m={h.publications} />
        </div>
      </section>

      <section className="section recs" id="records" aria-labelledby="records-h">
        <div className="wrap">
          <div className="hm-head">
            <h2 id="records-h">{h.records.title}</h2>
            <p>{h.records.body}{RANKING_AVAILABLE ? '' : `${locale === 'en' ? ' ' : ''}${h.records.rankingPending}`} <a href={href('/methodology/')} className="hm-link">{h.records.method}</a></p>
          </div>
          <RecordWindow locale={locale} m={h.records} pool={pool} total={getCoreCollection().length} />
        </div>
      </section>

      <Rankings locale={locale} m={h.rankings} />

      <IndexGlance locale={locale} records={records} cats={getDirectoryCategories()} publishers={getPublishers().slice(0, 6)} />

      {/* The statement lights up word by word as it crosses the screen (public/assets/moments/word-highlight). */}
      <section className="section statement" id="evaluation" data-moment="word-highlight" aria-label={h.statement.label}>
        <div className="wrap">
          <p className="t-label">{h.statement.label}</p>
          <p className="mo-wh__text">{h.statement.before}<strong>{h.statement.strong}</strong>{h.statement.after}</p>
          <dl className="layers">
            {h.statement.layers.map(l => <div key={l.name}><dt>{l.name}</dt><dd>{l.body}</dd></div>)}
          </dl>
        </div>
      </section>

      <Tools locale={locale} m={h.tools} />

      <NewsAndPartners locale={locale} h={h} />

      <HomeKit />
    </>
  )
}
