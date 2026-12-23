'use client'

// Research Workspace (/workspace/): a local-first library. Items, tags,
// notes, saved searches and search history live only in this browser's
// IndexedDB — no account, nothing uploaded to POSI. Export and backup
// files are generated locally; import files are read locally.

import { PageHeader } from '@/components/db'
import Link from 'next/link'
import { useEffect, useMemo, useRef, useState } from 'react'
import { download, toBibtexList, toCslJson, toCsvRows, toRis } from '@/lib/openalex'
import {
  allTags, clearHistory, deleteItem, deleteSearch, detectImportFormat, filterItems,
  importItems, itemToWork, normalizeTags, parseBackup, parseImport, readWorkspace,
  restoreWorkspace, serializeBackup, updateItem,
  type ReadingStatus, type WorkspaceData, type WorkspaceItem,
} from '@/lib/workspace'
import { useLocale } from '@/i18n/LocaleProvider'
import { localizedHref } from '@/i18n/alternates'
import { fill } from '@/i18n/format'
import { text as en } from '@/i18n/pages/en/WorkspaceView'
import { text as zhHans } from '@/i18n/pages/zh-Hans/WorkspaceView'
import { text as zhHant } from '@/i18n/pages/zh-Hant/WorkspaceView'
import { text as ko } from '@/i18n/pages/ko/WorkspaceView'
import { text as fr } from '@/i18n/pages/fr/WorkspaceView'
import { text as es } from '@/i18n/pages/es/WorkspaceView'
import { text as ja } from '@/i18n/pages/ja/WorkspaceView'
import type { Locale } from '@/i18n/config'

const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

