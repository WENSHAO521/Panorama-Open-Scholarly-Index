'use client'

import { useEffect, useState } from 'react'
import { arxivNativeLink, biomedicalLookupId, discoverBiomedicalFullText, discoverFullText, mergeFullTextLinks, normalizeLookupDoi, type ProviderResult, type PublicationIds } from '@/lib/fulltext/providers'
import { discoverPublisherManifest } from '@/lib/fulltext/publisher-manifest'
import { LICENSE_ZH } from '@/i18n/openalex-zh-Hans'
import type { Locale } from '@/i18n/config'
import { licenseLabel, linkNames, resolveFullText, type FullTextRecord } from '@/lib/fulltext/resolver'
import { discoverIntegrityNotices, type IntegrityNotice } from '@/lib/fulltext/integrity'

const words = {
  en: { title: 'Full-text sources', pdf: 'Open PDF', read: 'Read full text', none: 'No open full-text link found in the available metadata. Check the publisher or your library.', note: 'Access is reported by metadata providers and has not been independently verified.', version: 'Version', license: 'Licence', oa: 'OA route', versions: { publishedVersion: 'Published version', acceptedVersion: 'Accepted manuscript', submittedVersion: 'Submitted manuscript' }, oaStatuses: { gold: 'Gold OA', hybrid: 'Hybrid OA', green: 'Green OA', bronze: 'Bronze OA (free to read, no open licence reported)', diamond: 'Diamond OA' }, integrity: 'Post-publication updates', integrityNote: 'Recorded by Crossref (publisher deposits and Retraction Watch data). No notice here does not guarantee none exists.', integrityNone: 'No post-publication update notices recorded by Crossref.', integrityUnavailable: 'Crossref could not be checked just now; update status is unknown.', notices: { retraction: 'Retraction', withdrawal: 'Withdrawal', expression_of_concern: 'Expression of concern', correction: 'Correction', erratum: 'Erratum', corrigendum: 'Corrigendum', addendum: 'Addendum', new_version: 'New version', reinstatement: 'Reinstatement' } },
  'zh-Hans': { title: '全文来源', pdf: '打开 PDF', read: '阅读全文', none: '现有元数据中未找到开放全文链接，请访问出版商网站或通过图书馆获取。', note: '获取状态由元数据来源报告，尚未经过独立验证。', version: '版本', license: '许可协议', oa: '开放获取类型', versions: { publishedVersion: '正式出版版', acceptedVersion: '作者接受稿', submittedVersion: '投稿稿' }, oaStatuses: { gold: '金色开放获取', hybrid: '混合开放获取', green: '绿色开放获取', bronze: '青铜开放获取（可免费阅读，未报告开放许可）', diamond: '钻石开放获取' }, integrity: '出版后更新', integrityNote: '由 Crossref 记录（出版商存缴与 Retraction Watch 数据）。此处无通知不保证不存在通知。', integrityNone: 'Crossref 未记录出版后更新通知。', integrityUnavailable: '暂时无法检索 Crossref，更新状态未知。', notices: { retraction: '撤稿', withdrawal: '撤回', expression_of_concern: '关注声明', correction: '更正', erratum: '勘误', corrigendum: '更正', addendum: '补遗', new_version: '新版本', reinstatement: '恢复' } },
} satisfies Record<Locale, { title: string; pdf: string; read: string; none: string; note: string; version: string; license: string; oa: string; versions: Record<string, string>; oaStatuses: Record<string, string>; integrity: string; integrityNote: string; integrityNone: string; integrityUnavailable: string; notices: Record<string, string> }>

