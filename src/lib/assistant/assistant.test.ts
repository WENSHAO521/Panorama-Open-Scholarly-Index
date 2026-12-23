import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import type Anthropic from '@anthropic-ai/sdk'
import { accessOf, findAccess } from './access.ts'
import { answerText, checkAnswer, doisIn } from './answer.ts'
import { chatClient } from './chat.ts'
import { failureOf } from './failure.ts'
import { cleanKey, PROVIDERS } from './providers.ts'
import { parseCall, searchPath, type SearchQuery } from './tools.ts'
import { runTurn, type Create } from './turn.ts'

const refs = new Set(['R1', 'R2'])
const dois = new Set(['10.1234/abc.5'])
const plain = (a: ReturnType<typeof checkAnswer>) => a.paragraphs.map(p => p.pieces.map(x => ('ref' in x ? `<${x.ref}>` : x.text)).join(''))

test('the deployed CSP permits the AI services and nothing wider', () => {
  const headers = readFileSync(new URL('../../../public/_headers', import.meta.url), 'utf8')
  const sources = (/connect-src\s+([^;]+);/.exec(headers)?.[1] ?? '').split(/\s+/)
  for (const p of Object.values(PROVIDERS)) if (p.id !== 'free') assert.ok(sources.includes(new URL(p.url).origin), p.id)
})

test('every language of the privacy policy names the AI services', () => {
  for (const l of ['en', 'zh-Hans', 'zh-Hant', 'ko', 'ja', 'es', 'fr']) {
    const page = readFileSync(new URL(`../../components/views/docs/${l}/Privacy.tsx`, import.meta.url), 'utf8')
    assert.match(page, /id="ai-assistant"/, l)
    for (const p of Object.values(PROVIDERS)) assert.ok(page.includes(p.id === 'free' ? 'workers-ai/platform/data-usage' : p.privacyUrl), `${l}: ${p.id}`)
  }
})

test('known references become links, grouped ones too', () => {
  const a = checkAnswer('**Two** *peer* studies fit [R1, R2]. The second is newer. [R2]', refs, dois)
  assert.deepEqual(plain(a), ['Two peer studies fit <R1><R2>. The second is newer <R2>.'])
  assert.deepEqual(a.refs, ['R1', 'R2'])
  assert.equal(a.dropped, 0)
})

test('a sentence with an unknown reference, DOI or address is left out', () => {
  const a = checkAnswer('Good [R1]. Invented [R9]. See 10.9999/fake. Look at https://example.org/x now. Known https://doi.org/10.1234/ABC.5.', refs, dois)
  assert.deepEqual(plain(a), ['Good <R1>. Known https://doi.org/10.1234/ABC.5.'])
  assert.equal(a.dropped, 3)
})

test('Chinese sentences are checked one by one', () => {
  const a = checkAnswer('第一篇相關［R1］。第二篇是虛構的【R7】。\n- 另見 [R2]', refs, dois)
  assert.deepEqual(plain(a), ['第一篇相關<R1>。', '另見 <R2>'])
  assert.equal(a.paragraphs[1].item, true)
  assert.equal(a.dropped, 1)
})

test('a review keeps its headings, except over an empty section, and is numbered by appearance', () => {
  const a = checkAnswer('## Themes\nTrust matters [R2]. Speed too [R1].\n\n## Gaps\nNobody studied it [R8].', refs, dois)
  assert.deepEqual(a.paragraphs.map(p => p.heading), [true, false])
  assert.equal(answerText(a), '## Themes\n\nTrust matters [1]. Speed too [2].')
})

test('tool input is checked before it is used', () => {
  assert.equal(parseCall('search_publications', { query: '  ' }), null)
  assert.equal(parseCall('search_publications', null), null)
  assert.equal(parseCall('delete_everything', { query: 'x' }), null)
  assert.deepEqual(parseCall('search_journals', { query: 'Q1 education' }), { kind: 'journals', q: 'education', oa: false, quartile: 'Q1' })
  assert.equal(parseCall('search_journals', { query: 'Q1' }), null)
  const q = parseCall('search_publications', { query: 'open  peer review', from_year: 2026, to_year: 2021, type: 'nonsense', open_access: true, journal_issn: 'x' })
  assert.deepEqual(q, { kind: 'publications', q: 'open peer review', from: 2021, to: 2026, type: undefined, oa: true, sort: 'relevance', issn: undefined })
  assert.equal(searchPath(q!), '/publications/?q=open+peer+review&from=2021&to=2026&oa=1')
  assert.equal(searchPath(parseCall('search_journals', { query: 'education' })!), '/journals/?q=education')
  assert.equal(searchPath(parseCall('search_journals', { query: 'education', quartile: 'Q1', open_access: true })!), '/journals/?q=education&oa=1&quartile=Q1')
})

