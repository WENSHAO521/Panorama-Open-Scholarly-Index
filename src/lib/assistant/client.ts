import { chatClient } from './chat'
import { FreeError, freeClient } from './free'
import { failureOf, ServiceError, type Failure } from './failure'
import { PROVIDERS, type Settings } from './providers'
import type { Create } from './turn'

export type { Failure }

/** The SDK is loaded with the first question to a service that needs it, so nobody else downloads it. */
export async function connect(s: Settings, language: string, onLeft: (questions: number) => void): Promise<{ create: Create; explain: (e: unknown) => Failure }> {
  const p = PROVIDERS[s.provider]
  if (p.api === 'free') {
    return {
      create: freeClient(language, onLeft),
      explain: e => (e instanceof ServiceError ? 'other' : !(e instanceof FreeError) ? 'network' : e.refusal === 'busy' ? 'limit' : e.refusal === 'invalid' || e.refusal === 'long' ? 'other' : e.refusal),
    }
  }
  if (p.api === 'chat') {
    return { create: chatClient(p, s.key), explain: e => (e instanceof ServiceError ? failureOf(e.status, e.message) : e instanceof SyntaxError ? 'other' : 'network') }
  }
  const { default: Anthropic } = await import('@anthropic-ai/sdk')
  const client = new Anthropic({
    // The key is the visitor's own, typed into their own browser: this is what the option is for.
    dangerouslyAllowBrowser: true,
    apiKey: s.key, authToken: null, baseURL: p.url, maxRetries: 1, timeout: 180_000,
  })
  return {
    create: (body, options) => client.messages.create(body, options),
    explain: e => (e instanceof Anthropic.APIError ? failureOf(e.status, e.message) : 'other'),
  }
}
