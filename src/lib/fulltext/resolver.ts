/** Resolve reported open-access locations without fetching or redistributing PDFs.
 *  An OA claim comes from the source metadata, not from a live availability check.
 */
export interface FullTextLocation {
  is_oa?: boolean
  landing_page_url?: string | null
  pdf_url?: string | null
  license?: string | null
  version?: string | null
  oa_status?: string | null
  source?: { display_name?: string | null } | null
}

export interface FullTextRecord {
  open_access?: { is_oa: boolean; oa_url: string | null; oa_status?: string | null } | null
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
  oaStatus?: string | null
  sources?: string[]
  conflicts?: ('license' | 'version' | 'oaStatus')[]
}

/** OA route as classified by the source (Unpaywall/OpenAlex); never inferred here. */
export function normalizeOaStatus(value: string | null | undefined): string | null {
  const key = value?.trim().toLowerCase()
  return key && ['gold', 'hybrid', 'green', 'bronze', 'diamond'].includes(key) ? key : null
}

/** Canonicalise recognised spellings without inferring a missing CC version. */
export function normalizeFullTextLicense(value: string | null | undefined): string | null {
  const raw = value?.trim()
  if (!raw || /^(unknown|unspecified|n\/a)$/i.test(raw)) return null
  const lower = raw.toLowerCase()
  const cc = /^(?:https?:\/\/(?:www\.)?creativecommons\.org\/licenses\/)(by(?:-nc|-nd|-sa|-nc-sa|-nc-nd)?)\/(\d\.\d)\/?(?:deed(?:\.[a-z-]+)?|legalcode(?:\.[a-z-]+)?)?\/?$/.exec(lower)
  if (cc) return 'cc-' + cc[1] + '-' + cc[2]
  if (/^https?:\/\/(?:www\.)?creativecommons\.org\/publicdomain\/zero\/1\.0\/?(?:deed(?:\.[a-z-]+)?|legalcode(?:\.[a-z-]+)?)?\/?$/.test(lower)) return 'cc0-1.0'
  const short = lower.replace(/\s+/g, '-')
  if (/^cc-(?:by|by-nc|by-nd|by-sa|by-nc-sa|by-nc-nd)(?:-\d\.\d)?$/.test(short)) return short
  if (/^cc-?0(?:-1\.0)?$/.test(short)) return 'cc0' + (short.endsWith('1.0') ? '-1.0' : '')
  return raw
}

export function normalizeFullTextVersion(value: string | null | undefined): string | null {
  const raw = value?.trim()
  if (!raw || /^(unknown|unspecified|n\/a)$/i.test(raw)) return null
  const key = raw.toLowerCase().replace(/[\s_-]+/g, '')
  if (['publishedversion', 'versionofrecord', 'vor'].includes(key)) return 'publishedVersion'
  if (['acceptedversion', 'acceptedmanuscript', 'authoracceptedmanuscript', 'aam'].includes(key)) return 'acceptedVersion'
  if (['submittedversion', 'submittedmanuscript'].includes(key)) return 'submittedVersion'
  return raw
}

export function safeFullTextUrl(value?: string | null): string | null {
  if (!value || /\s/.test(value) || [...value].some(c => c.charCodeAt(0) < 32 || c.charCodeAt(0) === 127)) return null
  try {
    const u = new URL(value)
    if (u.protocol !== 'https:' || u.username || u.password || u.port) return null
    // Browser navigation only: reject literal IP addresses and local/intranet host names.
    const host = u.hostname.toLowerCase().replace(/\.$/, '')
    if (!host.includes('.') || /^\d+(?:\.\d+){3}$/.test(host) || host.includes(':') || /(?:^|\.)(?:localhost|local|internal|lan|home|test|invalid|onion)$/.test(host)) return null
    // The PSG publisher has migrated its article routes from /index.php/.
    // Canonicalize only exact article-view paths on the verified publisher origin.
    if (u.origin === 'https://journals.panorama-sg.com' &&
        /^\/index\.php\/[a-zA-Z0-9_-]+\/article\/view\/[1-9]\d*(?:\/[1-9]\d*)*\/?$/.test(u.pathname) &&
        !u.search) {
      u.pathname = u.pathname.slice('/index.php'.length)
    }
    return u.href
  } catch { return null }
}