test('a key must fit in a request header', () => {
  assert.equal(cleanKey(' sk-abc12345\n'), 'sk-abc12345')
  assert.equal(cleanKey('金鑰sk-abc12345'), null)
  assert.equal(cleanKey('sk abc 12345'), null)
})

const usage = { input_tokens: 10, output_tokens: 5 }
const reply = (stop_reason: string, content: unknown[]) => ({ stop_reason, content, usage }) as unknown as Anthropic.Message
const call = (id: string, query: string) => ({ type: 'tool_use', id, name: 'search_publications', input: { query } })
function turn(replies: Anthropic.Message[], search: (q: SearchQuery) => Promise<string> = async () => '[R1] A', ctrl = new AbortController()) {
  const bodies: Anthropic.MessageCreateParamsNonStreaming[] = []
  const create: Create = async body => { bodies.push(structuredClone(body)); return replies[Math.min(bodies.length, replies.length) - 1] }
  const history: Anthropic.MessageParam[] = [{ role: 'user', content: 'before' }, { role: 'assistant', content: 'ok' }]
  return { bodies, history, ctrl, done: runTurn({ create, search, model: 'm', system: 's', history, question: 'q', signal: ctrl.signal }) }
}

test('a turn answers all parallel calls in one message and keeps the whole reply', async () => {
  const thinking = { type: 'thinking', thinking: '', signature: 'x' }
  const t = turn([reply('tool_use', [thinking, call('a', 'one'), call('b', 'two')]), reply('end_turn', [{ type: 'text', text: 'See [R1].' }])])
  const r = await t.done
  assert.equal(r.text, 'See [R1].')
  assert.equal(r.problem, undefined)
  assert.equal(r.searches.length, 2)
  assert.equal(r.messages.length, 6)
  assert.deepEqual((r.messages[3].content as unknown[])[0], thinking)
  assert.deepEqual((r.messages[4].content as Anthropic.ToolResultBlockParam[]).map(x => x.tool_use_id), ['a', 'b'])
  assert.equal(t.history.length, 2)
})

test('the number of searches can be limited', async () => {
  const bodies: Anthropic.MessageCreateParamsNonStreaming[] = []
  const create: Create = async body => {
    bodies.push(structuredClone(body))
    return body.tool_choice?.type === 'none' ? reply('end_turn', [{ type: 'text', text: 'Done.' }]) : reply('tool_use', ['a', 'b', 'c'].map(x => call(x, x)))
  }
  const r = await runTurn({ create, search: async () => '[R1] A', model: 'm', system: 's', history: [], question: 'q', signal: new AbortController().signal, maxSearches: 2 })
  assert.equal(r.text, 'Done.')
  assert.equal(r.searches.length, 2)
  assert.equal(bodies.length, 2)
})

test('a failed search is reported to the model, not thrown', async () => {
  const r = await turn([reply('tool_use', [call('a', 'one')]), reply('end_turn', [{ type: 'text', text: 'Nothing.' }])], async () => { throw new Error('down') }).done
  assert.equal((r.messages[4].content as Anthropic.ToolResultBlockParam[])[0].is_error, true)
})

test('the searches end, and an unfinished or refused turn leaves the conversation as it was', async () => {
  const endless = turn([reply('tool_use', [call('a', 'again')])])
  const r = await endless.done
  assert.equal(endless.bodies.length, 5)
  assert.deepEqual(endless.bodies.at(-1)!.tool_choice, { type: 'none' })
  assert.equal(r.problem, 'empty')
  assert.equal(r.messages, endless.history)
  const refused = turn([reply('refusal', [])])
  assert.equal((await refused.done).problem, 'refused')
  assert.equal((await refused.done).messages, refused.history)
  assert.equal((await turn([reply('max_tokens', [{ type: 'text', text: 'Half' }])]).done).problem, 'cut')
})

test('stopping during a search ends the turn', async () => {
  const ctrl = new AbortController()
  const t = turn([reply('tool_use', [call('a', 'one')])], async () => { ctrl.abort(); throw new Error('aborted') }, ctrl)
  await assert.rejects(t.done, { name: 'AbortError' })
})

