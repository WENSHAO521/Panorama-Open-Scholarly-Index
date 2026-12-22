'use client'

import Link from 'next/link'
import { resolveFullText } from '@/lib/fulltext/resolver'
import { LockOpen, Warning } from '@phosphor-icons/react/dist/ssr'
import { type Work, abstractOf, doiOf, pages, shortId, TYPE_LABEL } from '@/lib/openalex'
import { PUBLICATION_TYPE_ZH } from '@/i18n/publication-types'
import { recordHref, type IndexRecord } from '@/lib/records'
import { CollectionTag } from './db'
import { SaveToWorkspaceButton } from './SaveToWorkspaceButton'
import type { Locale } from '@/i18n/config'
import { useLocale } from '@/i18n/LocaleProvider'
import { localizedHref } from '@/i18n/alternates'
import { fill } from '@/i18n/format'

const en = {
  more: ', +{n} more', sep: ', ',
  openAccess: 'Open access', retracted: 'Retracted', untitled: 'Untitled', noSource: 'No source recorded',
  vol: 'Vol. {v}', no: 'No. {n}', pp: 'pp. {p}', fullText: 'Full text', cite: 'Cite',
  citationsTitle: 'Citations recorded in OpenAlex', citations: ' citations', journal: 'Journal',
  registry: 'From {source}', registryTitle: 'Record from {source}, searched alongside OpenAlex; not among OpenAlex’s results',
  registryCitations: 'Citations recorded in {source}',
  types: null as Record<string, string> | null,
}
const WORDS: Record<Locale, typeof en> = {
  en,
  'zh-Hans': {
    more: '等 {n} 人', sep: '，',
    openAccess: '开放获取', retracted: '已撤稿', untitled: '无题名', noSource: '未记录来源',
    vol: '第 {v} 卷', no: '第 {n} 期', pp: '第 {p} 页', fullText: '全文', cite: '引用',
    citationsTitle: 'OpenAlex 记录的被引次数', citations: ' 次被引', journal: '期刊',
    registry: '来自 {source}', registryTitle: '记录来自 {source}（与 OpenAlex 同步检索），不在 OpenAlex 的结果中',
    registryCitations: '{source} 记录的被引次数',
    types: PUBLICATION_TYPE_ZH,
  },
}

function Authors({ w, max = 6, t }: { w: Work; max?: number; t: typeof en }) {
  const names = w.authorships.map(a => a.author.display_name)
  if (!names.length) return null
  const shown = names.slice(0, max).join(', ')
  return <>{shown}{names.length > max && <span style={{ color: 'var(--posi-faint)' }}>{fill(t.more, { n: names.length - max })}</span>}</>
}

export function WorkItem({ w, expand, posi }: { w: Work; expand: boolean; posi: IndexRecord | null }) {
  const locale = useLocale()
  const t = WORDS[locale]
  const href = (p: string) => localizedHref(locale, p)
  const src = w.primary_location?.source
  const doi = doiOf(w)
  const fullText = resolveFullText(w)[0]
  const pg = pages(w)
  const abs = expand ? abstractOf(w) : null
  const vol = [w.biblio?.volume && fill(t.vol, { v: w.biblio.volume }), w.biblio?.issue && fill(t.no, { n: w.biblio.issue }), pg && fill(t.pp, { p: pg })].filter(Boolean).join(t.sep)

  return (
    <li className="entry entry--work">
      <div className="min-w-0">
        <h3>
          {/^(europepmc|semanticscholar):/.test(w.id)
            ? w.primary_location?.landing_page_url
              ? <a href={w.primary_location.landing_page_url} target="_blank" rel="noopener noreferrer">{w.title || t.untitled}</a>
              : w.title || t.untitled
            : <Link href={href(`/work/?id=${shortId(w)}`)}>{w.title || t.untitled}</Link>}
        </h3>
        <p className="mt-2 text-[16px] leading-relaxed" style={{ color: 'var(--ink-2)' }}><Authors w={w} t={t} /></p>
        <p className="mt-1 text-[15px] leading-relaxed" style={{ color: 'var(--muted)' }}>
          {src ? <>
            {posi || src.id
              ? <Link href={href(posi ? recordHref(posi) : `/journal/?id=${src.id.replace('https://openalex.org/', '')}`)} className="name">{src.display_name}</Link>
              : <span style={{ color: 'var(--ink)' }}>{src.display_name}</span>}
            {src.host_organization_name && <>{t.sep}{src.host_organization_name}</>}
          </> : t.noSource}
          {vol && <>{locale === 'en' ? '. ' : '。'}{vol}</>}
        </p>
        <p className="entry__meta mt-1">
          {w.type && <span>{t.types?.[w.type] ?? TYPE_LABEL[w.type] ?? w.type}</span>}
          {w.publication_date && <time dateTime={w.publication_date}>{w.publication_date}</time>}
          {w.open_access?.is_oa && <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--posi-success)' }}><LockOpen className="h-4 w-4" /> {t.openAccess}</span>}
          {w.is_retracted && <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--posi-danger)' }}><Warning className="h-4 w-4" /> {t.retracted}</span>}
          {w.registry && <span title={fill(t.registryTitle, { source: w.registry })}>{fill(t.registry, { source: w.registry })}</span>}
          {posi?.k === 'core' && <span className="inline-flex items-center gap-1.5">{t.journal} <CollectionTag k="core" locale={locale} /></span>}
        </p>
        {abs && <p className="mt-4 text-[16px] leading-relaxed max-w-[80ch] line-clamp-3" style={{ color: 'var(--ink-2)' }}>{abs}</p>}
        <div className="entry__acts mt-3">
          {fullText && <a href={fullText.url} target="_blank" rel="noopener noreferrer" className="tlink">{t.fullText}</a>}
          {doi && <Link href={href(`/cite/?doi=${encodeURIComponent(doi)}`)} prefetch={false} className="tlink">{t.cite}</Link>}
          {doi && <a href={`https://doi.org/${doi}`} target="_blank" rel="noopener noreferrer" className="tlink break-all">{doi}</a>}
          <SaveToWorkspaceButton work={w} />
        </div>
      </div>
      <p className="entry__figure" title={w.registry ? fill(t.registryCitations, { source: w.registry }) : t.citationsTitle}>
        {w.cited_by_count.toLocaleString('en-US')}<small>{t.citations.trim()}</small>
      </p>
    </li>
  )
}
