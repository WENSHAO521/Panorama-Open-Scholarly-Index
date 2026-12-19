'use client'

import { useEffect, useState } from 'react'
import { arxivNativeLink, biomedicalLookupId, discoverBiomedicalFullText, discoverFullText, mergeFullTextLinks, normalizeLookupDoi, type ProviderResult, type PublicationIds } from '@/lib/fulltext/providers'
import { discoverPublisherManifest } from '@/lib/fulltext/publisher-manifest'
import type { Locale } from '@/i18n/config'
import { resolveFullText, type FullTextRecord } from '@/lib/fulltext/resolver'

const words = {
  en: { title: 'Full-text sources', pdf: 'Open PDF', read: 'Read full text', none: 'No open full-text link found in the available metadata. Check the publisher or your library.', note: 'Access is reported by metadata providers and has not been independently verified.', version: 'Version', license: 'Licence', versions: { publishedVersion: 'Published version', acceptedVersion: 'Accepted manuscript', submittedVersion: 'Submitted manuscript' } },
  'zh-Hans': { title: '全文来源', pdf: '打开 PDF', read: '阅读全文', none: '现有元数据中未找到开放全文链接，请访问出版商网站或通过图书馆获取。', note: '获取状态由元数据来源报告，尚未经过独立验证。', version: '版本', license: '许可协议', versions: { publishedVersion: '正式出版版', acceptedVersion: '作者接受稿', submittedVersion: '投稿稿' } },
} satisfies Record<Locale, { title: string; pdf: string; read: string; none: string; note: string; version: string; license: string; versions: Record<string, string> }>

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
  return (
    <section className="mt-6 panel p-4" aria-labelledby="full-text-sources">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="full-text-sources" className="font-medium">{t.title}</h2>
        {!!links.length && <span className="chip" style={{ color: 'var(--muted)' }}>{locale === 'en' ? `${links.length} reported ${links.length === 1 ? 'link' : 'links'}` : `已发现 ${links.length} 个来源链接`}</span>}
      </div>
      {key && <p className="mt-2 text-[12px]" style={{ color: 'var(--muted)' }}>{locale === 'en' ? 'Additional sources are searched automatically using this publication’s identifier. Your browser sends it to external metadata services.' : '系统使用本文献标识符自动检索其他来源，浏览器会将该标识符发送至外部元数据服务。'}</p>}
      {loading && <p role="status" className="mt-2 text-[13px]" style={{ color: 'var(--muted)' }}>{locale === 'en' ? 'Searching additional open-access sources…' : '正在检索其他开放获取来源…'}</p>}
      {links.length ? <>
        <ul className="mt-3 space-y-3">
          {links.map(link => (
            <li key={link.url} className="flex flex-wrap items-start gap-x-3 gap-y-1">
              <a href={link.url} target="_blank" rel="noopener noreferrer" className="btn btn-sm" aria-label={`${link.format === 'pdf' ? t.pdf : t.read} — ${(link.sources ?? [link.source]).join(', ')} (${new URL(link.url).hostname})`}>{link.format === 'pdf' ? t.pdf : t.read}</a>
              <span className="text-[13px] break-words min-w-0 flex-1 basis-40" style={{ color: 'var(--muted)' }}>
                <span className="block font-medium" style={{ color: 'var(--ink)' }}>{(link.sources ?? [link.source]).join(' · ')}</span>
                <span className="block break-all">{new URL(link.url).hostname}</span>
                {link.version && <> · {t.version}: {versions[link.version] ?? link.version}</>}
                {link.license && <> · {t.license}: {link.license}</>}
                {link.conflicts?.includes('license') && <> · {locale === 'en' ? 'Conflicting licence reports' : '许可协议来源存在冲突'}</>}
                {link.conflicts?.includes('version') && <> · {locale === 'en' ? 'Conflicting version reports' : '版本来源存在冲突'}</>}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[13px]" style={{ color: 'var(--muted)' }}>{t.note}</p>
      </> : !loading && <p className="mt-2 text-[13px]" style={{ color: 'var(--muted)' }}>{noLinksMessage}</p>}
      {arxiv && !links.some(link => link.url === arxiv.url) && <p className="mt-3 text-[13px]" style={{ color: 'var(--muted)' }}>
        <a className="link" href={arxiv.url} target="_blank" rel="noopener noreferrer">{locale === 'en' ? 'View arXiv record' : '查看 arXiv 记录'}</a>{' · '}{locale === 'en' ? 'Identifier-derived link; availability not checked.' : '根据标识符生成的链接，尚未验证可用性。'}
      </p>}
      {!!results?.length && <details className="mt-3 text-[13px]" style={{ color: 'var(--muted)' }}>
        <summary className="cursor-pointer">{locale === 'en' ? 'Search source status' : '检索来源状态'}</summary>
        <dl className="mt-2 grid gap-y-1">
          {results.map(r => <div key={r.provider} className="flex flex-wrap justify-between gap-x-3">
            <dt>{r.provider}</dt>
            <dd>{r.status === 'found' ? (locale === 'en' ? 'Links found' : '找到链接') : r.status === 'no-match' ? (locale === 'en' ? 'No matching open link' : '无匹配开放链接') : (locale === 'en' ? 'Unavailable' : '暂不可用')}</dd>
          </div>)}
        </dl>
      </details>}
      {incomplete && <div className="mt-2 flex flex-wrap items-center gap-2 text-[13px]" style={{ color: 'var(--muted)' }}>
        <p role="status">{locale === 'en' ? 'Some sources could not be reached: ' : '部分来源暂时无法访问：'}{unavailable.map(r => r.provider).join(', ')}</p>
        <button type="button" disabled={loading} className="btn btn-sm" onClick={() => setRetry(n => n + 1)}>{locale === 'en' ? 'Retry unavailable sources' : '重试不可用来源'}</button>
      </div>}
    </section>
  )
}
