// The AI services the search assistant can use. `free` needs no key and runs through POSI (free.ts), a few questions a day.
// For every other one the visitor brings the API key: requests go from the browser to the
// service, never through POSI. DeepSeek and Claude speak the Anthropic Messages format, the others OpenAI's chat format
// (chat.ts). ChatGPT, Gemini, Qwen and GLM are reached through OpenRouter: OpenAI asks that its keys not be used in browsers,
// Gemini's terms put conditions on the site offering it, Alibaba gives each workspace
// an address of its own, and Z.ai's servers answer browsers only some of the time.
// A service added here also needs its origin in connect-src (public/_headers) and a line in the privacy policy (3.7).

import { FREE_URL } from './free.ts'

export type ProviderId = 'free' | 'deepseek' | 'chatgpt' | 'gemini' | 'claude' | 'qwen' | 'kimi' | 'kimi-cn' | 'glm'

export interface Provider {
  id: ProviderId
  name: string
  /** the service the key belongs to */
  service: string
  /** who receives the questions */
  company: string
  api: 'free' | 'messages' | 'chat'
  /** `messages`: the client's base URL; `chat`: the address requests are sent to */
  url: string
  model: string
  /** chat only: how much the model reasons, in the service's own terms */
  options?: Record<string, unknown>
  keysUrl: string
  privacyUrl: string
}

const OPENROUTER = {
  service: 'OpenRouter', api: 'chat', url: 'https://openrouter.ai/api/v1/chat/completions', options: { reasoning: { effort: 'low' } },
  keysUrl: 'https://openrouter.ai/settings/keys', privacyUrl: 'https://openrouter.ai/privacy',
} as const
const KIMI = { service: 'Kimi', company: 'Moonshot AI', api: 'chat', model: 'kimi-k3.1-pro', options: { reasoning_effort: 'low' } } as const

export const PROVIDERS: Record<ProviderId, Provider> = {
  // The model is set on the server (free-server.ts).
  free: {
    id: 'free', name: 'GLM-4.7-Flash', service: 'Cloudflare', company: 'Cloudflare', api: 'free', url: FREE_URL, model: 'glm-4.7-flash',
    keysUrl: '', privacyUrl: 'https://www.cloudflare.com/privacypolicy/',
  },
  deepseek: {
    id: 'deepseek', name: 'DeepSeek', service: 'DeepSeek', company: 'DeepSeek', api: 'messages',
    url: 'https://api.deepseek.com/anthropic', model: 'deepseek-flash',
    keysUrl: 'https://platform.deepseek.com/api_keys',
    privacyUrl: 'https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html',
  },
  chatgpt: { ...OPENROUTER, id: 'chatgpt', name: 'ChatGPT', company: 'OpenRouter / OpenAI', model: 'openai/gpt-6-luna' },
  gemini: { ...OPENROUTER, id: 'gemini', name: 'Gemini', company: 'OpenRouter / Google', model: 'google/gemini-3.8-flash' },
  claude: {
    id: 'claude', name: 'Claude', service: 'Claude', company: 'Anthropic', api: 'messages',
    url: 'https://api.anthropic.com', model: 'claude-haiku-5-5',
    keysUrl: 'https://platform.claude.com/settings/keys',
    privacyUrl: 'https://www.anthropic.com/legal/privacy',
  },
  qwen: { ...OPENROUTER, id: 'qwen', name: 'Qwen', company: 'OpenRouter', model: 'qwen/qwen3.8-flash' },
  glm: { ...OPENROUTER, id: 'glm', name: 'GLM', company: 'OpenRouter', model: 'z-ai/glm-5.3-flash' },
  // Two platforms with separate accounts and keys.
  kimi: {
    ...KIMI, id: 'kimi', name: 'Kimi (kimi.ai)', url: 'https://api.moonshot.ai/v1/chat/completions',
    keysUrl: 'https://platform.kimi.ai/console/api-keys', privacyUrl: 'https://platform.kimi.ai/docs/agreement/userprivacy',
  },
  'kimi-cn': {
    ...KIMI, id: 'kimi-cn', name: 'Kimi (kimi.com)', url: 'https://api.moonshot.cn/v1/chat/completions',
    keysUrl: 'https://platform.kimi.com/console/api-keys', privacyUrl: 'https://platform.kimi.com/docs/agreement/userprivacy',
  },
}

export const PROVIDER_IDS = Object.keys(PROVIDERS) as ProviderId[]

export interface Settings { provider: ProviderId; key: string; remember: boolean }

/** Without a key of their own, visitors use the free questions. */
export const FREE: Settings = { provider: 'free', key: '', remember: false }

const STORE = 'posi-assistant'

/** A key travels in a request header, so only visible ASCII can be part of it. */
export function cleanKey(raw: string): string | null {
  const key = raw.trim()
  return /^[\x21-\x7e]{8,}$/.test(key) ? key : null
}

function parse(raw: string | null, remember: boolean): Settings | null {
  try {
    const v = JSON.parse(raw ?? 'null') as { provider?: string; key?: string } | null
    const key = typeof v?.key === 'string' ? cleanKey(v.key) : null
    return key && v?.provider && Object.hasOwn(PROVIDERS, v.provider) ? { provider: v.provider as ProviderId, key, remember } : null
  } catch { return null }
}

/** The key is kept for the tab (session storage) unless the visitor asked for it to be remembered on the device. */
export function loadSettings(): Settings {
  try {
    return parse(sessionStorage.getItem(STORE), false) ?? parse(localStorage.getItem(STORE), true) ?? FREE
  } catch { return FREE }
}

/** Storage may be unavailable; the key then lasts as long as the page. */
export function saveSettings(s: Settings): void {
  clearSettings()
  if (s.provider === 'free') return
  try {
    (s.remember ? localStorage : sessionStorage).setItem(STORE, JSON.stringify({ provider: s.provider, key: s.key }))
  } catch { /* kept in memory only */ }
}

export function clearSettings(): void {
  for (const store of ['sessionStorage', 'localStorage'] as const) {
    try { window[store].removeItem(STORE) } catch { /* unavailable */ }
  }
}