export function FullTextSources({ work, locale }: { work: FullTextRecord & { doi?: string | null; ids?: PublicationIds | null }; locale: Locale }) {
  const doi = normalizeLookupDoi(work.doi)
  const biomedical = doi ? null : biomedicalLookupId(work.ids)
  const key = doi ?? biomedical
  const [retry, setRetry] = useState(0)
  const [lookup, setLookup] = useState<{ key: string; retry: number; results: ProviderResult[]; complete: boolean } | null>(null)
  useEffect(() => {
    if (!key) return
    let active = true
    const publish = (result: ProviderResult) => {
      if (!active) return
      setLookup(previous => {
        const existing = previous?.key === key ? previous.results : []
        return { key, retry, complete: false, results: [...existing.filter(r => r.provider !== result.provider), result] }
      })
    }
    const request = doi ? discoverFullText(doi, retry > 0, publish) : discoverBiomedicalFullText(biomedical, retry > 0)
    const publisher = doi?.startsWith('10.63802/')
      ? discoverPublisherManifest(doi).then(result => { publish(result); return [result] })
      : Promise.resolve([])
    Promise.all([request, publisher]).then(groups => {
      if (active) setLookup({ key, retry, results: groups.flat(), complete: true })
    })
    return () => { active = false }
  }, [key, doi, biomedical, retry])
  const [notices, setNotices] = useState<{ doi: string; items: IntegrityNotice[] | null } | null>(null)
  useEffect(() => {
    if (!doi) return
    let active = true
    discoverIntegrityNotices(doi).then(items => { if (active) setNotices({ doi, items }) })
    return () => { active = false }
  }, [doi])
  const results = lookup?.key === key ? lookup?.results : undefined
  const loading = !!key && (!results || lookup?.retry !== retry || !lookup?.complete)
  const arxiv = arxivNativeLink(doi)[0]
  const links = mergeFullTextLinks(resolveFullText(work), ...(results ?? []).map(r => r.links))
  const t = words[locale]
  const unavailable = results?.filter(r => r.status === 'unavailable') ?? []
  const incomplete = unavailable.length > 0
  const noLinksMessage = !key
    ? (locale === 'en' ? 'No open full-text link in this record. A DOI, PMID or PMCID is needed for additional automatic lookup.' : '该记录暂无开放全文链接。进一步自动检索需要 DOI、PMID 或 PMCID。')
    : incomplete
      ? (locale === 'en' ? 'No open full-text link found so far. Some sources could not be checked; access remains uncertain.' : '暂未找到开放全文链接。部分来源未能完成检索，全文获取状态尚不确定。')
      : t.none
  const versions: Record<string, string> = t.versions
  const colon = locale === 'en' ? ': ' : '：'
  const oaStatuses: Record<string, string> = t.oaStatuses
  const noticeLabels: Record<string, string> = t.notices
  return (
    <section className="mt-14" aria-labelledby="full-text-sources">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="full-text-sources" className="h2">{t.title}</h2>
        {!!links.length && <span className="tag">{locale === 'en' ? `${links.length} reported ${links.length === 1 ? 'link' : 'links'}` : `已发现 ${links.length} 个来源链接`}</span>}
      </div>
      {key && <p className="mt-2 text-[14px]" style={{ color: 'var(--muted)' }}>{locale === 'en' ? 'Additional sources are searched automatically using this publication’s identifier. The browser sends it to external metadata services.' : '系统使用本文献标识符自动检索其他来源，浏览器会将该标识符发送至外部元数据服务。'}</p>}
      {loading && <p role="status" className="mt-2 text-[15px]" style={{ color: 'var(--muted)' }}>{locale === 'en' ? 'Searching additional open-access sources…' : '正在检索其他开放获取来源…'}</p>}
      {links.length ? <>
        <ul className="fulltext">
          {links.map(link => (
            <li key={link.url}>
              <a href={link.url} target="_blank" rel="noopener noreferrer" className="btn btn-sm" aria-label={`${link.format === 'pdf' ? t.pdf : t.read} — ${(link.sources ?? [link.source]).join(', ')} (${new URL(link.url).hostname})`}>{link.format === 'pdf' ? t.pdf : t.read}</a>
              <span>
                <span className="block font-medium" style={{ color: 'var(--ink)' }}>{linkNames(link).places.join(' · ')}</span>
                <span className="break-all">{new URL(link.url).hostname}</span>
                {link.version && <> · {t.version}{colon}{versions[link.version] ?? link.version}</>}
                {link.license && <> · {t.license}{colon}{(locale === 'zh-Hans' ? LICENSE_ZH[link.license] : undefined) ?? licenseLabel(link.license)}</>}
                {!!linkNames(link).reporters.length && <> · {locale === 'en' ? 'Reported by' : '数据来源'}{colon}{linkNames(link).reporters.join(locale === 'en' ? ', ' : '、')}</>}
                {link.oaStatus && <> · {t.oa}{colon}{oaStatuses[link.oaStatus] ?? link.oaStatus}</>}
                {link.conflicts?.includes('oaStatus') && <> · {locale === 'en' ? 'Sources disagree on the OA route' : '各来源对开放获取类型的记录不一致'}</>}
                {link.conflicts?.includes('license') && <> · {locale === 'en' ? 'Sources disagree on the licence' : '各来源对许可协议的记录不一致'}</>}
                {link.conflicts?.includes('version') && <> · {locale === 'en' ? 'Sources disagree on the version' : '各来源对版本的记录不一致'}</>}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[15px]" style={{ color: 'var(--muted)' }}>{t.note}</p>
      </> : !loading && <p className="mt-2 text-[15px]" style={{ color: 'var(--muted)' }}>{noLinksMessage}</p>}
      {notices?.doi === doi && <div className="callout mt-6" role="note">
        <h3 className="h3">{t.integrity}</h3>
        {notices.items === null
          ? <p className="mt-1 text-[15px]" style={{ color: 'var(--muted)' }}>{t.integrityUnavailable}</p>
          : notices.items.length === 0
            ? <p className="mt-1 text-[15px]" style={{ color: 'var(--muted)' }}>{t.integrityNone}</p>
            : <ul className="mt-1 space-y-1 text-[15px]" style={{ color: 'var(--muted)' }}>
          {notices.items.map((n, i) => <li key={i}>
            <strong style={{ color: 'var(--ink)' }}>{noticeLabels[n.type] ?? n.type}</strong>
            {n.date && <> · {n.date}</>}
            {n.source && <> · {n.source === 'retraction-watch' ? 'Retraction Watch' : locale === 'en' ? 'Publisher' : '出版商'}</>}
            {n.noticeDoi && <> · <a className="tlink" href={'https://doi.org/' + n.noticeDoi} target="_blank" rel="noopener noreferrer">{n.noticeDoi}</a></>}
          </li>)}
        </ul>}
        <p className="mt-1 text-[14px]" style={{ color: 'var(--muted)' }}>{t.integrityNote}</p>
      </div>}
      {arxiv && !links.some(link => link.url === arxiv.url) && <p className="mt-3 text-[15px]" style={{ color: 'var(--muted)' }}>
        <a className="tlink" href={arxiv.url} target="_blank" rel="noopener noreferrer">{locale === 'en' ? 'View arXiv record' : '查看 arXiv 记录'}</a>{' · '}{locale === 'en' ? 'Identifier-derived link; availability not checked.' : '根据标识符生成的链接，尚未验证可用性。'}
      </p>}
      {!!results?.length && <details className="mt-3 text-[15px]" style={{ color: 'var(--muted)' }}>
        <summary className="cursor-pointer">{locale === 'en' ? 'Search source status' : '检索来源状态'}</summary>
        <dl className="mt-2 grid gap-y-1">
          {results.map(r => <div key={r.provider} className="flex flex-wrap justify-between gap-x-3">
            <dt>{r.provider}</dt>
            <dd>{r.status === 'found' ? (locale === 'en' ? 'Links found' : '找到链接') : r.status === 'no-match' ? (locale === 'en' ? 'No matching open link' : '无匹配开放链接') : (locale === 'en' ? 'Unavailable' : '暂不可用')}</dd>
          </div>)}
        </dl>
      </details>}
      {incomplete && <div className="mt-2 flex flex-wrap items-center gap-2 text-[15px]" style={{ color: 'var(--muted)' }}>
        <p role="status">{locale === 'en' ? 'Some sources could not be reached: ' : '部分来源暂时无法访问：'}{unavailable.map(r => r.provider).join(locale === 'en' ? ', ' : '、')}</p>
        <button type="button" disabled={loading} className="btn btn-sm" onClick={() => setRetry(n => n + 1)}>{locale === 'en' ? 'Retry unavailable sources' : '重试不可用来源'}</button>
      </div>}
    </section>
  )
}
