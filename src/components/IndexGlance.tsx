// "The index at a glance": the home page's visual summary of the global
// journal directory. A subject treemap (area = indexed journals), a world
// map of where journals are published (over the editors' list of countries
// and territories, country-list.ts), the largest publishers and the
// open-access share.
// Server component; every figure is computed at build time.

import type { DirCategory, DirRecord } from '@/lib/global-journals'
import type { PublisherRow } from '@/lib/publishers'
import { publisherHref } from '@/lib/publishers'
import { LISTED_PLACES } from '@/lib/country-list'
import { squarify, type Rect } from '@/lib/treemap'
import { MAP_H, MAP_W, countryCode, getSmallPlaceDots, getWorldShapes } from '@/lib/world-map'
import { MapHover } from './MapHover'
import { DOMAIN_COLOR } from './SubjectGrid'
import { fmt } from './db'
import { getMessages, type Messages } from '@/i18n'
import type { Locale } from '@/i18n/config'
import { localizedHref } from '@/i18n/alternates'
import { fill, subjectName } from '@/i18n/format'
import { formatPercent } from '@/i18n/number'
import { placeName as placeNameIn } from '@/i18n/place-name'

// World map: one hue (the brand blue), stronger = more journals, on a log scale.
// A sequential scale for a continuous measure; the legend lists every bin.
const MAP_BINS = [
  { min: 1, label: '1-9', mix: 24 },
  { min: 10, label: '10-99', mix: 42 },
  { min: 100, label: '100-999', mix: 60 },
  { min: 1000, label: '1,000-9,999', mix: 80 },
  { min: 10000, label: '10,000+', mix: 100 },
]
const binFill = (n: number) => {
  const b = [...MAP_BINS].reverse().find(x => n >= x.min)
  return b ? `color-mix(in srgb, var(--posi-brand) ${b.mix}%, var(--surface))` : 'var(--posi-hover)'
}

type Glance = Messages['glance']

function WorldMap({ counts, t, placeName }: { counts: Map<string, number>; t: Glance; placeName: (code: string) => string }) {
  return (
    <MapHover labels={{ zoom: t.mapZoom, zoomIn: t.zoomIn, zoomOut: t.zoomOut, zoomReset: t.zoomReset, journals: t.tipJournals, none: t.tipNone }}>
      <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} className="block w-full h-auto" role="img" aria-label={t.mapLabel}>
        {getWorldShapes().map((s, i) => {
          const place = LISTED_PLACES.get(s.code)
          // Land off the list (the uninhabited French Southern Territories) is drawn for context only: no fill, no tooltip.
          if (!place) return <path key={`${s.code}-${i}`} d={s.d} className="map-country-off" />
          const n = counts.get(s.code) ?? 0
          return (
            <path key={`${s.code}-${i}`} d={s.d} data-name={placeName(s.code)} data-n={n} className="map-country"
              style={{ fill: binFill(n) }} />
          )
        })}
        {/* Every listed place too small to draw, as a dot: with journals on top, larger counts last. */}
        {getSmallPlaceDots()
          .filter(d => LISTED_PLACES.has(d.code))
          .map(d => ({ ...d, n: counts.get(d.code) ?? 0 }))
          .sort((a, b) => a.n - b.n)
          .map(d => {
            const name = LISTED_PLACES.has(d.code) ? placeName(d.code) : d.code
            return (
              <g key={d.code} className={d.n ? 'map-dot' : 'map-dot map-dot-empty'}>
                <circle cx={d.x} cy={d.y} r={d.n ? 3.6 : 2.4} data-name={name} data-n={d.n} style={{ fill: d.n ? binFill(d.n) : 'var(--posi-hover)' }} />
                {/* A larger, invisible target, so the dot is easy to hover. */}
                <circle cx={d.x} cy={d.y} r={d.n ? 9 : 6} data-name={name} data-n={d.n} fill="transparent" />
              </g>
            )
          })}
      </svg>
    </MapHover>
  )
}

interface Cell { code: string; name: string; domain: string; domainName: string; count: number; r: Rect }

function layout(cats: DirCategory[], w: number, h: number): Cell[] {
  const byDomain = new Map<string, DirCategory[]>()
  for (const c of cats) byDomain.set(c.domain, [...(byDomain.get(c.domain) ?? []), c])
  const domains = [...byDomain.values()]
    .map(cs => cs.sort((a, b) => b.count - a.count))
    .sort((a, b) => b.reduce((s, c) => s + c.count, 0) - a.reduce((s, c) => s + c.count, 0))
  const outer = squarify(domains.map(cs => cs.reduce((s, c) => s + c.count, 0)), { x: 0, y: 0, w, h })
  return domains.flatMap((cs, i) =>
    squarify(cs.map(c => c.count), outer[i]).map((r, j) => ({ ...cs[j], r })),
  )
}

