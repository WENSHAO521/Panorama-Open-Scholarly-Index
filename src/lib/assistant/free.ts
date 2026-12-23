// The assistant's free use, on the page: the conversation goes to POSI's own address (free-server.ts), which adds the
// instructions and passes it to the model. No key is involved.

import { fromCompletion, toChat, type Completion } from './chat.ts'
import type { Create } from './turn.ts'

export const FREE_URL = '/api/assistant'
/** Questions an IP address has per day. */
export const FREE_QUESTIONS = 5
/** Model requests per question: two rounds of searches, then the answer. */
export const FREE_ROUNDS = 3
/** Searches per question. Each returns up to about 15,000 characters. */
export const FREE_SEARCHES = 4
/** Characters in one request: a conversation at its limit (FULL_FREE in AssistantPanel.tsx) and one more question's searches. */
export const FREE_SIZE = 160_000

/** `daily`: this address has used its questions; `site`: the whole site has; `busy`: try again shortly;
 *  `long`: the conversation has outgrown a request. */
export type FreeRefusal = 'daily' | 'site' | 'busy' | 'long' | 'invalid'

export class FreeError extends Error {
  readonly refusal: FreeRefusal
  constructor(refusal: FreeRefusal) { super(refusal); this.refusal = refusal }
}

/** A call that holds `other_queries` (free-server.ts) becomes one call for each. */
function spread(j: Completion): Completion {
  for (const { message } of j.choices ?? []) {
    message.tool_calls = message.tool_calls?.flatMap(call => {
      let input
      try { input = JSON.parse(call.function.arguments) } catch { return [call] }
      if (!Array.isArray(input?.other_queries)) return [call]
      const { other_queries: others, ...first } = input as { other_queries: unknown[] }
      const queries = others.filter(q => typeof q === 'string' && q.trim()).slice(0, FREE_SEARCHES - 1)
      return [first, ...queries.map(query => ({ ...first, query }))].map((x, i) => ({
        ...call, id: i ? `${call.id}-${i + 1}` : call.id, function: { ...call.function, arguments: JSON.stringify(x) },
      }))
    })
  }
  return j
}

export function freeClient(language: string, onLeft: (questions: number) => void): Create {
  return async (body, { signal }) => {
    const text = JSON.stringify({ language, last: body.tool_choice?.type === 'none', messages: body.messages.flatMap(toChat) })
    if (text.length > FREE_SIZE) throw new FreeError('long')
    const r = await fetch(FREE_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      signal: AbortSignal.any([signal, AbortSignal.timeout(180_000)]),
      body: text,
    })
    const j = await r.json().catch(() => ({})) as { completion?: Completion; left?: number; refusal?: FreeRefusal }
    if (!r.ok || !j.completion) throw new FreeError(j.refusal ?? 'busy')
    if (typeof j.left === 'number') onLeft(j.left)
    return fromCompletion(spread(j.completion))
  }
}
