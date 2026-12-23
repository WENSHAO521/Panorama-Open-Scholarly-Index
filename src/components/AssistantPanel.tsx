'use client'

// The AI search assistant: a conversation in which the visitor's own AI service searches with the site's search code.
// The records are drawn from the search results; the model's text is checked (lib/assistant/answer.ts) and only points at them.

import Link from 'next/link'
import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import type Anthropic from '@anthropic-ai/sdk'
import { ArrowUp, Article, Books, Check, Copy, DownloadSimple, GearSix, Lock, LockOpen, MagnifyingGlass, Plus, Stop, Warning, X } from '@phosphor-icons/react/dist/ssr'
import { answerText, checkAnswer, doisIn, type Answer } from '@/lib/assistant/answer'
import { connect, type Failure } from '@/lib/assistant/client'
import { FREE_QUESTIONS, FREE_ROUNDS, FREE_SEARCHES, FreeError } from '@/lib/assistant/free'
import type { ReviewRequest } from '@/lib/assistant/open'
import { cleanKey, clearSettings, FREE, loadSettings, PROVIDER_IDS, PROVIDERS, saveSettings, type ProviderId, type Settings } from '@/lib/assistant/providers'
import { RecordBook, type Found } from '@/lib/assistant/records'
import { searchPath, type SearchQuery } from '@/lib/assistant/tools'
import { runTurn, systemPrompt } from '@/lib/assistant/turn'
import { download, shortId, toRis, type Work } from '@/lib/openalex'
import { journalHref } from '@/lib/journal-profile'
import { matchIssn, usePosiIssnMap } from '@/lib/use-posi-issn'
import { workToArticle } from '@/lib/work-article'
import { generateCitationText } from './CitationFormatter'
import { PosiGrades } from './PosiGrades'
import { fmt } from './db'
import { HTML_LANG, LANGUAGE_NAME, type Locale } from '@/i18n/config'
import { useLocale } from '@/i18n/LocaleProvider'
import { localizedHref } from '@/i18n/alternates'
import { fill } from '@/i18n/format'
import { text as en } from '@/i18n/pages/en/Assistant'
import { text as zhHans } from '@/i18n/pages/zh-Hans/Assistant'
import { text as zhHant } from '@/i18n/pages/zh-Hant/Assistant'
import { text as ko } from '@/i18n/pages/ko/Assistant'
import { text as fr } from '@/i18n/pages/fr/Assistant'
import { text as es } from '@/i18n/pages/es/Assistant'
import { text as ja } from '@/i18n/pages/ja/Assistant'

const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }
type Words = typeof en

/** Past this many tokens a conversation costs more with every question, so a new one is asked for. */
const FULL = 80_000
/** Free questions share one daily allocation, so these conversations are kept short. */
const FULL_FREE = 20_000

const TASKS = [
  { id: 'find', Icon: MagnifyingGlass }, { id: 'review', Icon: Article }, { id: 'access', Icon: LockOpen }, { id: 'journals', Icon: Books },
] as const

type Problem = Failure | 'refused' | 'cut' | 'empty' | 'stopped'
interface Turn {
  id: number
  question: string
  /** the review is based on these records, handed over by a page */
  given: number
  running: boolean
  searches: SearchQuery[]
  answer?: Answer
  /** the records the answer points at, in the order of their numbers */
  cited: Found[]
  problem?: Problem
}

