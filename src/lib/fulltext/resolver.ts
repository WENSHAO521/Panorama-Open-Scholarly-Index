/** Resolve reported open-access locations without fetching or redistributing PDFs.
 *  An OA claim comes from the source metadata, not from a live availability check.
 */
export interface FullTextLocation {
  is_oa?: boolean
  landing_page_url?: string | null
  pdf_url?: string | null
  license?: string | null
  version?: string | null
  source?: { display_name?: string | null } | null
}

export interface FullTextRecord {
  open_access?: { is_oa: boolean; oa_url: string | null } | null
  best_oa_location?: FullTextLocation | null
  primary_location?: FullTextLocation | null
  locations?: FullTextLocation[] | null
  registry?: string
}

export interface FullTextLink {
  url: string
  format: 'pdf' | 'landing'
  source: string
  license: string | null
  version: string | null
}

export function safeFullTextUrl(value?: string | null): string | null {
  if (!value || /\s/.test(value) || [...value].some(c => c.charCodeAt(0) < 32 || c.charCodeAt(0) === 127)) return null
  try {
    const u = new URL(value)
    if (u.protocol !== 'https:' || u.username || u.password) return null
    return u.href
  } catch { return null }
}

export function resolveFullText(record: FullTextRecord): FullTextLink[] {
  const links = new Map<string, FullTextLink>()
  const provider = record.registry ?? 'OpenAlex'
  const add = (raw: string | null | undefined, format: FullTextLink['format'], location?: FullTextLocation) => {
    const url = safeFullTextUrl(raw)
    if (!url || links.has(url)) return
    links.set(url, {
      url, format, source: location?.source?.display_name || provider,
      license: location?.license ?? null, version: location?.version ?? null,
    })
  }
  for (const location of [record.best_oa_location, record.primary_location, ...(record.locations ?? [])]) {
    if (location?.is_oa !== true) continue
    add(location.pdf_url, 'pdf', location)
    add(location.landing_page_url, 'landing', location)
  }
  if (record.open_access?.is_oa === true) add(record.open_access.oa_url, 'landing')
  return [...links.values()]
}
