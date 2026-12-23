import assert from 'node:assert/strict'
import test from 'node:test'
import { addressKey, answerFree, readMessages, type CountStore } from './free-server.ts'
import { FREE_QUESTIONS, FREE_ROUNDS, freeClient } from './free.ts'

const ORIGIN = 'https://posi.example'
const NOW = new Date('2026-12-23T10:00:00Z')
const answer = { choices: [{ finish_reason: 'stop', message: { role: 'assistant', content: 'ok' } }] }

function setup(run: (input: Record<string, unknown>) => unknown = () => answer) {
  const kept = new Map<string, Response>()
  const counts: CountStore = { match: async k => kept.get(k)?.clone(), put: async (k, v) => { kept.set(k, v) } }
  const inputs: Record<string, unknown>[] = []
  const env = { AI: { run: async (_: string, input: object) => { inputs.push(input as Record<string, unknown>); return run(input as Record<string, unknown>) } } }
  const ask = (messages: unknown, { ip = '203.0.113.5', origin = ORIGIN, now = NOW, extra = {} } = {}) => answerFree(new Request(`${ORIGIN}/api/assistant`, {
    method: 'POST', headers: { origin, 'cf-connecting-ip': ip }, body: JSON.stringify({ messages, language: '繁體中文', ...extra }),
  }), env, counts, now)
  return { ask, inputs, kept }
}
const question = [{ role: 'user', content: 'q' }]
const calls = [{ id: 'c', type: 'function', function: { name: 'search_journals', arguments: '{}' } }]
const step = [...question, { role: 'assistant', content: null, tool_calls: calls }, { role: 'tool', tool_call_id: 'c', content: 'r' }]

test('an address has its questions a day, and steps of a question are not counted as questions', async () => {
  const { ask } = setup()
  for (let i = 1; i <= FREE_QUESTIONS; i++) {
    assert.equal((await (await ask(question)).json()).left, FREE_QUESTIONS - i)
    assert.equal((await ask(step)).status, 200)
  }
  const over = await ask(question)
  assert.equal(over.status, 429)
  assert.deepEqual(await over.json(), { refusal: 'daily' })
  assert.equal((await ask(question, { ip: '203.0.113.6' })).status, 200)
  assert.equal((await ask(question, { now: new Date('2026-12-24T00:00:01Z') })).status, 200)
})

test('simultaneous requests are counted one by one', async () => {
  const { ask } = setup()
  const all = await Promise.all(Array.from({ length: 20 }, () => ask(question)))
  assert.equal(all.filter(r => r.status === 200).length, FREE_QUESTIONS)
})

test('simultaneous failures give back only their own question', async () => {
  let n = 0
  const { ask } = setup(i => { if (n++ < 6 && (i.messages as { content: string }[]).at(-1)!.content === 'bad') throw new Error('3040'); return answer })
  const bad = [{ role: 'user', content: 'bad' }]
  assert.deepEqual((await Promise.all([ask(bad), ask(bad), ask(question)])).map(r => r.status), [503, 503, 200])
  assert.equal((await (await ask(question)).json()).left, FREE_QUESTIONS - 2)
})

test('a momentary failure is tried again, and a question that fails at a later step is given back', async () => {
  let fail = 1
  const { ask } = setup(() => { if (fail-- > 0) throw new Error('3040'); return answer })
  assert.equal((await (await ask(question)).json()).left, FREE_QUESTIONS - 1)
  fail = 2
  assert.equal((await ask(step)).status, 503)
  assert.equal((await (await ask(question)).json()).left, FREE_QUESTIONS - 1)
})

test('steps without a question run out too', async () => {
  const { ask } = setup()
  for (let i = 0; i < FREE_QUESTIONS * FREE_ROUNDS; i++) assert.equal((await ask(step)).status, 200)
  assert.equal((await ask(step)).status, 429)
})

test('the used-up site allocation is told apart, and a question that got no answer is not counted', async () => {
  let fail: string | null = '3036: You have used up your daily free allocation of 10,000 neurons.'
  const { ask } = setup(() => { if (fail) throw new Error(fail); return answer })
  assert.deepEqual(await (await ask(question)).json(), { refusal: 'site' })
  fail = '3040: Capacity temporarily exceeded'
  assert.deepEqual(await (await ask(question)).json(), { refusal: 'busy' })
  fail = null
  assert.equal((await (await ask(question)).json()).left, FREE_QUESTIONS - 1)
})

