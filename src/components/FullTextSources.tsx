'use client'

import { useEffect, useState } from 'react'
import { arxivNativeLink, biomedicalLookupId, discoverBiomedicalFullText, discoverFullText, mergeFullTextLinks, normalizeLookupDoi, type ProviderResult, type PublicationIds } from '@/lib/fulltext/providers'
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
  const [lookup, setLookup] = useState<{ key: string; retry: number; results: ProviderResult[] } | null>(null)
  useEffect(() => {
    if (!key) return
    let active = true
    const request = doi ? discoverFullText(doi, retry > 0) : discoverBiomedicalFullText(biomedical, retry > 0)
    request.then(results => { if (active) setLookup({ key, retry, results }) })
    return () => { active = false }
  }, [key, doi, biomedical, retry])
  const results = lookup?.key === key ? lookup?.results : undefined
  const loading = !!key && (!results || lookup?.retry !== retry)
  const arxiv = arxivNativeLink(doi)[0]
  const links = mergeFullTextLinks(resolveFullText(work), ...(results ?? []).map(r => r.links))
  const t = words[locale]
  const versions: Record<string, string> = t.versions
  return (
    <section className="mt-6 panel p-4" aria-labelledby="full-text-sources">
      <h2 id="full-text-sources" className="font-medium">{t.title}</h2>
      {loading && <p role="status" className="mt-2 text-[13px]" style={{ color: 'var(--muted)' }}>{locale === 'en' ? 'Searching additional open-access sources…' : '正在检索其他开放获取来源…'}</p>}
      {links.length ? <>
        <ul className="mt-3 space-y-3">
          {links.map(link => (
            <li key={link.url} className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <a href={link.url} target="_blank" rel="noopener noreferrer" className="btn btn-sm">{link.format === 'pdf' ? t.pdf : t.read}</a>
              <span className="text-[13px] break-words min-w-0" style={{ color: 'var(--muted)' }}>
                {(link.sources ?? [link.source]).join(' · ')}
                {link.version && <> · {t.version}: {versions[link.version] ?? link.version}</>}
                {link.license && <> · {t.license}: {link.license}</>}
                {link.conflicts?.includes('license') && <> · {locale === 'en' ? 'Conflicting licence reports' : '许可协议来源存在冲突'}</>}
                {link.conflicts?.includes('version') && <> · {locale === 'en' ? 'Conflicting version reports' : '版本来源存在冲突'}</>}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[13px]" style={{ color: 'var(--muted)' }}>{t.note}</p>
      </> : !loading && <p className="mt-2 text-[13px]" style={{ color: 'var(--muted)' }}>{t.none}</p>}
      {arxiv && !links.some(link => link.url === arxiv.url) && <p className="mt-3 text-[13px]" style={{ color: 'var(--muted)' }}>
        <a className="link" href={arxiv.url} target="_blank" rel="noopener noreferrer">{locale === 'en' ? 'View arXiv record' : '查看 arXiv 记录'}</a>{' · '}{locale === 'en' ? 'Identifier-derived link; availability not checked.' : '根据标识符生成的链接，尚未验证可用性。'}
      </p>}
      {!!results?.some(r => r.status === 'unavailable') && <div className="mt-2 flex flex-wrap items-center gap-2 text-[13px]" style={{ color: 'var(--muted)' }}>
        <p role="status">{locale === 'en' ? 'Some sources could not be reached: ' : '部分来源暂时无法访问：'}{results.filter(r => r.status === 'unavailable').map(r => r.provider).join(', ')}</p>
        <button type="button" disabled={loading} className="btn btn-sm" onClick={() => setRetry(n => n + 1)}>{locale === 'en' ? 'Retry unavailable sources' : '重试不可用来源'}</button>
      </div>}
    </section>
  )
}
