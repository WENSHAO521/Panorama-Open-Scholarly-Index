// Small presentational primitives shared by the database pages.
// Server-safe (no hooks) so both server and client components can use them.

import Link from 'next/link'
import { PageLink } from '@/components/PageLink'
import { COLLECTIONS, VERIFICATION, FRESHNESS, type Collection, type Verification, type Freshness } from '@/lib/records'
import { BASIS, type Basis } from '@/lib/schema'
import { PageArt, type ArtKind } from './PageArt'
import type { Locale } from '@/i18n/config'
import { BASIS_ZH, FRESHNESS_ZH, VERIFICATION_ZH } from '@/i18n/records-zh-Hans'

export function VerificationPill({ v, withLabel = true, locale = 'en' }: { v: Verification; withLabel?: boolean; locale?: Locale }) {
  const m = locale === 'zh-Hans' ? { ...VERIFICATION[v], ...VERIFICATION_ZH[v] } : VERIFICATION[v]
  return (
    <span className="tag" title={m.rule}>
      <span aria-hidden className="tag-dot" style={{ background: m.color }} />
      {withLabel ? m.label : v}
    </span>
  )
}

/** Public tier chip: Core (certified) or Indexed. */
export function CollectionTag({ k, locale = 'en' }: { k: Collection; locale?: Locale }) {
  const core = k === 'core'
  return (
    <span
      className={core ? 'tag tag--brand' : 'tag'}
      title={COLLECTIONS[k].description}
    >
      {locale === 'zh-Hans' ? (core ? '核心合集' : '已收录') : core ? 'Core' : 'Indexed'}
    </span>
  )
}

export function FreshnessTag({ f, locale = 'en' }: { f: Freshness; locale?: Locale }) {
  const m = locale === 'zh-Hans' ? { ...FRESHNESS[f], ...FRESHNESS_ZH[f] } : FRESHNESS[f]
  return (
    <span className="tag" title={m.rule}>
      <span aria-hidden className="tag-dot" style={{ background: m.color }} />
      {m.label}
    </span>
  )
}

export function BasisTag({ b, locale = 'en' }: { b: Basis; locale?: Locale }) {
  return (
    <span
      className="tag"
      title={locale === 'zh-Hans' ? BASIS_ZH[b].description : BASIS[b].description}
    >
      {locale === 'zh-Hans' ? BASIS_ZH[b].label : BASIS[b].label}
    </span>
  )
}

export type BandTone = 'sand' | 'blue' | 'red' | 'green' | 'gold' | 'olive'

/** The page's opening. With a tone it is a full-width band of colour with a drawing on it; without, plain type (documents). */
export function PageHeader({
  title, children, crumbs, actions, tone, art, float, locale = 'en',
}: {
  /** The page's language, for the breadcrumb's label; crumb addresses are given already localised. */
  locale?: Locale
  title: React.ReactNode
  children?: React.ReactNode
  crumbs?: { label: string; href?: string }[]
  actions?: React.ReactNode
  tone?: BandTone
  art?: ArtKind
  /** Leaves room at the foot for a search field (.float-search) that straddles the band's edge. */
  float?: boolean
}) {
  return (
    <header className={tone ? 'band' : 'opening'} data-tone={tone} data-float={float || undefined}>
      <div className="band__text">
        {crumbs && (
          <nav aria-label={locale === 'zh-Hans' ? '面包屑导航' : 'Breadcrumb'} className="crumbs">
            {crumbs.map((c, i) => c.href ? <PageLink key={i} href={c.href}>{c.label}</PageLink> : <span key={i}>{c.label}</span>)}
          </nav>
        )}
        <h1>{title}</h1>
        {children && <div className="band__lead">{children}</div>}
        {actions && <div className="band__actions">{actions}</div>}
      </div>
      {art && <PageArt kind={art} />}
    </header>
  )
}

// Numbered in-page contents for long documentation pages; ids match the page's h2 anchors.
export function OnThisPage({ items, locale = 'en' }: { items: [id: string, label: string][]; locale?: Locale }) {
  return (
    <nav aria-label={locale === 'zh-Hans' ? '本页目录' : 'On this page'} className="contents-list">
      <ol>{items.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ol>
    </nav>
  )
}

export function SectionTitle({ id, children, aside }: { id?: string; children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <div className="section-title">
      <h2 id={id}>{children}</h2>
      {aside && <div>{aside}</div>}
    </div>
  )
}

/** Headline figures in display type, side by side. */
export function Figures({ items }: { items: { label: string; value: React.ReactNode; href?: string }[] }) {
  return (
    <dl className="figures">
      {items.map(({ label, value, href }) => (
        <div key={label}><dt>{label}</dt><dd>{href ? <Link href={href}>{value}</Link> : value}</dd></div>
      ))}
    </dl>
  )
}

export function Note({ tone = 'info', children }: { tone?: 'info' | 'warn' | 'ok'; children: React.ReactNode }) {
  return <div className={`callout${tone === 'info' ? '' : ` callout--${tone}`}`}>{children}</div>
}

export function fmt(n: number | null | undefined): string {
  return n === null || n === undefined ? '-' : n.toLocaleString('en-US')
}