export function resolveFullText(record: FullTextRecord): FullTextLink[] {
  const links = new Map<string, FullTextLink>()
  const provider = record.registry ?? 'OpenAlex'
  const add = (raw: string | null | undefined, format: FullTextLink['format'], location?: FullTextLocation) => {
    const url = safeFullTextUrl(raw)
    if (!url) return
    const next: FullTextLink = {
      url, format, source: location?.source?.display_name || provider,
      license: normalizeFullTextLicense(location?.license), version: normalizeFullTextVersion(location?.version),
      ...(normalizeOaStatus(location?.oa_status ?? record.open_access?.oa_status)
        ? { oaStatus: normalizeOaStatus(location?.oa_status ?? record.open_access?.oa_status) } : {}),
    }
    const previous = links.get(url)
    links.set(url, previous ? combineFullTextLink(previous, next) : next)
  }
  for (const location of [record.best_oa_location, record.primary_location, ...(record.locations ?? [])]) {
    if (location?.is_oa !== true) continue
    add(location.pdf_url, 'pdf', location)
    add(location.landing_page_url, 'landing', location)
  }
  if (record.open_access?.is_oa === true) {
    const fallback = safeFullTextUrl(record.open_access.oa_url)
    if (fallback && !links.has(fallback)) add(fallback, 'landing')
  }
  return [...links.values()]
}

/** Preserve provenance and avoid claiming a disputed licence or version. */
export function combineFullTextLink(a: FullTextLink, b: FullTextLink): FullTextLink {
  a = { ...a, license: normalizeFullTextLicense(a.license), version: normalizeFullTextVersion(a.version), oaStatus: normalizeOaStatus(a.oaStatus) }
  b = { ...b, license: normalizeFullTextLicense(b.license), version: normalizeFullTextVersion(b.version), oaStatus: normalizeOaStatus(b.oaStatus) }
  const sources = [...new Set([...(a.sources ?? [a.source]), ...(b.sources ?? [b.source])])]
  const conflicts = new Set(a.conflicts ?? [])
  for (const field of ['license', 'version', 'oaStatus'] as const) {
    if (b.conflicts?.includes(field) || (a[field] && b[field] && a[field] !== b[field] && !(field === 'license' && compatibleLicense(a[field], b[field])))) conflicts.add(field)
  }
  const rest = { ...a }
  delete rest.oaStatus
  return {
    ...rest,
    format: a.format === 'pdf' || b.format === 'pdf' ? 'pdf' : 'landing',
    license: conflicts.has('license') ? null : preferredLicense(a.license, b.license),
    version: conflicts.has('version') ? null : a.version ?? b.version,
    ...(!conflicts.has('oaStatus') && (a.oaStatus ?? b.oaStatus) ? { oaStatus: a.oaStatus ?? b.oaStatus } : {}),
    ...(sources.length > 1 ? { sources } : {}),
    ...(conflicts.size ? { conflicts: [...conflicts] } : {}),
  }
}

function compatibleLicense(a: string, b: string): boolean {
  // Unversioned CC labels are less specific, not a different licence family.
  const family = /^(cc-(?:by|by-nc|by-nd|by-sa|by-nc-sa|by-nc-nd)|cc0)$/
  return (family.test(a) && b.replace(/-\d\.\d$/, '') === a) || (family.test(b) && a.replace(/-\d\.\d$/, '') === b)
}

function preferredLicense(a: string | null, b: string | null): string | null {
  if (a && b && compatibleLicense(a, b)) return a.length > b.length ? a : b
  return a ?? b
}

