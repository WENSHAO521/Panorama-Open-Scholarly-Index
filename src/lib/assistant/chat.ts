// Services that speak OpenAI's chat format (OpenRouter, Kimi), put behind the same interface as the Anthropic one,
// so the rest of the assistant knows one kind of message.

import type Anthropic from '@anthropic-ai/sdk'
import { ServiceError } from './failure.ts'
import type { Provider } from './providers.ts'
import type { Create } from './turn.ts'

interface ToolCall { id: string; type: 'function'; function: { name: string; arguments: string } }
interface Reply { role: 'assistant'; content: string | null; tool_calls?: ToolCall[] }
export interface Completion {
  choices?: { finish_reason: string | null; message: Reply }[]
  usage?: { prompt_tokens?: number; completion_tokens?: number }
  error?: { code?: number | string; message?: string }
}

// A reply goes back exactly as it came: it may carry reasoning the service checks (reasoning_details, reasoning_content).
const originals = new WeakMap<object, Reply>()

export function toChat(m: Anthropic.MessageParam): object[] {
  const original = typeof m.content === 'object' ? originals.get(m.content) : undefined
  if (original) return [original]
  if (typeof m.content === 'string') return [{ role: m.role, content: m.content }]
  return m.content.flatMap(b => (b.type === 'tool_result' ? [{ role: 'tool', tool_call_id: b.tool_use_id, content: b.content }] : []))
}

function parseArguments(raw: string): unknown {
  try { return JSON.parse(raw) } catch { return null }
}

const STOP: Record<string, Anthropic.StopReason> = { stop: 'end_turn', tool_calls: 'tool_use', length: 'max_tokens', content_filter: 'refusal' }

export function chatClient(p: Provider, key: string): Create {
  return async (body, { signal }) => {
    const r = await fetch(p.url, {
      method: 'POST',
      headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
      signal: AbortSignal.any([signal, AbortSignal.timeout(180_000)]),
      body: JSON.stringify({
        model: body.model, max_tokens: body.max_tokens, ...p.options,
        messages: [{ role: 'system', content: body.system }, ...body.messages.flatMap(toChat)],
        tools: (body.tools as Anthropic.Tool[]).map(t => ({ type: 'function', function: { name: t.name, description: t.description, parameters: t.input_schema } })),
        tool_choice: body.tool_choice?.type === 'none' ? 'none' : 'auto',
      }),
    })
    const text = await r.text()
    if (!r.ok) throw new ServiceError(r.status, text)
    return fromCompletion(JSON.parse(text) as Completion)
  }
}

export function fromCompletion(j: Completion): Anthropic.Message {
  const choice = j.choices?.[0]
  // OpenRouter can report a failure of the model's host inside a 200.
  if (!choice || choice.finish_reason === 'error') throw new ServiceError(Number(j.error?.code) || 500, j.error?.message ?? 'no answer')
  const calls = choice.message.tool_calls ?? []
  const content = [
    ...(choice.message.content ? [{ type: 'text', text: choice.message.content }] : []),
    ...calls.map(c => ({ type: 'tool_use', id: c.id, name: c.function.name, input: parseArguments(c.function.arguments) })),
  ]
  originals.set(content, choice.message)
  return {
    content,
    // Some hosts end a reply that holds calls with "stop".
    stop_reason: calls.length && choice.finish_reason !== 'length' ? 'tool_use' : STOP[choice.finish_reason ?? 'stop'] ?? 'end_turn',
    usage: { input_tokens: j.usage?.prompt_tokens ?? 0, output_tokens: j.usage?.completion_tokens ?? 0 },
  } as unknown as Anthropic.Message
}
