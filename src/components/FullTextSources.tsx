'use client'

import { useEffect, useState } from 'react'
import { arxivNativeLink, biomedicalLookupId, discoverBiomedicalFullText, discoverFullText, mergeFullTextLinks, normalizeLookupDoi, type ProviderResult, type PublicationIds } from '@/lib/fulltext/providers'
import { discoverPublisherManifest } from '@/lib/fulltext/publisher-manifest'
import { LicenseValue } from '@/components/LicenseValue'
import type { Locale } from '@/i18n/config'
import { linkNames, resolveFullText, type FullTextRecord } from '@/lib/fulltext/resolver'
import { discoverIntegrityNotices, type IntegrityNotice } from '@/lib/fulltext/integrity'
import { text as en } from '@/i18n/pages/en/FullTextSources'
import { text as zhHans } from '@/i18n/pages/zh-Hans/FullTextSources'
import { text as zhHant } from '@/i18n/pages/zh-Hant/FullTextSources'
import { text as ko } from '@/i18n/pages/ko/FullTextSources'
import { text as fr } from '@/i18n/pages/fr/FullTextSources'
import { text as es } from '@/i18n/pages/es/FullTextSources'
import { text as ja } from '@/i18n/pages/ja/FullTextSources'
import { COMMON } from '@/i18n/common'

const words: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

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
    ? t.noId
    : incomplete
      ? t.soFar
      : t.none
  const versions: Record<string, string> = t.versions
  const { colon, listSep } = COMMON[locale]
  const oaStatuses: Record<string, string> = t.oaStatuses
  const noticeLabels: Record<string, string> = t.notices
  return (
    <section className="mt-14" aria-labelledby="full-text-sources">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="full-text-sources" className="h2">{t.title}</h2>
        {!!links.length && <span className="tag">{t.count(links.length)}</span>}
      </div>
      {key && <p className="mt-2 text-[14px]" style={{ color: 'var(--muted)' }}>{t.searchNote}</p>}
      {loading && <p role="status" className="mt-2 text-[15px]" style={{ color: 'var(--muted)' }}>{t.searching}</p>}
      {links.length ? <>
        <ul className="fulltext">
          {links.map(link => (
            <li key={link.url}>
              <a href={link.url} target="_blank" rel="noopener noreferrer" className="btn btn-sm" aria-label={`${link.format === 'pdf' ? t.pdf : t.read} — ${(link.sources ?? [link.source]).join(', ')} (${new URL(link.url).hostname})`}>{link.format === 'pdf' ? t.pdf : t.read}</a>
              <span>
                <span className="block font-medium" style={{ color: 'var(--ink)' }}>{linkNames(link).places.join(' · ')}</span>
                <span className="break-all">{new URL(link.url).hostname}</span>
                {link.version && <> · {t.version}{colon}{versions[link.version] ?? link.version}</>}
                {link.license && <> · {t.license}{colon}<LicenseValue value={link.license} locale={locale} /></>}
                {!!linkNames(link).reporters.length && <> · {t.reportedBy}{colon}{linkNames(link).reporters.join(listSep)}</>}
                {link.oaStatus && <> · {t.oa}{colon}{oaStatuses[link.oaStatus] ?? link.oaStatus}</>}
                {link.conflicts?.includes('oaStatus') && <> · {t.conflictOa}</>}
                {link.conflicts?.includes('license') && <> · {t.conflictLicence}</>}
                {link.conflicts?.includes('version') && <> · {t.conflictVersion}</>}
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
            {n.source && <> · {n.source === 'retraction-watch' ? 'Retraction Watch' : t.publisher}</>}
            {n.noticeDoi && <> · <a className="tlink" href={'https://doi.org/' + n.noticeDoi} target="_blank" rel="noopener noreferrer">{n.noticeDoi}</a></>}
          </li>)}
        </ul>}
        <p className="mt-1 text-[14px]" style={{ color: 'var(--muted)' }}>{t.integrityNote}</p>
      </div>}
      {arxiv && !links.some(link => link.url === arxiv.url) && <p className="mt-3 text-[15px]" style={{ color: 'var(--muted)' }}>
        <a className="tlink" href={arxiv.url} target="_blank" rel="noopener noreferrer">{t.arxiv}</a>{' · '}{t.arxivNote}
      </p>}
      {!!results?.length && <details className="mt-3 text-[15px]" style={{ color: 'var(--muted)' }}>
        <summary className="cursor-pointer">{t.sourceStatus}</summary>
        <dl className="mt-2 grid gap-y-1">
          {results.map(r => <div key={r.provider} className="flex flex-wrap justify-between gap-x-3">
            <dt>{r.provider}</dt>
            <dd>{r.status === 'found' ? t.found : r.status === 'no-match' ? t.noMatch : t.unavailable}</dd>
          </div>)}
        </dl>
      </details>}
      {incomplete && <div className="mt-2 flex flex-wrap items-center gap-2 text-[15px]" style={{ color: 'var(--muted)' }}>
        <p role="status">{t.unreachable}{unavailable.map(r => r.provider).join(listSep)}</p>
        <button type="button" disabled={loading} className="btn btn-sm" onClick={() => setRetry(n => n + 1)}>{t.retry}</button>
      </div>}
    </section>
  )
}
