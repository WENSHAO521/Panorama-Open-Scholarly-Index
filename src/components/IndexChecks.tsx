'use client'

// Links out to Web of Science, Scopus and PubMed for this journal. POSI is
// independent of both. Web of Science: Clarivate's Master Journal List takes
// the ISSN in the URL. Scopus: the journal's own Scopus page when Elsevier's
// Scopus source title list (reduced to src/lib/scopus-sources.json, served
// as /data/scopus/<NN>.json) has its ISSN, with its status in that list;
// otherwise Scopus Sources search with the ISSN to copy. The list holds
// ~49,000 of Scopus's 50,000+ serial titles, so a journal absent from it is
// never described as not in Scopus.

import { useEffect, useState } from 'react'
import { ArrowSquareOut, Check, Copy } from '@phosphor-icons/react/dist/ssr'
import { SCOPUS_RANK, scopusKey, scopusShard, scopusSourceHref, type ScopusEntry } from '@/lib/scopus'
import { dataUrl } from '@/lib/data-base'
import type { Locale } from '@/i18n/config'
import { useLocale } from '@/i18n/LocaleProvider'
import { formatMonth } from '@/i18n/format'
import { text as en } from '@/i18n/pages/en/IndexChecks'
import { text as zhHans } from '@/i18n/pages/zh-Hans/IndexChecks'
import { text as zhHant } from '@/i18n/pages/zh-Hant/IndexChecks'
import { text as ko } from '@/i18n/pages/ko/IndexChecks'
import { text as fr } from '@/i18n/pages/fr/IndexChecks'
import { text as es } from '@/i18n/pages/es/IndexChecks'
import { text as ja } from '@/i18n/pages/ja/IndexChecks'

export const mjlHref = (issn: string) => `https://mjl.clarivate.com/search-results?issn=${encodeURIComponent(issn)}`
export const SCOPUS_SOURCES = 'https://www.scopus.com/sources'
/** NLM Catalog search by ISSN, for a journal not in the PubMed list. */
export const nlmCatalogHref = (issn: string) => `https://www.ncbi.nlm.nih.gov/nlmcatalog/?term=${encodeURIComponent(`${issn}[issn]`)}`
/** A journal's own NLM Catalog page, which states its MEDLINE indexing status. */
export const nlmRecordHref = (nlmId: string) => `https://www.ncbi.nlm.nih.gov/nlmcatalog/${encodeURIComponent(nlmId)}`

type Shard = { as_of: string; list: string; d: Record<string, ScopusEntry> }
const shards = new Map<string, Promise<Shard | null>>()
function loadShard(name: string) {
  if (!shards.has(name)) shards.set(name, fetch(dataUrl(`scopus/${name}.json`)).then(r => (r.ok ? r.json() : null)).catch(() => null))
  return shards.get(name)!
}

type PubmedShard = { as_of: string; d: Record<string, string> }
const pubmedShards = new Map<string, Promise<PubmedShard | null>>()
function loadPubmed(name: string) {
  if (!pubmedShards.has(name)) pubmedShards.set(name, fetch(dataUrl(`pubmed/${name}.json`)).then(r => (r.ok ? r.json() : null)).catch(() => null))
  return pubmedShards.get(name)!
}

/** NLM ID of the journal in NLM's list of journals cited in PubMed, if any. */
function usePubmed(issns: string[]) {
  const [state, setState] = useState<{ nlmId: string | null; asOf: string | null } | null>(null)
  const sig = issns.map(scopusKey).filter((k): k is string => !!k).join(',')
  useEffect(() => {
    let live = true
    const ks = sig ? sig.split(',') : []
    Promise.all(ks.map(k => loadPubmed(scopusShard(k)).then(s => ({ s, id: s?.d[k] ?? null })))).then(found => {
      if (live) setState({ nlmId: found.find(f => f.id)?.id ?? null, asOf: found.find(f => f.s)?.s?.as_of ?? null })
    })
    return () => { live = false }
  }, [sig])
  return state
}

/** The best entry among the journal's ISSNs, and the list's date. */
function useScopus(issns: string[]) {
  const [state, setState] = useState<{ entry: ScopusEntry | null; asOf: string | null } | null>(null)
  const keys = issns.map(scopusKey).filter((k): k is string => !!k)
  const sig = keys.join(',')
  useEffect(() => {
    let live = true
    const ks = sig ? sig.split(',') : []
    Promise.all(ks.map(k => loadShard(scopusShard(k)).then(s => ({ s, e: s?.d[k] ?? null })))).then(found => {
      if (!live) return
      const best = found.map(f => f.e).filter((e): e is ScopusEntry => !!e).sort((a, b) => SCOPUS_RANK[a[1]] - SCOPUS_RANK[b[1]])[0] ?? null
      setState({ entry: best, asOf: found.find(f => f.s)?.s?.as_of ?? null })
    })
    return () => { live = false }
  }, [sig])
  return state
}