export function AssistantPanel({ open, onClose, review, onReviewTaken }: { open: boolean; onClose: () => void; review: ReviewRequest | null; onReviewTaken: () => void }) {
  const locale = useLocale()
  const t = WORDS[locale]
  const titleId = useId()
  // The panel is only ever rendered in the browser (Assistant.tsx), so storage can be read at once.
  const [settings, setSettings] = useState<Settings>(loadSettings)
  const [editing, setEditing] = useState(false)
  const [left, setLeft] = useState<number | null>(null)
  const [turns, setTurns] = useState<Turn[]>([])
  const [draft, setDraft] = useState('')
  const [full, setFull] = useState(false)
  const history = useRef<Anthropic.MessageParam[]>([])
  const book = useRef<RecordBook | null>(null)
  const running = useRef<AbortController | null>(null)
  const nextId = useRef(1)
  const box = useRef<HTMLDivElement>(null)
  const log = useRef<HTMLDivElement>(null)
  const busy = turns.at(-1)?.running ?? false

  useEffect(() => () => running.current?.abort(), [])
  // The field to type in takes the focus when the panel, or another view of it, opens.
  useEffect(() => { if (open) box.current?.querySelector<HTMLElement>('[data-first]')?.focus() }, [open, editing])
  // A new question is brought into view; its answer then grows below it without moving the page under the reader.
  useEffect(() => { log.current?.querySelector(':scope > :last-child')?.scrollIntoView({ block: 'start' }) }, [turns.length])

  function restart() {
    running.current?.abort()
    // Released here: a search that is still loading would otherwise hold back the next question.
    running.current = null
    history.current = []
    book.current = null
    setTurns([])
    setFull(false)
  }

  async function ask(question: string, s: Settings, given?: Work[]) {
    if (running.current || (full && !given)) return
    // A review does not need the conversation before it, so a full one makes room.
    if (full) restart()
    const ctrl = new AbortController()
    running.current = ctrl
    const id = nextId.current++
    const records = (book.current ??= new RecordBook())
    // The visitor's own DOIs may be named in the answer, also when no record was found for them.
    for (const d of doisIn(question)) records.dois.add(d)
    const change = (patch: Partial<Turn> | ((x: Turn) => Partial<Turn>)) =>
      setTurns(all => all.map(x => (x.id === id ? { ...x, ...(typeof patch === 'function' ? patch(x) : patch) } : x)))
    setTurns(all => [...all, { id, question, given: given?.length ?? 0, running: true, searches: [], cited: [] }])
    let explain: ((e: unknown) => Failure) | undefined
    try {
      const api = await connect(s, LANGUAGE_NAME[locale], setLeft)
      explain = api.explain
      const content = given
        ? `${question}\n\nThe visitor hands over these ${given.length} records from the site's search results. Use only these; do not search.\n\n${await records.describe(given, ctrl.signal)}`
        : question
      const r = await runTurn({
        create: api.create, search: (q, signal) => records.search(q, signal), model: PROVIDERS[s.provider].model,
        system: systemPrompt(LANGUAGE_NAME[locale], new Date().getFullYear()), history: history.current, question: content, signal: ctrl.signal,
        onSearch: q => change(x => ({ searches: [...x.searches, q] })), ...(s.provider === 'free' && { rounds: FREE_ROUNDS, maxSearches: FREE_SEARCHES }),
      })
      ctrl.signal.throwIfAborted()
      history.current = r.messages
      if (r.size > (s.provider === 'free' ? FULL_FREE : FULL)) setFull(true)
      const answer = r.text ? checkAnswer(r.text, new Set(records.byRef.keys()), records.dois) : undefined
      change({ running: false, answer, cited: answer?.refs.flatMap(x => records.byRef.get(x) ?? []) ?? [], problem: r.problem ?? (answer && !answer.paragraphs.length ? 'empty' : undefined) })
    } catch (e) {
      // Too long to send: only a new conversation helps, as the note above the input says.
      const long = e instanceof FreeError && e.refusal === 'long'
      if (long) setFull(true)
      change({ running: false, problem: long || ctrl.signal.aborted ? 'stopped' : explain?.(e) ?? 'network' })
    } finally {
      if (running.current === ctrl) running.current = null
    }
  }

  // Records handed over by a page start a review of their own.
  const start = useRef(ask)
  useEffect(() => { start.current = ask })
  useEffect(() => {
    if (!review || editing) return
    onReviewTaken()
    // Replaces whatever was running; the earlier conversation stays on screen above it.
    running.current?.abort()
    running.current = null
    void start.current(review.q ? fill(t.reviewAsk, { q: review.q }) : t.reviewAskPlain, settings, review.works)
  }, [review, settings, editing, onReviewTaken, t])

  function submit(e?: FormEvent) {
    e?.preventDefault()
    const q = draft.trim()
    if (!q || busy || full) return
    setDraft('')
    void ask(q, settings)
  }

  function applySettings(s: Settings) {
    saveSettings(s)
    // A conversation belongs to the service and the account that hold it.
    if (settings.provider !== s.provider || (settings.key !== s.key && (history.current.length || running.current))) restart()
    setSettings(s)
    setEditing(false)
  }

  return (
    <div ref={box} className="ai no-print" role="dialog" aria-labelledby={titleId} hidden={!open} onKeyDown={e => { if (e.key === 'Escape' && !e.nativeEvent.isComposing) onClose() }}>
      <div className="ai__head">
        <h2 id={titleId}>{t.title}</h2>
        {!editing && <>
          {turns.length > 0 && <button type="button" className="ai__icon" aria-label={t.newChat} title={t.newChat} onClick={restart}><Plus aria-hidden /></button>}
          <button type="button" className="ai__icon" aria-label={t.settings} title={t.settings} onClick={() => setEditing(true)}><GearSix aria-hidden /></button>
        </>}
        <button type="button" className="ai__icon" aria-label={t.close} title={t.close} onClick={onClose}><X aria-hidden /></button>
      </div>

      {editing ? (
        <Setup t={t} locale={locale} current={settings} waiting={!!review} onSave={applySettings} onCancel={() => setEditing(false)}
          onRemove={() => { clearSettings(); restart(); setSettings(FREE); setEditing(false) }} />
      ) : (
        <>
          <div ref={log} className="ai__log" role="log" aria-busy={busy}>
            {!turns.length && (
              <div className="ai__intro">
                <p>{t.intro}</p>
                {settings.provider === 'free' && (
                  <p>{fill(t.freeIntro, { n: FREE_QUESTIONS })} <Link href={localizedHref(locale, '/privacy/#ai-assistant')} className="tlink">{t.privacy}</Link></p>
                )}
                <ul>{TASKS.map(({ id, Icon }) => (
                  <li key={id}><button type="button" onClick={() => { void ask(t.examples[id][1], settings) }}>
                    <Icon aria-hidden /><span><b>{t.examples[id][0]}</b>{t.examples[id][1]}</span>
                  </button></li>
                ))}</ul>
              </div>
            )}
            {turns.map(x => <TurnView key={x.id} x={x} t={t} locale={locale} onOwnKey={() => setEditing(true)} onFollow={() => { if (window.matchMedia('(max-width: 639px)').matches) onClose() }} />)}
          </div>
          {full && <p className="ai__full">{t.full} <button type="button" className="tlink" onClick={restart}>{t.newChat}</button></p>}
          <form className="ai__form" onSubmit={submit}>
            <textarea data-first="" rows={2} maxLength={2000} value={draft} disabled={full} aria-label={t.placeholder} placeholder={t.placeholder}
              onChange={e => setDraft(e.target.value)}
              // Enter also confirms a word in Chinese, Japanese and Korean input; that Enter must not send.
              onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); submit() } }} />
            {busy
              ? <button type="button" className="ai__send" aria-label={t.stop} title={t.stop} onClick={() => running.current?.abort()}><Stop weight="fill" aria-hidden /></button>
              : <button type="submit" className="ai__send" aria-label={t.send} title={t.send} disabled={!draft.trim() || full}><ArrowUp aria-hidden /></button>}
          </form>
          <p className="ai__note">{fill(t.disclaimer, { name: PROVIDERS[settings.provider].name })}{settings.provider === 'free' && left !== null && ` ${fill(t.freeLeft, { n: left })}`}</p>
        </>
      )}
    </div>
  )
}