test('the access route comes from the sources: Unpaywall is asked only when the record does not state it', async t => {
  assert.equal(accessOf('hybrid', true), 'hybrid')
  assert.equal(accessOf('closed', false), 'closed')
  assert.equal(accessOf('unknown', false), 'unknown')
  let asked = 0, answer: object = { oa_status: 'closed', is_oa: false }
  t.mock.method(globalThis, 'fetch', async () => { asked++; return Response.json(answer) })
  const signal = new AbortController().signal
  const oa = (oa_status: string, is_oa: boolean) => ({ open_access: { oa_status, is_oa, oa_url: null } })
  assert.equal(await findAccess(oa('gold', true), '10.1234/a', signal), 'gold')
  assert.equal(asked, 0)
  assert.equal(await findAccess(oa('unknown', false), '10.1234/a', signal), 'closed')
  assert.equal(await findAccess(oa('unknown', true), '10.1234/a', signal), 'open')
  answer = { oa_status: 'hybrid', is_oa: true }
  assert.equal(await findAccess(oa('unknown', true), '10.1234/a', signal), 'hybrid')
})

test('a chat-format service gets its own reply back unchanged, and tool results as tool messages', async t => {
  const sent: { messages: object[]; tools?: unknown[]; tool_choice?: string }[] = []
  const first = { role: 'assistant', content: null, reasoning_details: [{ type: 'reasoning.encrypted', data: 'zz' }], tool_calls: [{ id: 'c1', type: 'function', function: { name: 'search_publications', arguments: '{"query":"x"}' } }] }
  const answers = [
    { choices: [{ finish_reason: 'stop', message: first }], usage: { prompt_tokens: 5, completion_tokens: 2 } },
    { choices: [{ finish_reason: 'stop', message: { role: 'assistant', content: 'See [R1].' } }], usage: { prompt_tokens: 9, completion_tokens: 3 } },
  ]
  t.mock.method(globalThis, 'fetch', async (_: string, init: RequestInit) => { sent.push(JSON.parse(String(init.body))); return Response.json(answers[sent.length - 1]) })
  const r = await runTurn({ create: chatClient(PROVIDERS.gemini, 'k'), search: async () => '[R1] A', model: 'm', system: 's', history: [], question: 'q', signal: new AbortController().signal })
  assert.equal(r.text, 'See [R1].')
  assert.equal(r.size, 12)
  assert.deepEqual(sent[1].messages, [{ role: 'system', content: 's' }, { role: 'user', content: 'q' }, first, { role: 'tool', tool_call_id: 'c1', content: '[R1] A' }])
  assert.equal(sent[0].tool_choice, 'auto')
})

test('failures are told apart by status, and an empty account by its message', async t => {
  assert.equal(failureOf(401, 'Invalid Authentication'), 'key')
  assert.equal(failureOf(403, 'Request not allowed'), 'denied')
  assert.equal(failureOf(429, 'exceeded_current_quota_error'), 'credit')
  assert.equal(failureOf(429, 'rate limit'), 'limit')
  assert.equal(failureOf(402, ''), 'credit')
  assert.equal(failureOf(undefined, 'Connection error.'), 'network')
  t.mock.method(globalThis, 'fetch', async () => Response.json({ error: { code: 429, message: 'busy' } }))
  const body = { model: 'm', max_tokens: 1, system: 's', messages: [], tools: [] }
  await assert.rejects(chatClient(PROVIDERS.chatgpt, 'k')(body, { signal: new AbortController().signal }), { status: 429 })
})

test('a DOI with brackets is recognised, whatever punctuation follows it, and a range of references is read as each of them', () => {
  const lancet = new Set(doisIn('Is 10.1016/S0140-6736(20)30183-5, open?'))
  assert.deepEqual([...lancet], ['10.1016/s0140-6736(20)30183-5'])
  for (const s of ['No record of 10.1016/S0140-6736(20)30183-5.', '(DOI: 10.1016/S0140-6736(20)30183-5) was not found.', '未找到 10.1016/S0140-6736(20)30183-5。']) assert.deepEqual(plain(checkAnswer(s, new Set(), lancet)), [s])
  assert.equal(checkAnswer('See 10.1016/S0140-6736(20)30183-55.', new Set(), lancet).dropped, 1)
  const refs = new Set(['R1', 'R2', 'R3'])
  assert.deepEqual(checkAnswer('All agree [R1-R3].', refs, new Set()).refs, ['R1', 'R2', 'R3'])
  for (const s of ['All agree [R1–R4].', 'All agree [R1-R99].', 'All agree [R3-R1].']) assert.equal(checkAnswer(s, refs, new Set()).dropped, 1)
})