const listDate = (asOf: string | null, locale: Locale) => (asOf && /^\d{4}-\d{2}/.test(asOf) ? formatMonth(locale, `${asOf.slice(0, 7)}-01`) : WORDS[locale].latest)

const TONE = { a: 'var(--posi-success)', i: 'var(--ink-2)', x: 'var(--posi-caution)', c: 'var(--posi-brand)' }

function status(e: ScopusEntry | null, locale: Locale): { text: string; tone: string } {
  const w = WORDS[locale].scopus
  if (!e) return { text: w.none, tone: 'var(--muted)' }
  const [, code, detail] = e
  const k = code === 'a' || code === 'i' || code === 'x' ? code : 'c'
  return { text: w[k](detail), tone: TONE[k] }
}

const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function IndexChecks({ issns }: { issns: string[] }) {
  const locale = useLocale()
  const w = WORDS[locale]
  const issn = issns[0]
  const scopus = useScopus(issns)
  const pubmed = usePubmed(issns)
  const id = scopus?.entry?.[0] ?? null
  const [copied, setCopied] = useState(false)
  async function copy() {
    try {
      await navigator.clipboard.writeText(issn)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch { /* clipboard blocked: the ISSN stays visible to select by hand */ }
  }
  const st = scopus ? status(scopus.entry, locale) : null
  return (
    <div className="index-checks">
      <h3 className="h3">{w.title}</h3>
      <a href={mjlHref(issn)} target="_blank" rel="noopener noreferrer" className="btn">
        <span aria-hidden className="index-mark" style={{ background: 'var(--posi-wos)' }} /> Web of Science
        <ArrowSquareOut aria-hidden className="ml-auto h-3.5 w-3.5" style={{ color: 'var(--muted)' }} />
      </a>
      <a href={id ? scopusSourceHref(id) : SCOPUS_SOURCES} target="_blank" rel="noopener noreferrer" className="btn">
        <span aria-hidden className="index-mark" style={{ background: 'var(--posi-scopus)' }} /> Scopus
        <ArrowSquareOut aria-hidden className="ml-auto h-3.5 w-3.5" style={{ color: 'var(--muted)' }} />
      </a>
      {st && (
        <p className="flex items-start gap-1.5 text-[14px] leading-snug" style={{ color: 'var(--ink-2)' }}>
          <span aria-hidden className="mt-[5px] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: st.tone }} />
          <span>
            <span style={{ color: st.tone === 'var(--posi-caution)' ? 'var(--posi-caution)' : undefined, fontWeight: scopus?.entry?.[1] === 'x' ? 600 : undefined }}>{st.text}</span>
            <span style={{ color: 'var(--muted)' }}> · {w.listName}{w.sep}{listDate(scopus?.asOf ?? null, locale)}</span>
          </span>
        </p>
      )}
      {!id && (
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px]" style={{ color: 'var(--muted)' }}>
          {w.searchIssn}
          <span className="font-mono whitespace-nowrap select-all" style={{ color: 'var(--ink)' }}>{issn}</span>
          <button type="button" onClick={copy} className="tag"
            style={{ color: copied ? 'var(--posi-success)' : 'var(--ink-2)' }} aria-label={`${w.copyIssn} ${issn}`}>
            {copied ? <><Check className="h-3 w-3" /> {w.copied}</> : <><Copy className="h-3 w-3" /> {w.copy}</>}
          </button>
        </p>
      )}
      <a href={pubmed?.nlmId ? nlmRecordHref(pubmed.nlmId) : nlmCatalogHref(issn)} target="_blank" rel="noopener noreferrer" className="btn">
        <span aria-hidden className="index-mark" style={{ background: 'var(--posi-pubmed)' }} /> PubMed
        <ArrowSquareOut aria-hidden className="ml-auto h-3.5 w-3.5" style={{ color: 'var(--muted)' }} />
      </a>
      {pubmed && (
        <p className="flex items-start gap-1.5 text-[14px] leading-snug" style={{ color: 'var(--ink-2)' }}>
          <span aria-hidden className="mt-[5px] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: pubmed.nlmId ? 'var(--posi-success)' : 'var(--muted)' }} />
          <span>
            {pubmed.nlmId
              ? w.inPubmed(<span className="font-mono">{pubmed.nlmId}</span>)
              : w.notPubmed}
            <span style={{ color: 'var(--muted)' }}> · NLM{w.sep}{listDate(pubmed.asOf, locale)}</span>
          </span>
        </p>
      )}
      <p className="text-[14px] leading-snug" style={{ color: 'var(--muted)' }}>
        {w.note}
      </p>
    </div>
  )
}
