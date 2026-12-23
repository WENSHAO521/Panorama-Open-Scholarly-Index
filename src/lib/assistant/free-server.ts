// The assistant's free use, on the server (functions/api/assistant.ts). The model runs on Cloudflare Workers AI, whose free
// allocation (10,000 neurons a day for the whole account, reset at 00:00 UTC) also ends the free use for the day: on the
// Workers Free plan Cloudflare refuses further requests and charges nothing.
//
// This is not an open door to the model: the instructions, the tools, the model and the length are set here, and only the
// conversation is taken from the page. The count per IP address is kept in the cache of the Cloudflare location that
// answers, which needs no database; it is a fair-use limit, not an exact one.

import { FREE_QUESTIONS, FREE_ROUNDS, FREE_SEARCHES, FREE_SIZE, type FreeRefusal } from './free.ts'
import { systemPrompt } from './turn.ts'
import { TOOLS } from './tools.ts'

// Compared on 2026-12-23 with the same questions: GLM-4.7-Flash wrote reviews without references, and gpt-oss-120b used
// about four times the allocation and sometimes answered in the wrong language.
export const FREE_MODEL = '@cf/google/gemma-4-26b-a4b-it'
// A small model otherwise goes on announcing searches, or writes a review without references.
const LAST = 'There are no more searches. Write the complete answer to my question now, from the records above only, in the language of my question. Put the reference, such as [R3], in every sentence that says something about the literature; leave out what no record supports.'
// It also makes one call at a time and would write a review from its first search alone, so one call can hold several.
const FREE_TOOLS = TOOLS.map(t => ({
  type: 'function',
  function: {
    name: t.name, description: t.description,
    parameters: t.name !== 'search_publications' ? t.input_schema : {
      ...t.input_schema,
      properties: {
        ...(t.input_schema.properties as object),
        other_queries: { type: 'array', items: { type: 'string' }, maxItems: FREE_SEARCHES - 1, description: 'Required for a literature review: two or three further sets of keywords for the same topic, such as a method, an effect or a synonym. Leave out for any other question.' },
      },
    },
  },
}))
const MAX_MESSAGES = 60

export interface CountStore {
  match(key: string): Promise<Response | undefined>
  put(key: string, value: Response): Promise<void>
}
export interface FreeEnv {
  AI: { run(model: string, input: object): Promise<unknown> }
}

interface ToolCall { id: string; type: 'function'; function: { name: string; arguments: string } }
type Message =
  | { role: 'user'; content: string }
  | { role: 'assistant'; content: string; tool_calls?: ToolCall[] }
  | { role: 'tool'; tool_call_id: string; content: string }

const isText = (v: unknown): v is string => typeof v === 'string'

/** The conversation from the page with only the fields the model needs, or null when it is not one. */
export function readMessages(raw: unknown): Message[] | null {
  if (!Array.isArray(raw) || !raw.length || raw.length > MAX_MESSAGES) return null
  const out: Message[] = []
  for (const m of raw as Record<string, unknown>[]) {
    if (m?.role === 'user' && isText(m.content)) out.push({ role: 'user', content: m.content })
    else if (m?.role === 'tool' && isText(m.content) && isText(m.tool_call_id)) out.push({ role: 'tool', tool_call_id: m.tool_call_id, content: m.content })
    else if (m?.role === 'assistant') {
      const calls: ToolCall[] = []
      for (const c of Array.isArray(m.tool_calls) ? m.tool_calls as Partial<ToolCall>[] : []) {
        if (!isText(c?.id) || !isText(c.function?.name) || !isText(c.function.arguments)) return null
        calls.push({ id: c.id, type: 'function', function: { name: c.function.name, arguments: c.function.arguments } })
      }
      out.push({ role: 'assistant', content: isText(m.content) ? m.content : '', ...(calls.length ? { tool_calls: calls } : {}) })
    } else return null
  }
  return out[0].role === 'user' && out.at(-1)!.role !== 'assistant' ? out : null
}

