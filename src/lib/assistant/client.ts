import { PROVIDERS, type Settings } from './providers'
import type { Create } from './turn'

export type Failure = 'key' | 'credit' | 'limit' | 'network' | 'other'

/** The SDK is loaded with the first question, so a visitor who never asks one never downloads it. */
export async function connect(s: Settings): Promise<{ create: Create; explain: (e: unknown) => Failure }> {
  const { default: Anthropic } = await import('@anthropic-ai/sdk')
  const client = new Anthropic({
    // The key is the visitor's own, typed into their own browser: this is what the option is for.
    dangerouslyAllowBrowser: true,
    apiKey: s.key, authToken: null, baseURL: PROVIDERS[s.provider].baseURL, maxRetries: 1, timeout: 180_000,
  })
  return {
    create: (body, options) => client.messages.create(body, options),
    explain: e => {
      if (e instanceof Anthropic.AuthenticationError || e instanceof Anthropic.PermissionDeniedError) return 'key'
      if (e instanceof Anthropic.RateLimitError) return 'limit'
      if (e instanceof Anthropic.APIConnectionError) return 'network'
      // DeepSeek answers 402 when the balance is used up; Anthropic a 400 whose only sign is its message.
      if (e instanceof Anthropic.APIError && (e.status === 402 || (e.status === 400 && /credit balance/i.test(e.message)))) return 'credit'
      return 'other'
    },
  }
}
