// The assistant's free use, on the page: the conversation goes to POSI's own address (free-server.ts), which adds the
// instructions and passes it to the model. No key is involved.

import { fromCompletion, toChat, type Completion } from './chat.ts'
import type { Create } from './turn.ts'

export const FREE_URL = '/api/assistant'
/** Questions an IP address has per day. */
export const FREE_QUESTIONS = 5
/** Model requests per question: two rounds of searches, then the answer. */
export const FREE_ROUNDS = 3
/** Searches per question. Each returns up to about 15,000 characters, which the server's size limit has to hold. */
export const FREE_SEARCHES = 4

/** `daily`: this address has used its questions; `site`: the whole site has; `busy`: try again shortly. */
export type FreeRefusal = 'daily' | 'site' | 'busy' | 'invalid'

export class FreeError extends Error {
  readonly refusal: FreeRefusal
  constructor(refusal: FreeRefusal) { super(refusal); this.refusal = refusal }
}

export function freeClient(language: string, onLeft: (questions: number) => void): Create {
  return async (body, { signal }) => {
    const r = await fetch(FREE_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      signal: AbortSignal.any([signal, AbortSignal.timeout(180_000)]),
      body: JSON.stringify({ language, last: body.tool_choice?.type === 'none', messages: body.messages.flatMap(toChat) }),
    })
    const j = await r.json().catch(() => ({})) as { completion?: Completion; left?: number; refusal?: FreeRefusal }
    if (!r.ok || !j.completion) throw new FreeError(j.refusal ?? 'busy')
    if (typeof j.left === 'number') onLeft(j.left)
    return fromCompletion(j.completion)
  }
}
