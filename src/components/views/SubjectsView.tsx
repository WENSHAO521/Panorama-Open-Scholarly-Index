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

const CATS = psc.categories as { code: string; name: string; level: number; parent: string | null }[]

const en = {
  title: 'Subject categories',
  description: 'The POSI Subject Classification (PSC): six domains and 42 categories, with the number of indexed and ranked journals in each.',
  journals: 'Journals',
  lead: 'The POSI Subject Classification (PSC) {version} groups journals into {domains} domains and {cats} categories, following the OECD Fields of Research and Development. Journals are ranked within these categories. How journals are assigned is described in the ',
  methodology: 'methodology',
  leadEnd: '.',
  cols: { code: 'Code', category: 'Category', indexed: 'Indexed journals', ranked: 'Ranked', core: 'Core' },
  rankings: 'Rankings',
  other: 'Other groups',
  multi: 'Multidisciplinary',
  multiNote: 'General journals whose output spans several domains. Ranked across all journals, not by category.',
  unclassified: 'Not yet classified',
  unclassifiedNote: 'Journals without subject data, usually registered with Crossref only.',
}
const WORDS: Record<Locale, typeof en> = {
  en,
  'zh-Hans': {
    title: '学科类别',
    description: 'POSI 学科分类体系（PSC）：6 个学科大类、42 个学科类别，并列出各类别的收录期刊数与参与排名期刊数。',
    journals: '期刊',
    lead: 'POSI 学科分类体系（PSC）{version} 参照经济合作与发展组织（OECD）的研究与发展领域分类（FORD），将期刊划分为 {domains} 个学科大类和 {cats} 个学科类别。期刊在各自类别内参与排名。期刊的归类方法详见',
    methodology: '评价方法',
    leadEnd: '。',
    cols: { code: '代码', category: '学科类别', indexed: '收录期刊', ranked: '参与排名', core: '核心合集' },
    rankings: '排名',
    other: '其他分组',
    multi: '多学科',
    multiNote: '刊载内容横跨多个学科大类的综合性期刊。此类期刊在全部期刊范围内排名，不按类别排名。',
    unclassified: '尚未分类',
    unclassifiedNote: '暂无学科信息的期刊，通常仅在 Crossref 注册。',
  },
}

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
    <div className="wrap pb-12">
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
                        {!!n?.count && <b>{fmt(n.count)}</b>}
                        <small>
                          <span className="font-mono">{c.code}</span>
                          {!!n?.core && <> · {w.cols.core} {fmt(n.core)}</>}
                          {r > 0 && <> · <Link href={href(`/rankings/${c.code}/`)} className="tlink">{w.cols.ranked} {fmt(r)}</Link></>}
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
              <li key={code}><div><Link href={href(`/journals/subject/${code}/`)} className="hover:underline underline-offset-4">{name}</Link><b>{fmt(c.count)}</b><small>{note}</small></div></li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