function Setup({ t, locale, current, waiting, onSave, onCancel, onRemove }: {
  t: Words; locale: Locale; current: Settings; waiting: boolean; onSave: (s: Settings) => void; onCancel: () => void; onRemove: () => void
}) {
  const id = useId()
  const [provider, setProvider] = useState<ProviderId>(current.provider)
  const [key, setKey] = useState(current.key)
  const [remember, setRemember] = useState(current.remember)
  const [bad, setBad] = useState(false)
  const p = PROVIDERS[provider]

  function choose(x: ProviderId) {
    // Models of one service share its key.
    if (PROVIDERS[x].keysUrl !== p.keysUrl) setKey(PROVIDERS[current.provider].keysUrl === PROVIDERS[x].keysUrl ? current.key : '')
    setProvider(x)
    setBad(false)
  }

  function submit(e: FormEvent) {
    e.preventDefault()
    if (provider === 'free') { onSave(FREE); return }
    const clean = cleanKey(key)
    if (clean) onSave({ provider, key: clean, remember })
    else setBad(true)
  }

  return (
    <form className="ai__setup" onSubmit={submit} noValidate>
      <p>{t.setupIntro}</p>
      {waiting && <p className="ai__waiting">{t.waiting}</p>}
      <fieldset>
        <legend>{t.provider}</legend>
        <div className="ai__services">
          {PROVIDER_IDS.map(x => (
            <label key={x}>
              <input type="radio" name={`${id}-p`} checked={provider === x} onChange={() => choose(x)} />
              <span>{x === 'free' ? t.free : PROVIDERS[x].name}</span>
            </label>
          ))}
        </div>
        <p className="ai__hint" aria-live="polite">{provider === 'free' ? fill(t.freeNote, { n: FREE_QUESTIONS }) : t.providerNote[provider === 'deepseek' || provider === 'claude' || provider === 'kimi' || provider === 'kimi-cn' ? provider : 'openrouter']}</p>
      </fieldset>
      {provider !== 'free' && <>
      <div>
        <label htmlFor={`${id}-k`} className="ai__label">{fill(t.key, { name: p.service })}</label>
        <input id={`${id}-k`} data-first="" type="password" className="input" value={key} autoComplete="off" spellCheck={false} placeholder="sk-…"
          aria-invalid={bad} aria-describedby={bad ? `${id}-e` : undefined} onChange={e => { setKey(e.target.value); setBad(false) }} />
        {bad && <p id={`${id}-e`} role="alert" className="ai__problem"><Warning aria-hidden /> {t.keyInvalid}</p>}
        <p className="ai__hint"><a href={p.keysUrl} target="_blank" rel="noopener noreferrer" className="tlink">{fill(t.getKey, { name: p.service })}</a></p>
      </div>
      <label className="ai__choice">
        <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} />
        <span>{t.remember}<small>{t.rememberHint}</small></span>
      </label>
      </>}
      <ul className="ai__terms">
        {provider !== 'free' && <li>{t.keyNote}</li>}
        <li>{fill(t.dataNote, { company: p.company })} <a href={p.privacyUrl} target="_blank" rel="noopener noreferrer" className="tlink">{fill(t.providerPrivacy, { name: p.service })}</a></li>
        <li><Link href={localizedHref(locale, '/privacy/#ai-assistant')} className="tlink">{t.privacy}</Link></li>
      </ul>
      <div className="ai__acts">
        <button type="submit" className="btn btn-primary">{t.save}</button>
        <button type="button" className="btn" onClick={onCancel}>{t.cancel}</button>
        {current.provider !== 'free' && <button type="button" className="btn" onClick={onRemove}>{t.removeKey}</button>}
      </div>
    </form>
  )
}

