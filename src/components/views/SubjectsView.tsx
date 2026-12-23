// The PSC subject categories (/subjects/), in every language it is published in.
import Link from 'next/link'
import type { Metadata } from 'next'
import psc from '@/lib/psc-v1.0.snapshot.json'
import { getDirectoryCategories } from '@/lib/global-journals'
import { getCategories } from '@/lib/rankings'
import { PageHeader, fmt } from '@/components/db'
import { DOMAIN_COLOR } from '@/components/SubjectGrid'
import type { Locale } from '@/i18n/config'
import { localizedHref, pageAlternates } from '@/i18n/alternates'
import { fill, subjectName } from '@/i18n/format'
import { text as en } from '@/i18n/pages/en/SubjectsView'
import { text as zhHans } from '@/i18n/pages/zh-Hans/SubjectsView'
import { text as zhHant } from '@/i18n/pages/zh-Hant/SubjectsView'
import { text as ko } from '@/i18n/pages/ko/SubjectsView'
import { text as fr } from '@/i18n/pages/fr/SubjectsView'
import { text as es } from '@/i18n/pages/es/SubjectsView'
import { text as ja } from '@/i18n/pages/ja/SubjectsView'

const CATS = psc.categories as { code: string; name: string; level: number; parent: string | null }[]

const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function subjectsMetadata(locale: Locale): Metadata {
  const w = WORDS[locale]
  return { title: w.title, description: w.description, alternates: pageAlternates('/subjects/', locale) }
}

export function SubjectsView({ locale }: { locale: Locale }) {
  const w = WORDS[locale]
  const href = (p: string) => localizedHref(locale, p)
  const dir = new Map(getDirectoryCategories().map(c => [c.code, c]))
  const ranked = new Map(getCategories().map(c => [c.code, c.ranked]))
  const domains = CATS.filter(c => c.level === 1)
  const multi = dir.get('multidisciplinary')
  const unclassified = dir.get('unclassified')

  return (
    <div className="wrap">
      <PageHeader tone="sand" art="tiles" locale={locale} title={w.title} crumbs={[{ label: 'POSI', href: href('/') }, { label: w.journals, href: href('/journals/') }, { label: w.title }]}>
        <p>
          {fill(w.lead, { version: psc.version, domains: domains.length, cats: CATS.filter(c => c.level === 2).length })}
          <Link href={href('/methodology/#subjects')} className="tlink">{w.methodology}</Link>{w.leadEnd}
        </p>
      </PageHeader>

      <div className="domains">
        {domains.map(d => {
          const cats = CATS.filter(c => c.parent === d.code)
          const max = Math.max(1, ...cats.map(c => dir.get(c.code)?.count ?? 0))
          return (
            <section key={d.code} aria-labelledby={`d-${d.code}`} className="domain" style={{ ['--c' as string]: DOMAIN_COLOR[d.code] }}>
              <h2 id={`d-${d.code}`}><i aria-hidden /><span>{subjectName(locale, d.code, d.name)}</span></h2>
              <ul>
                {cats.map(c => {
                  const n = dir.get(c.code)
                  const r = ranked.get(c.code) ?? 0
                  const name = subjectName(locale, c.code, c.name)
                  return (
                    <li key={c.code}>
                      <div>
                        {n?.count
                          ? <Link href={href(`/journals/subject/${c.code}/`)} className="hover:underline underline-offset-4">{name}</Link>
                          : <span style={{ color: 'var(--muted)' }}>{name}</span>}
                        {!!n?.count && <b>{fmt(n.count, locale)}</b>}
                        <small>
                          <span className="font-mono">{c.code}</span>
                          {!!n?.core && <> · {w.cols.core} {fmt(n.core, locale)}</>}
                          {r > 0 && <> · <Link href={href(`/rankings/${c.code}/`)} className="tlink">{w.cols.ranked} {fmt(r, locale)}</Link></>}
                        </small>
                        {!!n?.count && <u style={{ ['--v' as string]: `${(n.count / max) * 100}%` }} />}
                      </div>
                    </li>
                  )
                })}
              </ul>
            </section>
          )
        })}

        <section aria-labelledby="other" className="domain" style={{ ['--c' as string]: DOMAIN_COLOR.P0 }}>
          <h2 id="other"><i aria-hidden /><span>{w.other}</span></h2>
          <ul>
            {([[multi, 'multidisciplinary', w.multi, w.multiNote], [unclassified, 'unclassified', w.unclassified, w.unclassifiedNote]] as const).map(([c, code, name, note]) => c && (
              <li key={code}><div><Link href={href(`/journals/subject/${code}/`)} className="hover:underline underline-offset-4">{name}</Link><b>{fmt(c.count, locale)}</b><small>{note}</small></div></li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