/** One home or office usually holds a whole /64 of IPv6 addresses, so it counts as one. */
export function addressKey(ip: string): string {
  if (!ip.includes(':')) return ip
  const [head, tail] = ip.toLowerCase().split('::')
  const a = head ? head.split(':') : []
  const b = tail ? tail.split(':') : []
  const all = ip.includes('::') ? [...a, ...Array<string>(Math.max(0, 8 - a.length - b.length)).fill('0'), ...b] : a
  return all.slice(0, 4).map(x => x.replace(/^0+(?=.)/, '')).join(':')
}

async function countKey(ip: string, day: string): Promise<string> {
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`posi-assistant|${day}|${addressKey(ip)}`))
  return `https://assistant-count.posi.panorama-sg.com/${day}/${[...new Uint8Array(hash)].map(b => b.toString(16).padStart(2, '0')).join('')}`
}

const reply = (status: number, body: object) => Response.json(body, { status, headers: { 'cache-control': 'no-store' } })
const refuse = (status: number, refusal: FreeRefusal) => reply(status, { refusal })

/** Runs what concerns one key one after another, so that simultaneous requests do not read the same count. This holds within
 *  one Worker instance; the cache offers nothing that would hold across instances. */
const queue = new Map<string, Promise<unknown>>()
function inTurn<T>(key: string, run: () => Promise<T>): Promise<T> {
  const mine = (queue.get(key) ?? Promise.resolve()).then(run, run)
  queue.set(key, mine)
  const done = () => { if (queue.get(key) === mine) queue.delete(key) }
  mine.then(done, done)
  return mine
}

export async function answerFree(request: Request, env: FreeEnv, counts: CountStore, now = new Date()): Promise<Response> {
  // Pages of other sites may not spend this site's allocation.
  if (request.headers.get('origin') !== new URL(request.url).origin) return refuse(403, 'invalid')
  const text = await request.text()
  let body: { messages?: unknown; language?: unknown; last?: unknown }
  try { body = JSON.parse(text) } catch { return refuse(400, 'invalid') }
  const messages = readMessages(body?.messages)
  if (!messages) return refuse(400, 'invalid')
  if (text.length > FREE_SIZE) return refuse(413, 'long')

  const day = now.toISOString().slice(0, 10)
  const key = await countKey(request.headers.get('cf-connecting-ip') ?? '', day)
  const asks = messages.at(-1)!.role === 'user' ? 1 : 0
  const seconds = Math.ceil((Date.parse(`${day}T00:00:00Z`) + 86_400_000 - now.getTime()) / 1000)
  /** Adds to the count unless that goes over the limit; returns the questions asked so far, or null. */
  const count = (questions: number, requests: number) => inTurn(key, async () => {
    const used = await counts.match(key).then(r => r?.json() as Promise<{ questions: number; requests: number }> | undefined) ?? { questions: 0, requests: 0 }
    const next = { questions: Math.max(0, used.questions + questions), requests: used.requests + requests }
    if (requests && (next.questions > FREE_QUESTIONS || next.requests > FREE_QUESTIONS * FREE_ROUNDS)) return null
    await counts.put(key, Response.json(next, { headers: { 'cache-control': `public, max-age=${seconds}` } }))
    return next.questions
  })
  const asked = await count(asks, 1)
  if (asked === null) return refuse(429, 'daily')

  const last = body.last === true
  const language = isText(body.language) && /^[\p{L}\p{M} ]{1,30}$/u.test(body.language) ? body.language : 'English'
  const input = {
    messages: [{ role: 'system', content: systemPrompt(language, now.getUTCFullYear()) }, ...messages, ...(last ? [{ role: 'user', content: LAST }] : [])],
    tools: FREE_TOOLS,
    tool_choice: last ? 'none' : 'auto',
    max_completion_tokens: 4000,
    chat_template_kwargs: { enable_thinking: false },
  }
  const usedUp = (e: unknown) => /3036|daily free allocation/.test(String(e))
  try {
    // The service is now and then out of capacity for a moment, so a failed request is tried once more.
    const completion = await env.AI.run(FREE_MODEL, input).catch(e => { if (usedUp(e)) throw e; return env.AI.run(FREE_MODEL, input) })
    return reply(200, { completion, left: FREE_QUESTIONS - asked })
  } catch (e) {
    // A question the service did not answer is not counted, whichever step failed.
    await count(-1, 0)
    console.error('assistant', String(e))
    return usedUp(e) ? refuse(429, 'site') : refuse(503, 'busy')
  }
}
