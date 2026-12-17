import { normalizeLookupDoi } from './providers.ts'

/** Post-publication update notices recorded by Crossref (publisher deposits
 *  plus the Retraction Watch data Crossref republishes). The notices sit in
 *  the work record's `updated-by` array; `update-to` belongs to the notice.
 *  Absence of a notice is not evidence that none exists — coverage depends on
 *  deposits — so callers must not present "no notices" as a clean bill. */
export interface IntegrityNotice {
  type: string
  noticeDoi: string | null
  source: string | null
  date: string | null
}

const TYPES = new Set(['retraction', 'withdrawal', 'expression_of_concern', 'correction', 'erratum', 'corrigendum', 'addendum', 'new_version', 'reinstatement'])
type ObjectValue = Record<string, unknown>
const obj = (v: unknown): ObjectValue => v && typeof v === 'object' && !Array.isArray(v) ? v as ObjectValue : {}
const arr = (v: unknown): unknown[] => Array.isArray(v) ? v : []
const str = (v: unknown): string | null => typeof v === 'string' && v.trim() ? v.trim() : null

export function parseCrossrefUpdates(payload: unknown, doi: string): IntegrityNotice[] {
  const work = obj(obj(payload).message)
  if (normalizeLookupDoi(str(work.DOI)) !== doi) return []
  const seen = new Set<string>()
  const notices: IntegrityNotice[] = []
  for (const value of arr(work['updated-by'])) {
    const entry = obj(value)
    const type = str(entry.type)?.toLowerCase().replace(/[\s-]+/g, '_')
    if (!type || !TYPES.has(type)) continue
    const noticeDoi = normalizeLookupDoi(str(entry.DOI))
    const source = str(entry.source)?.toLowerCase() ?? null
    const updated = obj(entry.updated)
    const dateParts = arr(updated['date-parts'])[0]
    const parts = arr(dateParts).filter((n): n is number => typeof n === 'number' && Number.isFinite(n))
    const date = parts.length ? parts.map((n, i) => i === 0 ? String(n) : String(n).padStart(2, '0')).join('-') : str(updated['date-time'])?.slice(0, 10) ?? null
    const key = type + '|' + (noticeDoi ?? '') + '|' + (source ?? '')
    if (seen.has(key)) continue
    seen.add(key)
    notices.push({ type, noticeDoi, source, date })
  }
  const rank = (t: string) => t === 'retraction' || t === 'withdrawal' ? 0 : t === 'expression_of_concern' ? 1 : 2
  return notices.sort((a, b) => rank(a.type) - rank(b.type) || (b.date ?? '').localeCompare(a.date ?? ''))
}

const cache = new Map<string, { expires: number; notices: IntegrityNotice[] | null }>()
const inFlight = new Map<string, Promise<IntegrityNotice[] | null>>()

/** Returns null when Crossref could not be checked (unknown, not "clean"). */
export async function discoverIntegrityNotices(doi: string | null | undefined): Promise<IntegrityNotice[] | null> {
  const normalized = normalizeLookupDoi(doi)
  if (!normalized) return null
  const cached = cache.get(normalized)
  if (cached && cached.expires > Date.now()) return cached.notices
  const pending = inFlight.get(normalized)
  if (pending) return pending
  const promise = (async (): Promise<IntegrityNotice[] | null> => {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 8000)
    let notices: IntegrityNotice[] | null = null
    try {
      const url = 'https://api.crossref.org/works/' + normalized.split('/').map(encodeURIComponent).join('/') + '?mailto=posi%40panorama-sg.com'
      const response = await fetch(url, { signal: controller.signal, credentials: 'omit', referrerPolicy: 'no-referrer' })
      if (response.ok) {
        const payload: unknown = await response.json()
        if (typeof obj(obj(payload).message).DOI === 'string') notices = parseCrossrefUpdates(payload, normalized)
      } else if (response.status === 404) notices = []
    } catch { notices = null }
    finally { clearTimeout(timer) }
    if (cache.size >= 200) cache.delete(cache.keys().next().value as string)
    cache.set(normalized, { expires: Date.now() + (notices === null ? 30_000 : 10 * 60_000), notices })
    return notices
  })()
  inFlight.set(normalized, promise)
  try { return await promise } finally { inFlight.delete(normalized) }
}
