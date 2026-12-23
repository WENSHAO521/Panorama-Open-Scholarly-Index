// Logos and journal marks (/logos/), in every language the page is published in.
import { readFileSync } from 'fs'
import { join } from 'path'
import Link from 'next/link'
import type { Metadata } from 'next'
import { getCoreCollection } from '@/lib/data'
import { LogoEmbed, type MarkFile } from '@/components/LogoEmbed'
import { PageHeader, SectionTitle } from '@/components/db'
import type { Locale } from '@/i18n/config'
import { localizedHref, pageAlternates } from '@/i18n/alternates'
import { text as en } from '@/i18n/pages/en/LogosView'
import { text as zhHans } from '@/i18n/pages/zh-Hans/LogosView'
import { text as zhHant } from '@/i18n/pages/zh-Hant/LogosView'
import { text as ko } from '@/i18n/pages/ko/LogosView'
import { text as fr } from '@/i18n/pages/fr/LogosView'
import { text as es } from '@/i18n/pages/es/LogosView'
import { text as ja } from '@/i18n/pages/ja/LogosView'

// The page's words. The marks themselves, their alt text and the embed code stay in English (they appear on the
// journals' own websites).
const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function logosMetadata(locale: Locale): Metadata {
  const w = WORDS[locale]
  return { title: w.title, description: w.description, alternates: pageAlternates('/logos/', locale) }
}

// Sizes read from the files themselves (scripts/build-logos.mjs writes them).
function size(file: string): { width: number; height: number } {
  const svg = readFileSync(join(process.cwd(), 'public/logos', file), 'utf-8')
  const m = svg.match(/width="([\d.]+)" height="([\d.]+)"/)
  return { width: Math.round(Number(m?.[1] ?? 0)), height: Math.round(Number(m?.[2] ?? 0)) }
}
type Style = keyof typeof en.style
const mk = (file: string, label: Style) => ({ file, label, ...size(file) })

const INDEXED = [
  mk('posi-indexed.svg', 'hl'),
  mk('posi-indexed-dark.svg', 'hd'),
  mk('posi-indexed-stacked.svg', 'sl'),
  mk('posi-indexed-stacked-dark.svg', 'sd'),
  mk('posi-indexed-mono.svg', 'mono'),
]
const CORE = [
  mk('posi-core.svg', 'hl'),
  mk('posi-core-dark.svg', 'hd'),
  mk('posi-core-stacked.svg', 'sl'),
  mk('posi-core-stacked-dark.svg', 'sd'),
  mk('posi-core-mono.svg', 'mono'),
]
const LOGOS = [
  mk('posi-logo.svg', 'logo'),
  mk('posi-logo-white.svg', 'logoWhite'),
  mk('posi-mark.svg', 'mark'),
]

/** The marks with their style named in the language. */
const named = (marks: typeof INDEXED, w: typeof en): MarkFile[] => marks.map(m => ({ ...m, label: w.style[m.label] }))

function Gallery({ marks }: { marks: MarkFile[] }) {
  return (
    <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2">
      {marks.map(m => (
        <li key={m.file} className="min-w-0">
          <div className="flex items-center justify-center rounded-[20px] p-6" style={{ background: /dark|white/.test(m.file) ? '#26251e' : 'var(--surface)', minHeight: 190 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/logos/${m.file}`} alt="" width={m.width} height={m.height} style={{ maxWidth: '100%', height: 'auto' }} />
          </div>
          <div className="flex items-center justify-between gap-3 pt-3 text-[15px]">
            <span style={{ color: 'var(--ink)' }}>{m.label}</span>
            <span className="flex gap-3">
              <a href={`/logos/${m.file}`} download className="tlink">SVG</a>
              <a href={`/logos/${m.file.replace(/\.svg$/, '.png')}`} download className="tlink">PNG</a>
            </span>
          </div>
        </li>
      ))}
    </ul>
  )
}

export function LogosView({ locale }: { locale: Locale }) {
  const w = WORDS[locale]
  const href = (p: string) => localizedHref(locale, p)
  const core = getCoreCollection().map(j => ({ code: j.journal_code, title: j.title })).sort((a, b) => a.title.localeCompare(b.title))
  return (
    <div className="wrap">
      <PageHeader tone="green" art="marks" locale={locale} title={w.title} crumbs={[{ label: 'POSI', href: href('/') }, { label: w.title }]}>
        <p className="max-w-[68ch]">{w.lead}</p>
      </PageHeader>

      <div className="space-y-20">
        <section aria-labelledby="which">
          <SectionTitle id="which">{w.which}</SectionTitle>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="box p-8">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logos/posi-indexed.svg" alt="Indexed in the Panorama Open Scholarly Index" width={INDEXED[0].width} height={INDEXED[0].height} style={{ maxWidth: '100%', height: 'auto' }} />
              <h3 className="h3 mt-6">{w.indexed}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed" style={{ color: 'var(--ink-2)' }}>
                {w.indexedBody}<Link href={href('/journals/')} className="tlink">{w.findJournal}</Link>{w.end}
              </p>
            </div>
            <div className="box p-8">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logos/posi-core.svg" alt="Panorama Open Scholarly Index Core Collection" width={CORE[0].width} height={CORE[0].height} style={{ maxWidth: '100%', height: 'auto' }} />
              <h3 className="h3 mt-6">{w.core}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed" style={{ color: 'var(--ink-2)' }}>
                {w.coreBodyA}<Link href={href('/core-collection/')} className="tlink">{w.coreLink}</Link>{w.coreBodyB}
                <Link href={href('/certification/')} className="tlink">{w.apply}</Link>{w.end}
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="embed">
          <SectionTitle id="embed">{w.embed}</SectionTitle>
          <p className="text-[15px] mb-4 max-w-[70ch]" style={{ color: 'var(--muted)' }}>
            {w.embedLead}
          </p>
          <LogoEmbed core={core} indexedMarks={named(INDEXED, w)} coreMarks={named(CORE, w)} />
        </section>

        <section aria-labelledby="indexed-files">
          <SectionTitle id="indexed-files">{w.indexed}</SectionTitle>
          <Gallery marks={named(INDEXED, w)} />
        </section>

        <section aria-labelledby="core-files">
          <SectionTitle id="core-files">{w.core}</SectionTitle>
          <Gallery marks={named(CORE, w)} />
        </section>

        <section aria-labelledby="rules" className="max-w-[820px]">
          <SectionTitle id="rules">{w.rules}</SectionTitle>
          <ul className="lines">
            {w.ruleItems.map(r => <li key={r}>{r}</li>)}
            <li>{w.reportA}<Link href={href('/contact/')} className="tlink">{w.contact}</Link>{w.reportB}</li>
          </ul>
        </section>

        <section aria-labelledby="logo">
          <SectionTitle id="logo">{w.logo}</SectionTitle>
          <p className="text-[15px] mb-4 max-w-[70ch]" style={{ color: 'var(--muted)' }}>
            {w.logoLead}
          </p>
          <Gallery marks={named(LOGOS, w)} />
        </section>
      </div>
    </div>
  )
}
