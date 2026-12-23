// The AI services the search assistant can use. The visitor brings the API key: requests go from the browser to the
// service, never through POSI. Both speak the Anthropic Messages format, so one client serves them.
// A service added here also needs its origin in connect-src (public/_headers) and a line in the privacy policy (3.7).

export type ProviderId = 'deepseek' | 'claude'

export interface Provider {
  id: ProviderId
  name: string
  company: string
  baseURL: string
  model: string
  keysUrl: string
  privacyUrl: string
}

export const PROVIDERS: Record<ProviderId, Provider> = {
  deepseek: {
    id: 'deepseek', name: 'DeepSeek', company: 'DeepSeek',
    baseURL: 'https://api.deepseek.com/anthropic', model: 'deepseek-flash',
    keysUrl: 'https://platform.deepseek.com/api_keys',
    privacyUrl: 'https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html',
  },
  claude: {
    id: 'claude', name: 'Claude', company: 'Anthropic',
    baseURL: 'https://api.anthropic.com', model: 'claude-haiku-5-5',
    keysUrl: 'https://platform.claude.com/settings/keys',
    privacyUrl: 'https://www.anthropic.com/legal/privacy',
  },
}

export const PROVIDER_IDS = Object.keys(PROVIDERS) as ProviderId[]

export interface Settings { provider: ProviderId; key: string; remember: boolean }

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
export function loadSettings(): Settings | null {
  try {
    return parse(sessionStorage.getItem(STORE), false) ?? parse(localStorage.getItem(STORE), true)
  } catch { return null }
}

/** Storage may be unavailable; the key then lasts as long as the page. */
export function saveSettings(s: Settings): void {
  clearSettings()
  try {
    (s.remember ? localStorage : sessionStorage).setItem(STORE, JSON.stringify({ provider: s.provider, key: s.key }))
  } catch { /* kept in memory only */ }
}

export function clearSettings(): void {
  for (const store of ['sessionStorage', 'localStorage'] as const) {
    try { window[store].removeItem(STORE) } catch { /* unavailable */ }
  }
}