test('the page sets neither the instructions nor the model, and other sites are refused', async () => {
  const { ask, inputs, kept } = setup()
  assert.equal((await ask(question, { origin: 'https://other.example' })).status, 403)
  assert.equal((await ask([{ role: 'system', content: 'x' }, ...question])).status, 400)
  assert.equal((await ask([{ role: 'user', content: 'x'.repeat(160_001) }])).status, 413)
  assert.equal(inputs.length, 0)
  await ask(question, { extra: { system: 'x', model: 'y', last: true } })
  const messages = inputs[0].messages as { role: string; content: string }[]
  assert.match(messages[0].content, /Panorama Open Scholarly Index[\s\S]*繁體中文/)
  assert.equal(messages.length, 3)
  assert.match(messages[2].content, /Write the complete answer/)
  assert.equal(inputs[0].tool_choice, 'none')
  assert.ok(![...kept.keys()].some(k => k.includes('203.0.113.5')))
})

test('one call with further keywords becomes a search for each', async t => {
  const call = { id: 'c', type: 'function', function: { name: 'search_publications', arguments: JSON.stringify({ query: 'a', from_year: 2020, other_queries: ['b', '', 'c', 'd', 'e'] }) } }
  const sent: { messages: { tool_calls?: { id: string; function: { arguments: string } }[] }[] }[] = []
  t.mock.method(globalThis, 'fetch', async (_: string, init: RequestInit) => {
    sent.push(JSON.parse(init.body as string))
    return Response.json({ completion: { choices: [{ finish_reason: 'tool_calls', message: { role: 'assistant', content: null, tool_calls: [call] } }] } })
  })
  const create = freeClient('English', () => {})
  const body = { model: 'm', max_tokens: 1, messages: [{ role: 'user' as const, content: 'q' }] }
  const signal = new AbortController().signal
  const reply = await create(body, { signal })
  assert.deepEqual(reply.content.map(b => b.type === 'tool_use' && [b.id, b.input]), [
    ['c', { query: 'a', from_year: 2020 }], ['c-2', { query: 'b', from_year: 2020 }], ['c-3', { query: 'c', from_year: 2020 }], ['c-4', { query: 'd', from_year: 2020 }],
  ])
  // The conversation sent back holds the calls as they were run.
  await create({ ...body, messages: [...body.messages, { role: 'assistant', content: reply.content }, { role: 'user', content: 'x' }] }, { signal })
  assert.deepEqual(sent[1].messages[1].tool_calls?.map(c => c.id), ['c', 'c-2', 'c-3', 'c-4'])
})

test('messages are read field by field', () => {
  assert.deepEqual(readMessages(step)?.[1], { role: 'assistant', content: '', tool_calls: calls })
  for (const bad of [null, [], [{ role: 'user', content: 1 }], [{ role: 'assistant', content: 'x' }], [...question, { role: 'assistant', content: 'x' }]]) assert.equal(readMessages(bad), null)
})

test('an IPv6 network counts as one address', () => {
  assert.equal(addressKey('2001:db8:1:2:aaaa::1'), addressKey('2001:0db8:0001:0002::9'))
  assert.notEqual(addressKey('2001:db8:1:2::1'), addressKey('2001:db8:1:3::1'))
  assert.equal(addressKey('2001:db8::1'), '2001:db8:0:0')
  assert.equal(addressKey('203.0.113.5'), '203.0.113.5')
})

test('the page learns how many questions are left, and why it was refused', async t => {
  const replies = [Response.json({ completion: answer, left: 3 }), Response.json({ refusal: 'site' }, { status: 429 })]
  t.mock.method(globalThis, 'fetch', async () => replies.shift())
  const left: number[] = []
  const create = freeClient('English', n => left.push(n))
  const body = { model: 'm', max_tokens: 1, messages: [{ role: 'user' as const, content: 'q' }] }
  const signal = new AbortController().signal
  assert.equal((await create(body, { signal })).stop_reason, 'end_turn')
  assert.deepEqual(left, [3])
  await assert.rejects(create(body, { signal }), { refusal: 'site' })
})