function Treemap({ cells, w, h, className, t, href, locale }: { locale: Locale; cells: Cell[]; w: number; h: number; className: string; t: Glance; href: (p: string) => string }) {
  return (
    <div className={`treemap ${className}`} data-ui="treemap">
      {/* The chart is drawn; the links with their labels lie over it. */}
      <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden="true">
        {cells.map(({ code, domain, r }) => (
          <g key={code} style={{ ['--c' as string]: DOMAIN_COLOR[domain] ?? DOMAIN_COLOR.P0 }}>
            <rect x={r.x} y={r.y} width={r.w} height={r.h} />
            <rect x={r.x} y={r.y} width={r.w} height={r.h} className="treemap__gap" />
            <path d={`M${r.x + 1} ${r.y + 2}h${Math.max(0, r.w - 2)}`} />
          </g>
        ))}
      </svg>
      {cells.map(c => {
        const color = DOMAIN_COLOR[c.domain] ?? DOMAIN_COLOR.P0
        // Label only when the text fits the cell at this layout's nominal size.
        // Chinese characters are about twice as wide as Latin letters and break anywhere.
        const cjk = /[\u3000-\u9fff]/.test(c.name)
        const charW = cjk ? 14 : 7.3
        const longestWord = cjk ? 2 : Math.max(...c.name.split(' ').map(t => t.length))
        const lines = Math.ceil((c.name.length * charW) / Math.max(1, c.r.w - 16))
        const fitsName = c.r.w >= longestWord * charW + 16 && lines <= 3 && c.r.h >= lines * 17 + 28
        // A smaller block takes the name alone, in smaller type; the smallest stay blank (the name is in the tooltip).
        const smallW = cjk ? 12.5 : 6.6
        const smallLines = Math.ceil((c.name.length * smallW) / Math.max(1, c.r.w - 14))
        const fitsSmall = !fitsName && c.r.w >= longestWord * smallW + 14 && c.r.h >= smallLines * 15 + 12
        const place = {
          left: `${(c.r.x / w) * 100}%`, top: `${(c.r.y / h) * 100}%`,
          width: `${(c.r.w / w) * 100}%`, height: `${(c.r.h / h) * 100}%`,
          ['--c' as string]: color,
        }
        // Too narrow to press (WCAG 2.5.8 asks for 24px): drawn with its tooltip only. The subject page links to it.
        if (Math.min(c.r.w, c.r.h) < 28) {
          return <span key={c.code} className="glance-cell" style={place} title={fill(t.cellTitle, { name: c.name, domain: c.domainName, n: fmt(c.count, locale) })} />
        }
        return (
          <a
            key={c.code}
            href={href(c.code === c.domain ? `/subjects/#${c.code === 'P0' ? 'other' : `d-${c.code}`}` : `/journals/subject/${c.code}/`)}
            title={fill(c.code === c.domain ? t.cellLabel : t.cellTitle, { name: c.name, domain: c.domainName, n: fmt(c.count, locale) })}
            aria-label={fill(t.cellLabel, { name: c.name, n: fmt(c.count, locale) })}
            className="glance-cell"
            style={place}
          >
            {fitsName && (
              <span className="glance-cell__text">
                <b>{c.name}</b>{' '}
                <span>{fmt(c.count, locale)}</span>
              </span>
            )}
            {fitsSmall && <span className="glance-cell__text glance-cell__text--sm"><b>{c.name}</b></span>}
          </a>
        )
      })}
    </div>
  )
}

function Bars({ rows, t, locale }: { locale: Locale; rows: { label: string; value: number; href?: string }[]; t: Glance }) {
  const max = Math.max(...rows.map(r => r.value), 1)
  return (
    <ol className="bars">
      {rows.map(r => (
        <li key={r.label} title={fill(t.barTitle, { label: r.label, n: fmt(r.value, locale) })}>
          {r.href ? <a href={r.href}>{r.label}</a> : <span>{r.label}</span>}
          <b>{fmt(r.value, locale)}</b>
          <i style={{ ['--v' as string]: `${Math.max(1.5, (r.value / max) * 100)}%` }} />
        </li>
      ))}
    </ol>
  )
}

