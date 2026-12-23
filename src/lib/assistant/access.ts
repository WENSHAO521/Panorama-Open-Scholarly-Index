// How a publication can be read, as OpenAlex and Unpaywall classify it; nothing is guessed from the journal.

import type { Work } from '../openalex'

/** `closed`: behind a subscription, with no free version on record. `open`: free to read, the route not stated. */
export type Access = 'diamond' | 'gold' | 'hybrid' | 'green' | 'bronze' | 'closed' | 'open' | 'unknown'

const ROUTES = ['diamond', 'gold', 'hybrid', 'green', 'bronze', 'closed'] as const

export function accessOf(status: string | null | undefined, isOpen: boolean): Access {
  return ROUTES.find(r => r === status) ?? (isOpen ? 'open' : 'unknown')
}

/** For the model: what each route means, in the words visitors use (open, hybrid, subscription). */
export const ACCESS_TEXT: Record<Access, string> = {
  diamond: 'diamond open access (fully open journal, no author fee)',
  gold: 'gold open access (published in a fully open-access journal)',
  hybrid: 'hybrid open access (this article is open, its journal is a subscription journal)',
  green: 'green open access (a free copy is in a repository; this does not say how the journal, if any, publishes it)',
  bronze: 'bronze (free to read at the publisher, no open licence)',
  closed: 'subscription (no free version on record)',
  open: 'open access, route not stated',
  unknown: 'not known',
}

/** Records from Crossref and the other registries do not state the route; Unpaywall does, for a DOI. */
export async function findAccess(work: Pick<Work, 'open_access'>, doi: string | null, signal: AbortSignal): Promise<Access> {
  const known = accessOf(work.open_access?.oa_status, !!work.open_access?.is_oa)
  if (!doi || (known !== 'unknown' && known !== 'open')) return known
  try {
    const r = await fetch(`https://api.unpaywall.org/v2/${doi.split('/').map(encodeURIComponent).join('/')}?email=posi%40panorama-sg.com`, { signal: AbortSignal.any([signal, AbortSignal.timeout(6000)]) })
    if (!r.ok) return known
    const j = await r.json() as { oa_status?: string; is_oa?: boolean }
    // One source calling the work open is not overruled by another that has not found the copy.
    const found = accessOf(j.oa_status, !!j.is_oa)
    return found === 'unknown' || (found === 'closed' && known === 'open') ? known : found
  } catch { return known }
}
