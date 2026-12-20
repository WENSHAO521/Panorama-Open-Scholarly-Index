'use client'

// Research Workspace (/workspace/): a local-first library. Items, tags,
// notes, saved searches and search history live only in this browser's
// IndexedDB — no account, nothing uploaded to POSI. Export and backup
// files are generated locally; import files are read locally.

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

const en = {
  title: 'Research workspace',
  intro: 'Your saved publications, tags, reading status, notes, saved searches and search history. Everything is stored only in this browser (IndexedDB) — no account, and nothing is uploaded to POSI. Clearing this browser’s site data deletes it, so keep a backup file.',
  loading: 'Loading your workspace…',
  unavailable: 'This browser would not open local storage (IndexedDB), so the workspace cannot be read or saved here. Nothing was changed.',
  library: 'Library', items: '{n} saved items', empty: 'Your library is empty.',
  emptyHint: 'Search publications and use “Save to workspace”, or import a BibTeX, RIS or CSL-JSON file from Zotero or another reference manager.',
  searchPublications: 'Search publications',
  filterText: 'Filter by title, author, source, DOI, tag or note',
  allTags: 'All tags', allStatuses: 'All reading statuses',
  status: { unread: 'Unread', reading: 'Reading', read: 'Read' } as Record<ReadingStatus, string>,
  noMatch: 'No saved item matches these filters.',
  select: 'Select', selectAll: 'Select shown', clearSelection: 'Clear selection', selected: '{n} selected',
  exportSelected: 'Export selected', untitled: 'Untitled',
  tags: 'Tags (comma-separated)', note: 'Note', save: 'Save', saved: 'Saved.',
  delete: 'Delete', deleted: 'Item deleted.',
  importFile: 'Import BibTeX / RIS / CSL-JSON',
  imported: 'Imported {added} new items; {merged} merged into items already saved.',
  importFailed: 'That file could not be imported. Check it is a BibTeX (.bib), RIS (.ris) or CSL-JSON (.json) export.',
  backup: 'Download backup', restore: 'Restore from backup',
  restorePending: 'This backup holds {items} items, {searches} saved searches and {history} history entries. Restoring replaces everything currently in this workspace.',
  restoreConfirm: 'Replace workspace', restoreCancel: 'Cancel',
  restored: 'Workspace restored from backup.',
  restoreFailed: 'That file is not a valid POSI workspace backup, so nothing was restored.',
  savedSearches: 'Saved searches', noSearches: 'No saved searches yet. Use “Save this search” on the publications page.',
  history: 'Search history', noHistory: 'No searches recorded yet.',
  run: 'Run', clearHistory: 'Clear history', historyCleared: 'Search history cleared.',
  failed: 'That could not be saved in this browser. Nothing was changed.',
}
const WORDS: Record<'en' | 'zh-Hans', typeof en> = {
  en,
  'zh-Hans': {
    title: '研究工作区',
    intro: '你保存的文献、标签、阅读状态、笔记、保存的检索与检索历史。所有数据只存放在本浏览器（IndexedDB）中——无需账号，也不会上传到 POSI。清除本浏览器的站点数据会删除这些内容，请保留备份文件。',
    loading: '正在加载工作区…',
    unavailable: '本浏览器无法打开本地存储（IndexedDB），因此无法在此读取或保存工作区。未做任何更改。',
    library: '文献库', items: '已保存 {n} 条', empty: '文献库为空。',
    emptyHint: '检索文献后使用“保存到工作区”，或从 Zotero 等文献管理软件导入 BibTeX、RIS 或 CSL-JSON 文件。',
    searchPublications: '检索文献',
    filterText: '按题名、作者、来源、DOI、标签或笔记过滤',
    allTags: '全部标签', allStatuses: '全部阅读状态',
    status: { unread: '未读', reading: '阅读中', read: '已读' },
    noMatch: '没有已保存条目符合这些过滤条件。',
    select: '选择', selectAll: '全选当前显示', clearSelection: '清除选择', selected: '已选 {n} 条',
    exportSelected: '导出所选', untitled: '无题名',
    tags: '标签（逗号分隔）', note: '笔记', save: '保存', saved: '已保存。',
    delete: '删除', deleted: '条目已删除。',
    importFile: '导入 BibTeX / RIS / CSL-JSON',
    imported: '已导入 {added} 条新条目；{merged} 条已合并到已保存条目。',
    importFailed: '无法导入该文件。请确认它是 BibTeX（.bib）、RIS（.ris）或 CSL-JSON（.json）导出文件。',
    backup: '下载备份', restore: '从备份恢复',
    restorePending: '该备份包含 {items} 条文献、{searches} 条保存的检索和 {history} 条检索历史。恢复将替换当前工作区的全部内容。',
    restoreConfirm: '替换工作区', restoreCancel: '取消',
    restored: '已从备份恢复工作区。',
    restoreFailed: '该文件不是有效的 POSI 工作区备份，未恢复任何内容。',
    savedSearches: '保存的检索', noSearches: '尚无保存的检索。在文献页使用“保存此检索”。',
    history: '检索历史', noHistory: '尚无检索记录。',
    run: '运行', clearHistory: '清空历史', historyCleared: '检索历史已清空。',
    failed: '无法在本浏览器中保存，未做任何更改。',
  },
}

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
    <article className="py-8 pb-12">
      <h1 className="text-[24px] md:text-[32px] font-medium tracking-tight">{w.title}</h1>
      <p className="mt-2 max-w-3xl text-[15px] leading-relaxed" style={{ color: 'var(--ink-2)' }}>{w.intro}</p>

      {message && <p className="mt-4 text-[14px]" role="status" style={{ color: 'var(--ink-2)' }}>{message}</p>}
      {unavailable && <p className="mt-4 text-[14px]" role="alert" style={{ color: 'var(--muted)' }}>{w.unavailable}</p>}
      {!data && !unavailable && <p className="mt-6 text-[14px]" style={{ color: 'var(--muted)' }}>{w.loading}</p>}

      {data && (
        <>
          <div className="mt-6 flex flex-wrap gap-2">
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
            <div className="panel mt-4 p-4 text-[14px]">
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

          <section className="mt-8" aria-labelledby="ws-library">
            <h2 id="ws-library" className="text-[20px] font-medium">{w.library}</h2>
            <p className="mt-1 text-[13px]" style={{ color: 'var(--muted)' }}>{fill(w.items, { n: items.length })}</p>

            {items.length === 0 ? (
              <div className="panel mt-4 p-6 text-center">
                <p className="font-medium">{w.empty}</p>
                <p className="mx-auto mt-1 max-w-xl text-[14px]" style={{ color: 'var(--muted)' }}>{w.emptyHint}</p>
                <Link href={href('/publications/')} className="btn btn-primary mt-4">{w.searchPublications}</Link>
              </div>
            ) : (
              <>
                <div className="mt-4 flex flex-wrap gap-2">
                  <label className="sr-only" htmlFor="ws-filter">{w.filterText}</label>
                  <input id="ws-filter" type="search" value={text} onChange={e => setText(e.target.value)}
                    placeholder={w.filterText} className="input h-9 min-w-[240px] flex-1 text-[14px]" />
                  <label className="sr-only" htmlFor="ws-tag">{w.allTags}</label>
                  <select id="ws-tag" value={tag} onChange={e => setTag(e.target.value)} className="input h-9 w-auto text-[14px]">
                    <option value="">{w.allTags}</option>
                    {tags.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                  <label className="sr-only" htmlFor="ws-status">{w.allStatuses}</label>
                  <select id="ws-status" value={status} onChange={e => setStatus(e.target.value as ReadingStatus | '')} className="input h-9 w-auto text-[14px]">
                    <option value="">{w.allStatuses}</option>
                    {(Object.keys(w.status) as ReadingStatus[]).map(s => <option key={s} value={s}>{w.status[s]}</option>)}
                  </select>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2 text-[13px]">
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
                  ? <p className="mt-4 text-[14px]" style={{ color: 'var(--muted)' }}>{w.noMatch}</p>
                  : (
                    <div className="mt-2 grid gap-3">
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

          <section className="mt-10" aria-labelledby="ws-history">
            <div className="flex flex-wrap items-center gap-3">
              <h2 id="ws-history" className="text-[20px] font-medium">{w.history}</h2>
              {data.history.length > 0 && (
                <button type="button" className="btn btn-sm" onClick={() => act(() => clearHistory(), w.historyCleared)}>
                  {w.clearHistory}
                </button>
              )}
            </div>
            {data.history.length === 0
              ? <p className="mt-2 text-[14px]" style={{ color: 'var(--muted)' }}>{w.noHistory}</p>
              : (
                <ul className="mt-3 grid gap-2">
                  {data.history.map(entry => (
                    <li key={entry.id} className="panel flex flex-wrap items-center gap-3 p-3 text-[14px]">
                      <span className="min-w-0 flex-1 truncate">{entry.label || entry.query}</span>
                      <time className="font-mono text-[12px]" style={{ color: 'var(--muted)' }} dateTime={entry.at}>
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
    <section className="mt-10" aria-label={title}>
      <h2 className="text-[20px] font-medium">{title}</h2>
      {entries.length === 0
        ? <p className="mt-2 text-[14px]" style={{ color: 'var(--muted)' }}>{empty}</p>
        : (
          <ul className="mt-3 grid gap-2">
            {entries.map(entry => (
              <li key={entry.id} className="panel flex flex-wrap items-center gap-3 p-3 text-[14px]">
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
    <article className="panel p-4">
      <div className="flex items-start gap-3">
        <input type="checkbox" checked={checked} onChange={e => onCheck(e.target.checked)}
          aria-label={`${w.select}: ${item.title}`} className="mt-1.5" style={{ accentColor: 'var(--teal)' }} />
        <div className="min-w-0 flex-1">
          <h3 className="text-[16px] font-medium leading-snug">
            {item.url
              ? <a href={item.url} target="_blank" rel="noopener noreferrer" className="hover:underline" style={{ color: 'var(--teal)' }}>{item.title || w.untitled}</a>
              : item.title || w.untitled}
          </h3>
          {meta && <p className="mt-1 text-[13px]" style={{ color: 'var(--muted)' }}>{meta}</p>}
          {item.doi && <p className="mt-0.5 font-mono text-[12px]" style={{ color: 'var(--muted)' }}>doi:{item.doi}</p>}
          {item.tags.length > 0 && (
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {item.tags.map(t => <li key={t} className="chip">{t}</li>)}
            </ul>
          )}
          <div className="mt-3 grid gap-2 sm:grid-cols-[auto_1fr] sm:items-start">
            <label className="flex items-center gap-2 text-[13px]" style={{ color: 'var(--muted)' }}>
              <span className="sr-only">{w.allStatuses}</span>
              <select value={item.status} aria-label={w.allStatuses} className="input h-8 w-auto text-[13px]"
                onChange={e => onSave({ ...item, status: e.target.value as ReadingStatus })}>
                {(Object.keys(w.status) as ReadingStatus[]).map(s => <option key={s} value={s}>{w.status[s]}</option>)}
              </select>
            </label>
            <div className="grid gap-2">
              <label className="grid gap-1 text-[13px]" style={{ color: 'var(--muted)' }}>
                {w.tags}
                <input value={tags} onChange={e => setTags(e.target.value)} className="input h-8 text-[13px]" />
              </label>
              <label className="grid gap-1 text-[13px]" style={{ color: 'var(--muted)' }}>
                {w.note}
                <textarea value={note} onChange={e => setNote(e.target.value)} rows={2} className="input text-[13px]" />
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
