// The assistant's free use, on the server (functions/api/assistant.ts). The model runs on Cloudflare Workers AI, whose free
// allocation (10,000 neurons a day for the whole account, reset at 00:00 UTC) also ends the free use for the day: on the
// Workers Free plan Cloudflare refuses further requests and charges nothing.
//
// This is not an open door to the model: the instructions, the tools, the model and the length are set here, and only the
// conversation is taken from the page. The count per IP address is kept in the cache of the Cloudflare location that
// answers, which needs no database; it is a fair-use limit, not an exact one.

import { FREE_QUESTIONS, FREE_ROUNDS, type FreeRefusal } from './free.ts'
import { systemPrompt } from './turn.ts'
import { TOOLS } from './tools.ts'

export const FREE_MODEL = '@cf/zai-org/glm-4.7-flash'
// A small model otherwise goes on announcing searches, or writes a review without references.
const LAST = 'There are no more searches. Write the complete answer to my question now, from the records above only, in the language of my question. Put the reference, such as [R3], in every sentence that says something about the literature; leave out what no record supports.'
const MAX_BODY = 100_000
const MAX_MESSAGES = 60

export interface CountStore {
  match(key: string): Promise<Response | undefined>
  put(key: string, value: Response): Promise<void>
}
export interface FreeEnv {
  AI: { run(model: string, input: object): Promise<unknown> }
  /** set for preview deployments only, to leave room for testing */
  FREE_QUESTIONS?: string
  /** set for preview deployments only: models a request may choose, separated by commas */
  FREE_MODELS?: string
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

export async function answerFree(request: Request, env: FreeEnv, counts: CountStore, now = new Date()): Promise<Response> {
  // Pages of other sites may not spend this site's allocation.
  if (request.headers.get('origin') !== new URL(request.url).origin) return refuse(403, 'invalid')
  const text = await request.text()
  let body: { messages?: unknown; language?: unknown; last?: unknown; model?: unknown }
  try { body = JSON.parse(text) } catch { return refuse(400, 'invalid') }
  const messages = readMessages(body?.messages)
  if (!messages || text.length > MAX_BODY) return refuse(messages ? 413 : 400, 'invalid')

  const day = now.toISOString().slice(0, 10)
  const key = await countKey(request.headers.get('cf-connecting-ip') ?? '', day)
  const used = await counts.match(key).then(r => r?.json() as Promise<{ questions: number; requests: number }> | undefined) ?? { questions: 0, requests: 0 }
  const limit = Number(env.FREE_QUESTIONS) || FREE_QUESTIONS
  const asks = messages.at(-1)!.role === 'user' ? 1 : 0
  if (used.questions + asks > limit || used.requests >= limit * FREE_ROUNDS) return refuse(429, 'daily')
  const seconds = Math.ceil((Date.parse(`${day}T00:00:00Z`) + 86_400_000 - now.getTime()) / 1000)
  const save = (questions: number) => counts.put(key, Response.json({ questions, requests: used.requests + 1 }, { headers: { 'cache-control': `public, max-age=${seconds}` } }))
  await save(used.questions + asks)

  const last = body.last === true
  const model = env.FREE_MODELS?.split(',').find(m => m === body.model) ?? FREE_MODEL
  const language = isText(body.language) && /^[\p{L}\p{M} ]{1,30}$/u.test(body.language) ? body.language : 'English'
  try {
    const completion = await env.AI.run(model, {
      messages: [{ role: 'system', content: systemPrompt(language, now.getUTCFullYear()) }, ...messages, ...(last ? [{ role: 'user', content: LAST }] : [])],
      tools: TOOLS.map(t => ({ type: 'function', function: { name: t.name, description: t.description, parameters: t.input_schema } })),
      tool_choice: last ? 'none' : 'auto',
      max_completion_tokens: 4000,
      chat_template_kwargs: { enable_thinking: false },
    })
    return reply(200, { completion, left: limit - used.questions - asks })
  } catch (e) {
    // A question the service did not answer is not counted.
    await save(used.questions)
    const message = e instanceof Error ? e.message : String(e)
    console.error('assistant', message)
    return /3036|daily free allocation/.test(message) ? refuse(429, 'site') : refuse(503, 'busy')
  }
}