const REPORTERS = new Set(['OpenAlex', 'Crossref', 'DataCite', 'Unpaywall', 'OpenAIRE', 'DOAJ', 'Europe PMC'])

/** Splits a link's sources into where the text is (a journal or repository) and the metadata services that reported it. */
export function linkNames(link: FullTextLink): { places: string[]; reporters: string[] } {
  const names = link.sources ?? [link.source]
  const places = names.filter(n => !REPORTERS.has(n))
  return places.length ? { places, reporters: names.filter(n => REPORTERS.has(n)) } : { places: names, reporters: [] }
}

/** Licence names that are not a Creative Commons code: OpenAlex keys and the wording of journal records. */
const LICENSE_NAMES: Record<string, { en: string; 'zh-Hans': string }> = {
  'publisher-specific-oa': { en: 'Publisher-specific open licence', 'zh-Hans': '出版商自定开放许可' },
  'other-oa': { en: 'Other open licence', 'zh-Hans': '其他开放许可' },
  'implied-oa': { en: 'Open access, no licence stated', 'zh-Hans': '默认开放获取（未注明许可）' },
  'public-domain': { en: 'Public domain', 'zh-Hans': '公有领域' },
  'public domain': { en: 'Public domain', 'zh-Hans': '公有领域' },
  'open access': { en: 'Open Access', 'zh-Hans': '开放获取' },
  "publisher's own license": { en: "Publisher's own licence", 'zh-Hans': '出版商自有许可' },
}

const CC_URL = /^https?:\/\/(?:www\.)?creativecommons\.org\/licenses\/(by(?:-nc|-nd|-sa|-nc-sa|-nc-nd)?)\/(\d\.\d)(?:\/([a-z]{2,3}))?(?:\/|\/(?:deed|legalcode)[^/]*\/?)?$/i
const CC0_URL = /^https?:\/\/(?:www\.)?creativecommons\.org\/publicdomain\/zero\/1\.0\b/i
const PDM_URL = /^https?:\/\/(?:www\.)?creativecommons\.org\/publicdomain\/mark\//i

/**
 * A licence as readers know it, in every place the site shows one. Creative Commons codes and URLs in any spelling
 * ("cc-by-nc-nd-4.0", "CC-BY-NC-ND-4.0", ".../licenses/by-nc-nd/4.0/") become "CC BY-NC-ND 4.0"; OpenAlex keys
 * such as "other-oa" get a name; any other licence URL is named by its site. Unrecognised text is shown as given.
 */
export function licenseLabel(license: string, locale: 'en' | 'zh-Hans' = 'en'): string {
  const v = license.trim()
  const cc = /^cc[-\s]?(by(?:[-\s](?:nc|nd|sa))*|0|zero)(?:[-\s](\d\.\d))?$/i.exec(v)
  if (cc) {
    const kind = cc[1].toLowerCase().replace(/\s/g, '-')
    return `CC${kind === '0' || kind === 'zero' ? '0' : ` ${kind.toUpperCase()}`}${cc[2] ? ` ${cc[2]}` : ''}`
  }
  const url = CC_URL.exec(v)
  if (url) return `CC ${url[1].toUpperCase()} ${url[2]}${url[3] ? ` ${url[3].toUpperCase()}` : ''}`
  if (CC0_URL.test(v)) return 'CC0 1.0'
  if (PDM_URL.test(v)) return locale === 'en' ? 'Public Domain Mark' : '公有领域标识'
  const named = LICENSE_NAMES[v.toLowerCase()]
  if (named) return named[locale]
  if (/^https?:\/\//i.test(v)) {
    try {
      const host = new URL(v).hostname.replace(/^www\./, '')
      return locale === 'en' ? `Licence terms (${host})` : `许可条款（${host}）`
    } catch { /* not a URL after all */ }
  }
  return v
}
