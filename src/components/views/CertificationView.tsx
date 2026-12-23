// Applying for certification (/certification/), in every language it is published in.
import Link from 'next/link'
import type { Metadata } from 'next'
import { getCoreCollection } from '@/lib/data'
import { PageHeader, SectionTitle, fmt } from '@/components/db'
import { CertificationApply } from '@/components/CertificationApply'
import type { Locale } from '@/i18n/config'
import { localizedHref, pageAlternates } from '@/i18n/alternates'
import { fill } from '@/i18n/format'
import { text as en } from '@/i18n/pages/en/CertificationView'
import { text as zhHans } from '@/i18n/pages/zh-Hans/CertificationView'
import { text as zhHant } from '@/i18n/pages/zh-Hant/CertificationView'
import { text as ko } from '@/i18n/pages/ko/CertificationView'
import { text as fr } from '@/i18n/pages/fr/CertificationView'
import { text as es } from '@/i18n/pages/es/CertificationView'
import { text as ja } from '@/i18n/pages/ja/CertificationView'

const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

/** PQF points of each factor, in the order of the `pqf` words. */
const PQF_POINTS = [25, 25, 20, 15, 10, 5]

export function certificationMetadata(locale: Locale): Metadata {
  const w = WORDS[locale]
  return { title: w.title, description: w.description, alternates: pageAlternates('/certification/', locale) }
}

export function CertificationView({ locale }: { locale: Locale }) {
  const w = WORDS[locale]
  const core = getCoreCollection().length
  return (
    <div className="wrap">
      <PageHeader tone="green" art="path" locale={locale} title={w.title} crumbs={[{ label: 'POSI', href: localizedHref(locale, '/') }, { label: w.crumb }]}>
        <p className="max-w-[68ch]">{fill(w.lead, { n: fmt(core, locale) })}</p>
      </PageHeader>

      <section aria-labelledby="tiers" className="tiers">
        <div>
          <h2 id="tiers" className="h2">{w.indexed}</h2>
          <p>{w.indexedNote}</p>
          <ul>{w.indexedItems.map(t => <li key={t}>{t}</li>)}</ul>
        </div>
        <div data-core="">
          <h2 className="h2">{w.core}</h2>
          <p>{w.coreNote}</p>
          <ul>{w.coreItems.map(t => <li key={t}>{t}</li>)}</ul>
        </div>
      </section>

      <div className="grid gap-16 lg:grid-cols-2 mb-20">
        <section aria-labelledby="eligibility">
          <SectionTitle id="eligibility">{w.eligibility}</SectionTitle>
          <ul className="lines">{w.eligible.map(e => <li key={e}>{e}</li>)}</ul>
          <h3 className="h3 mt-10">{w.notEligibleTitle}</h3>
          <ul className="lines mt-3" style={{ color: 'var(--muted)' }}>{w.notEligible.map(e => <li key={e}>{e}</li>)}</ul>
        </section>
        <section aria-labelledby="pqf">
          <SectionTitle id="pqf" aside={<Link href={localizedHref(locale, '/editorial-policy/#certification')} className="tlink">{w.fullMethod}</Link>}>{w.evaluated}</SectionTitle>
          <ol className="topics">
            {w.pqf.map((f, i) => (
              <li key={f}><span>{f}</span><b>{PQF_POINTS[i]}</b><i aria-hidden style={{ ['--v' as string]: `${PQF_POINTS[i]}%` }} /></li>
            ))}
            <li><span className="font-medium">{w.total}</span><b>100</b></li>
          </ol>
          <p className="mt-3 text-[14px]" style={{ color: 'var(--muted)' }}>{w.reassess}</p>
        </section>
      </div>

      <section aria-labelledby="process" className="mb-20">
        <SectionTitle id="process">{w.process}</SectionTitle>
        <ol className="steps">
          {w.steps.map(s => (
            <li key={s.verb}><h3 className="h3">{s.verb}</h3><p className="steps__time">{s.time}</p><p>{s.body}</p></li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="apply">
        <SectionTitle id="apply">{w.application}</SectionTitle>
        <CertificationApply />
      </section>
    </div>
  )
}
