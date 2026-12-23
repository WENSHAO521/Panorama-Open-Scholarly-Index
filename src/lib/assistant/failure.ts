/** `daily`, `site`: the free questions of this address, or of the whole site, are used up. */
export type Failure = 'daily' | 'site' | 'key' | 'denied' | 'credit' | 'limit' | 'network' | 'other'

/** What went wrong, from the service's answer. An empty account has no status of its own at most services, only a message. */
export function failureOf(status: number | undefined, message: string): Failure {
  if (status === undefined) return 'network'
  if (status === 402 || (status >= 400 && status < 500 && /credit balance|insufficient|exceeded_current_quota|余额|欠费/i.test(message))) return 'credit'
  if (status === 401) return 'key'
  // A key without the right, or a region the service does not serve.
  if (status === 403) return 'denied'
  if (status === 429) return 'limit'
  return 'other'
}

export class ServiceError extends Error {
  readonly status: number
  constructor(status: number, message: string) { super(message); this.status = status }
}