/** When the free questions start again (00:00 UTC), on the visitor's clock. */
function resetTime(locale: Locale): string {
  return new Date(new Date().setUTCHours(24, 0, 0, 0)).toLocaleTimeString(HTML_LANG[locale], { hour: '2-digit', minute: '2-digit' })
}

function TurnView({ x, t, locale, onFollow, onOwnKey }: { x: Turn; t: Words; locale: Locale; onFollow: () => void; onOwnKey: () => void }) {
  const [copied, setCopied] = useState(false)
  const a = x.answer
  const works = x.cited.flatMap(f => (f.kind === 'work' ? [f.work] : []))
  const anchor = (n: number) => `ai-${x.id}-${n}`

  // The text with its numbers, then the references written by the site from the registry records.
  const asText = () => [
    `# ${x.question}`, a ? answerText(a) : '', `## ${t.references}`,
    x.cited.map((f, i) => `[${i + 1}] ${f.kind === 'work' ? generateCitationText(workToArticle(f.work), 'apa') : `${f.journal.title}. ISSN ${f.journal.key}`}`).join('\n\n'),
    t.exportNote,
  ].join('\n\n') + '\n'

  async function copy() {
    try { await navigator.clipboard.writeText(asText()); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch { /* no clipboard: the download remains */ }
  }

  return (
    <div className="ai__turn">
      <p className="ai__question">{x.question}{x.given > 0 && <small>{fill(t.reviewCount, { n: x.given })}</small>}</p>
      {x.searches.length > 0 && (
        <ul className="ai__searches">
          {x.searches.map((s, i) => (
            <li key={i}><MagnifyingGlass aria-hidden /><span>{s.kind === 'journals' ? t.searchedJournals : t.searchedPublications} <Link href={localizedHref(locale, searchPath(s))} className="tlink" onClick={onFollow}>{s.q}</Link></span></li>
          ))}
        </ul>
      )}
      {x.running && <p className="ai__wait">{t.working}</p>}
      {a?.paragraphs.map((p, i) => {
        const body = p.pieces.map((c, j) => {
          if (!('ref' in c)) return c.text
          const n = a.refs.indexOf(c.ref) + 1
          return <a key={j} className="ai__ref" href={`#${anchor(n)}`} aria-label={fill(t.toRecord, { n })} onClick={e => { e.preventDefault(); document.getElementById(anchor(n))?.scrollIntoView({ block: 'center' }) }}>{n}</a>
        })
        return p.heading ? <h3 key={i} className="ai__h">{body}</h3> : <p key={i} className={p.item ? 'ai__p--item' : undefined}>{body}</p>
      })}
      {!!a?.dropped && <p className="ai__hint">{t.dropped}</p>}
      {a && !x.problem && !x.searches.length && !x.given && !x.cited.length && <p className="ai__hint">{t.unsearched}</p>}
      {x.problem && <p className="ai__problem" role="alert"><Warning aria-hidden /> <span>{fill(t.problems[x.problem], { time: resetTime(locale) })}
        {(x.problem === 'daily' || x.problem === 'site') && <> <button type="button" className="tlink" onClick={onOwnKey}>{t.ownKey}</button></>}</span></p>}
      {x.cited.length > 0 && (
        <>
          <h3 className="ai__label">{t.records}</h3>
          <ol className="ai__records">{x.cited.map((f, i) => <li key={f.ref} id={anchor(i + 1)}><Record f={f} t={t} locale={locale} onFollow={onFollow} /></li>)}</ol>
          <div className="ai__acts">
            <button type="button" className="btn btn-sm" onClick={copy}>{copied ? <Check aria-hidden /> : <Copy aria-hidden />} {copied ? t.copied : t.copy}</button>
            <button type="button" className="btn btn-sm" onClick={() => download('posi-ai-review.md', asText(), 'text/markdown')}><DownloadSimple aria-hidden /> Markdown</button>
            {works.length > 0 && <button type="button" className="btn btn-sm" onClick={() => download('posi-ai-references.ris', works.map(toRis).join('\n'), 'application/x-research-info-systems')}><DownloadSimple aria-hidden /> RIS</button>}
          </div>
        </>
      )}
    </div>
  )
}

function Record({ f, t, locale, onFollow }: { f: Found; t: Words; locale: Locale; onFollow: () => void }) {
  const issnMap = usePosiIssnMap()
  const href = (p: string) => localizedHref(locale, p)
  if (f.kind === 'journal') {
    const j = f.journal
    return (
      <>
        <Link href={href(journalHref(j.key))} className="ai__title" onClick={onFollow}>{j.title}</Link>
        <p className="ai__meta">{[j.publisher, `ISSN ${j.key}`, j.oa ? t.openAccess : null].filter(Boolean).join(' · ')}</p>
        <PosiGrades tier={matchIssn(issnMap, [j.key])?.k === 'core' ? 'core' : 'indexed'} ajr={j.ajr} quartile={j.quartile} quartileProvisional={j.status === 'provisional'}
          zone={j.zone} zoneStatus={j.zoneStatus ?? 'not_assigned'} locale={locale} />
      </>
    )
  }
  const { work: w, grades: g } = f
  const names = w.authorships.map(a => a.author.display_name)
  const title = w.title || t.untitled
  // Records of these two registries have no page on the site (as in WorkItem).
  const outside = /^(europepmc|semanticscholar):/.test(w.id)
  const landing = w.primary_location?.landing_page_url
  return (
    <>
      {!outside ? <Link href={href(`/work/?id=${shortId(w)}`)} className="ai__title" onClick={onFollow}>{title}</Link>
        : landing ? <a href={landing} target="_blank" rel="noopener noreferrer" className="ai__title">{title}</a>
        : <span className="ai__title">{title}</span>}
      <p className="ai__meta">{[names.slice(0, 3).join(', ') + (names.length > 3 ? ' …' : ''), w.primary_location?.source?.display_name, w.publication_year, fill(t.citations, { n: fmt(w.cited_by_count, locale) })].filter(Boolean).join(' · ')}</p>
      <p className="ai__meta">
        <span className={f.access === 'closed' || f.access === 'unknown' ? undefined : 'ai__oa'}>{f.access === 'closed' ? <Lock aria-hidden /> : f.access === 'unknown' ? null : <LockOpen aria-hidden />} {t.access[f.access]}</span>
        {w.is_retracted && <span className="ai__retracted"><Warning aria-hidden /> {t.retracted}</span>}
      </p>
      {f.journalKey && <PosiGrades tier={matchIssn(issnMap, [f.journalKey])?.k === 'core' ? 'core' : 'indexed'} ajr={g?.ajr?.[0]} quartile={g?.q} quartileProvisional={g?.st === 'provisional'}
        zone={g?.z} zoneStatus={g?.zs ?? 'not_assigned'} locale={locale} />}
    </>
  )
}