export function WorkspaceView() {
  const locale = useLocale()
  const w = WORDS[locale]
  const href = (p: string) => localizedHref(locale, p)
  const [data, setData] = useState<WorkspaceData | null>(null)
  const [unavailable, setUnavailable] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [text, setText] = useState('')
  const [tag, setTag] = useState('')
  const [status, setStatus] = useState<ReadingStatus | ''>('')
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [pendingRestore, setPendingRestore] = useState<WorkspaceData | null>(null)
  const importRef = useRef<HTMLInputElement>(null)
  const restoreRef = useRef<HTMLInputElement>(null)

  const reload = () => readWorkspace().then(setData).catch(() => setUnavailable(true))

  useEffect(() => { reload() }, [])

  const items = useMemo(() => data?.items ?? [], [data])
  const shown = useMemo(() => filterItems(items, { text, tag, status }), [items, text, tag, status])
  const tags = useMemo(() => allTags(items), [items])
  const selectedItems = items.filter(i => selected.has(i.id))

  async function act(run: () => Promise<unknown>, done: string) {
    try {
      await run()
      setMessage(done)
      await reload()
    } catch {
      setMessage(w.failed)
    }
  }

  async function onImport(file: File) {
    try {
      const body = await file.text()
      const format = detectImportFormat(file.name, body)
      if (!format) throw new Error('unknown format')
      const parsed = parseImport(format, body)
      if (!parsed.length) throw new Error('no items')
      const { added, merged } = await importItems(parsed)
      setMessage(fill(w.imported, { added, merged }))
      await reload()
    } catch {
      setMessage(w.importFailed)
    }
  }

  async function onRestoreFile(file: File) {
    try {
      setPendingRestore(parseBackup(await file.text()))
      setMessage(null)
    } catch {
      setPendingRestore(null)
      setMessage(w.restoreFailed)
    }
  }

  function exportSelected(format: 'bibtex' | 'ris' | 'csl' | 'csv') {
    const works = selectedItems.map(itemToWork)
    if (format === 'bibtex') download('posi-workspace.bib', toBibtexList(works), 'application/x-bibtex')
    else if (format === 'ris') download('posi-workspace.ris', works.map(toRis).join('\n'), 'application/x-research-info-systems')
    else if (format === 'csl') download('posi-workspace.json', toCslJson(works), 'application/json')
    else download('posi-workspace.csv', toCsvRows(works), 'text/csv')
  }

  return (
    <article>
      <PageHeader tone="green" art="folders" locale={locale} title={w.title} crumbs={[{ label: 'POSI', href: localizedHref(locale, '/') }, { label: w.title }]}>
        <p>{w.intro}</p>
      </PageHeader>

      {message && <p className="mt-4 text-[15px]" role="status" style={{ color: 'var(--ink-2)' }}>{message}</p>}
      {unavailable && <p className="mt-4 text-[15px]" role="alert" style={{ color: 'var(--muted)' }}>{w.unavailable}</p>}
      {!data && !unavailable && <p className="mt-6 text-[15px]" style={{ color: 'var(--muted)' }}>{w.loading}</p>}

      {data && (
        <>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn btn-sm" onClick={() => importRef.current?.click()}>{w.importFile}</button>
            <input ref={importRef} type="file" accept=".bib,.ris,.json,text/plain,application/json" className="hidden"
              aria-label={w.importFile}
              onChange={e => { const f = e.target.files?.[0]; e.target.value = ''; if (f) void onImport(f) }} />
            <button type="button" className="btn btn-sm"
              onClick={() => { void readWorkspace().then(fresh => { setData(fresh); download('posi-workspace-backup.json', serializeBackup(fresh), 'application/json') }).catch(() => setUnavailable(true)) }}>
              {w.backup}
            </button>
            <button type="button" className="btn btn-sm" onClick={() => restoreRef.current?.click()}>{w.restore}</button>
            <input ref={restoreRef} type="file" accept=".json,application/json" className="hidden"
              aria-label={w.restore}
              onChange={e => { const f = e.target.files?.[0]; e.target.value = ''; if (f) void onRestoreFile(f) }} />
          </div>

          {pendingRestore && (
            <div className="callout callout--warn mt-6">
              <p>{fill(w.restorePending, {
                items: pendingRestore.items.length,
                searches: pendingRestore.searches.length,
                history: pendingRestore.history.length,
              })}</p>
              <div className="mt-3 flex gap-2">
                <button type="button" className="btn btn-sm" onClick={() => {
                  const backup = pendingRestore
                  setPendingRestore(null)
                  void act(() => restoreWorkspace(backup), w.restored)
                }}>{w.restoreConfirm}</button>
                <button type="button" className="btn btn-sm" onClick={() => setPendingRestore(null)}>{w.restoreCancel}</button>
              </div>
            </div>
          )}

          <section className="mt-14" aria-labelledby="ws-library">
            <h2 id="ws-library" className="h2">{w.library}</h2>
            <p className="mt-1 text-[14px]" style={{ color: 'var(--muted)' }}>{fill(w.items, { n: items.length })}</p>

            {items.length === 0 ? (
              <div className="empty">
                <p className="h3" style={{ color: 'var(--ink)' }}>{w.empty}</p>
                <p className="mx-auto mt-1 max-w-xl text-[15px]" style={{ color: 'var(--muted)' }}>{w.emptyHint}</p>
                <Link href={href('/publications/')} className="btn btn-primary mt-4">{w.searchPublications}</Link>
              </div>
            ) : (
              <>
                <div className="toolbar toolbar--fields">
                  <label className="sr-only" htmlFor="ws-filter">{w.filterText}</label>
                  <input id="ws-filter" type="search" value={text} onChange={e => setText(e.target.value)}
                    placeholder={w.filterText} className="input" />
                  <label className="sr-only" htmlFor="ws-tag">{w.allTags}</label>
                  <select id="ws-tag" value={tag} onChange={e => setTag(e.target.value)} className="input">
                    <option value="">{w.allTags}</option>
                    {tags.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                  <label className="sr-only" htmlFor="ws-status">{w.allStatuses}</label>
                  <select id="ws-status" value={status} onChange={e => setStatus(e.target.value as ReadingStatus | '')} className="input">
                    <option value="">{w.allStatuses}</option>
                    {(Object.keys(w.status) as ReadingStatus[]).map(s => <option key={s} value={s}>{w.status[s]}</option>)}
                  </select>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2 text-[14px]">
                  <button type="button" className="btn btn-sm" onClick={() => setSelected(new Set(shown.map(i => i.id)))}>{w.selectAll}</button>
                  <button type="button" className="btn btn-sm" disabled={!selected.size} onClick={() => setSelected(new Set())}>{w.clearSelection}</button>
                  <span style={{ color: 'var(--muted)' }}>{fill(w.selected, { n: selectedItems.length })}</span>
                  <span className="ml-auto flex flex-wrap items-center gap-2">
                    <span style={{ color: 'var(--muted)' }}>{w.exportSelected}:</span>
                    {([['BibTeX', 'bibtex'], ['RIS', 'ris'], ['CSL-JSON', 'csl'], ['CSV', 'csv']] as const).map(([label, format]) => (
                      <button key={format} type="button" className="btn btn-sm" disabled={!selectedItems.length}
                        onClick={() => exportSelected(format)}>{label}</button>
                    ))}
                  </span>
                </div>

                {shown.length === 0
                  ? <p className="mt-4 text-[15px]" style={{ color: 'var(--muted)' }}>{w.noMatch}</p>
                  : (
                    <div className="entries mt-6">
                      {shown.map(item => (
                        <ItemCard
                          key={JSON.stringify([item.id, item.tags, item.note])}
                          item={item}
                          w={w}
                          checked={selected.has(item.id)}
                          onCheck={on => setSelected(prev => {
                            const next = new Set(prev)
                            if (on) next.add(item.id)
                            else next.delete(item.id)
                            return next
                          })}
                          onSave={next => act(() => updateItem(next, item), w.saved)}
                          onDelete={() => act(() => deleteItem(item.id), w.deleted)}
                        />
                      ))}
                    </div>
                  )}
              </>
            )}
          </section>

          <SearchList
            title={w.savedSearches}
            empty={w.noSearches}
            entries={data.searches.map(s => ({ id: s.id, label: s.name, query: s.query }))}
            runLabel={w.run}
            deleteLabel={w.delete}
            href={href}
            onDelete={id => act(() => deleteSearch(id), w.deleted)}
          />

          <section className="mt-16" aria-labelledby="ws-history">
            <div className="flex flex-wrap items-center gap-3">
              <h2 id="ws-history" className="h2">{w.history}</h2>
              {data.history.length > 0 && (
                <button type="button" className="btn btn-sm" onClick={() => act(() => clearHistory(), w.historyCleared)}>
                  {w.clearHistory}
                </button>
              )}
            </div>
            {data.history.length === 0
              ? <p className="mt-2 text-[15px]" style={{ color: 'var(--muted)' }}>{w.noHistory}</p>
              : (
                <ul className="entries mt-5">
                  {data.history.map(entry => (
                    <li key={entry.id} className="saved">
                      <span className="min-w-0 flex-1 truncate">{entry.label || entry.query}</span>
                      <time className="font-mono text-[13px]" style={{ color: 'var(--muted)' }} dateTime={entry.at}>
                        {entry.at.slice(0, 10)}
                      </time>
                      <Link href={href(`/publications/?${entry.query}`)} className="btn btn-sm">{w.run}</Link>
                    </li>
                  ))}
                </ul>
              )}
          </section>
        </>
      )}
    </article>
  )
}

function SearchList({ title, empty, entries, runLabel, deleteLabel, href, onDelete }: {
  title: string
  empty: string
  entries: { id: string; label: string; query: string }[]
  runLabel: string
  deleteLabel: string
  href: (p: string) => string
  onDelete: (id: string) => void
}) {
  return (
    <section className="mt-16" aria-label={title}>
      <h2 className="h2">{title}</h2>
      {entries.length === 0
        ? <p className="mt-2 text-[15px]" style={{ color: 'var(--muted)' }}>{empty}</p>
        : (
          <ul className="entries mt-5">
            {entries.map(entry => (
              <li key={entry.id} className="saved">
                <span className="min-w-0 flex-1 truncate">{entry.label}</span>
                <Link href={href(`/publications/?${entry.query}`)} className="btn btn-sm">{runLabel}</Link>
                <button type="button" className="btn btn-sm" onClick={() => onDelete(entry.id)}>{deleteLabel}</button>
              </li>
            ))}
          </ul>
        )}
    </section>
  )
}

function ItemCard({ item, w, checked, onCheck, onSave, onDelete }: {
  item: WorkspaceItem
  w: typeof en
  checked: boolean
  onCheck: (on: boolean) => void
  onSave: (item: WorkspaceItem) => void
  onDelete: () => void
}) {
  const [tags, setTags] = useState(item.tags.join(', '))
  const [note, setNote] = useState(item.note)
  const meta = [item.authors.map(a => a.name).join(', '), item.source, item.year].filter(Boolean).join(' · ')

  return (
    <article className="item">
      <div className="flex items-start gap-3">
        <input type="checkbox" checked={checked} onChange={e => onCheck(e.target.checked)}
          aria-label={`${w.select}: ${item.title}`} className="mt-1.5" style={{ accentColor: 'var(--posi-brand)' }} />
        <div className="min-w-0 flex-1">
          <h3 className="h3">
            {item.url
              ? <a href={item.url} target="_blank" rel="noopener noreferrer" className="name">{item.title || w.untitled}</a>
              : item.title || w.untitled}
          </h3>
          {meta && <p className="mt-1 text-[14px]" style={{ color: 'var(--muted)' }}>{meta}</p>}
          {item.doi && <p className="mt-0.5 font-mono text-[13px]" style={{ color: 'var(--muted)' }}>doi:{item.doi}</p>}
          {item.tags.length > 0 && (
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {item.tags.map(t => <li key={t} className="tag">{t}</li>)}
            </ul>
          )}
          <div className="mt-3 grid gap-2 sm:grid-cols-[auto_1fr] sm:items-start">
            <label className="flex items-center gap-2 text-[14px]" style={{ color: 'var(--muted)' }}>
              <span className="sr-only">{w.allStatuses}</span>
              <select value={item.status} aria-label={w.allStatuses} className="input input-sm"
                onChange={e => onSave({ ...item, status: e.target.value as ReadingStatus })}>
                {(Object.keys(w.status) as ReadingStatus[]).map(s => <option key={s} value={s}>{w.status[s]}</option>)}
              </select>
            </label>
            <div className="grid gap-2">
              <label className="grid gap-1 text-[14px]" style={{ color: 'var(--muted)' }}>
                {w.tags}
                <input value={tags} onChange={e => setTags(e.target.value)} className="input" />
              </label>
              <label className="grid gap-1 text-[14px]" style={{ color: 'var(--muted)' }}>
                {w.note}
                <textarea value={note} onChange={e => setNote(e.target.value)} rows={2} className="input" />
              </label>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" className="btn btn-sm"
              onClick={() => onSave({ ...item, tags: normalizeTags(tags), note })}>
              {w.save}
            </button>
            <button type="button" className="btn btn-sm" onClick={onDelete}>{w.delete}</button>
          </div>
        </div>
      </div>
    </article>
  )
}