export function IndexGlance({ locale, records, cats, publishers }: { locale: Locale; records: DirRecord[]; cats: DirCategory[]; publishers: PublisherRow[] }) {
  const t = getMessages(locale).glance
  const href = (p: string) => localizedHref(locale, p)
  const placeName = (code: string) => placeNameIn(locale, LISTED_PLACES.get(code)!)
  const shown = cats.filter(c => c.code !== 'unclassified' && c.count > 0)
    .map(c => ({ ...c, name: subjectName(locale, c.code, c.name), domainName: subjectName(locale, c.domain, c.domainName) }))
  const classified = shown.reduce((s, c) => s + c.count, 0)
  const domains = [...new Map(shown.map(c => [c.domain, c.domainName])).entries()]
    .sort((a, b) => (a[0] === 'P0' ? 1 : b[0] === 'P0' ? -1 : a[0].localeCompare(b[0])))
  const wide = layout(shown, 1280, 500)
  const mid = layout(shown, 672, 640)
  // On a phone the blocks are the domains: a category's block would be too small to touch.
  const byDomain = domains.map(([code, name]) => ({
    code, name, domain: code, domainName: name, core: 0, oa: 0, count: shown.reduce((s, c) => s + (c.domain === code ? c.count : 0), 0),
  }))
  const tall = layout(byDomain, 280, 420)

  // Journals per listed country or territory, each territory in its own right.
  const byCode = new Map<string, number>()
  let oa = 0, doaj = 0, oaUnknown = 0
  for (const r of records) {
    const code = countryCode(r.co)
    if (code && LISTED_PLACES.has(code)) byCode.set(code, (byCode.get(code) ?? 0) + 1)
    if (r.oa) oa++
    else if (r.oa == null) oaUnknown++
    if (r.dj) doaj++
  }
  const topCountries = [...byCode].sort((a, b) => b[1] - a[1]).slice(0, 9)
    .map(([code, n]) => [placeName(code), n] as const)
  const topPublishers = publishers.slice(0, 6).map(p => ({ label: p.name, value: p.n, href: href(publisherHref(p)) }))
  const total = records.length
  // The open access panel counts journals whose access status is known; journals with no status (oaUnknown) are left out.
  const known = total - oaUnknown
  const pctOa = (n: number) => (known ? Math.round((n / known) * 100) : 0)

  return (
    <section className="section glance" id="index" aria-labelledby="glance">
      <div className="wrap">
        <div className="group">
          <div className="hm-head">
            <h2 id="glance">{t.title}</h2>
            <p>{fill(t.intro, { n: fmt(classified, locale) })} <a href={href('/subjects/')} className="hm-link">{t.allSubjects}</a></p>
          </div>
          <Treemap locale={locale} cells={wide} w={1280} h={500} className="treemap--wide" t={t} href={href} />
          <Treemap locale={locale} cells={mid} w={672} h={640} className="treemap--mid" t={t} href={href} />
          <Treemap locale={locale} cells={tall} w={280} h={420} className="treemap--tall" t={t} href={href} />
          <ul className="glance__key" aria-label={t.domains}>
            {domains.map(([d, name]) => <li key={d}><i style={{ background: DOMAIN_COLOR[d] ?? DOMAIN_COLOR.P0 }} />{name}</li>)}
          </ul>
        </div>

        <div className="group glance__second">
          <div className="glance__map">
            <h3>{t.mapTitle}</h3>
            <p>{fill(t.mapCoverage, { n: fmt(byCode.size, locale), total: fmt(LISTED_PLACES.size, locale) })}</p>
            <WorldMap counts={byCode} t={t} placeName={placeName} />
            <ul className="glance__key glance__key--map" aria-label={t.mapLegend}>
              {MAP_BINS.map(b => <li key={b.min}><i style={{ background: `color-mix(in srgb, var(--posi-brand) ${b.mix}%, var(--surface))` }} />{b.label}</li>)}
              <li><i style={{ background: 'var(--posi-hover)', boxShadow: 'inset 0 0 0 1px var(--line)' }} />{t.mapNone}</li>
              <li><svg aria-hidden width="10" height="10" viewBox="0 0 10 10"><circle cx="5" cy="5" r="3.6" className="map-dot-key" /></svg>{t.mapSmall}</li>
            </ul>
            <ol className="countries">{topCountries.map(([c, n]) => <li key={c}>{c}<b>{fmt(n, locale)}</b></li>)}</ol>
          </div>
          <div className="glance__side">
            <div>
            <h3>{t.largestPublishers}</h3>
            <p><a href={href('/publishers/')} className="hm-link">{t.allPublishers}</a></p>
            <Bars locale={locale} rows={topPublishers} t={t} />
            </div>
            <div>
            <h3>{t.openAccess}</h3>
            <p>{formatPercent(locale, pctOa(oa))} {doaj ? fill(t.oaShare, { doaj: pctOa(doaj) }) : t.oaShareOnly} <a href={href('/journals/open-access/')} className="hm-link">{t.browse}</a></p>
            <div className="oa-bar" role="img" aria-label={doaj ? fill(t.oaBar, { doaj: pctOa(doaj), other: Math.max(0, pctOa(oa) - pctOa(doaj)), closed: pctOa(known - oa) }) : fill(t.oaBarOnly, { oa: pctOa(oa), closed: pctOa(known - oa) })}>
              {doaj > 0 && <span style={{ width: `${pctOa(doaj)}%`, background: 'var(--posi-brand)' }} />}
              <span style={{ width: `${Math.max(0, pctOa(oa) - pctOa(doaj))}%`, background: doaj ? 'var(--posi-brand-line)' : 'var(--posi-brand)' }} />
              <span style={{ flex: 1, background: 'var(--posi-surface-sunken)' }} />
            </div>
            <ul className="glance__key">
              {/* The DOAJ share is left out while the directory carries no DOAJ status. */}
              <li><i style={{ background: 'var(--posi-brand)' }} />{doaj ? t.oaInDoaj : t.oaOpen}</li>
              {doaj > 0 && <li><i style={{ background: 'var(--posi-brand-line)' }} />{t.oaNotDoaj}</li>}
              <li><i style={{ background: 'var(--posi-surface-sunken)' }} />{t.notOa}</li>
            </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
