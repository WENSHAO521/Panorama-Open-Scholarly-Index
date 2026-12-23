// Google Scholar has no public API and its robots.txt disallows automated queries, so the site never requests it.
// These are links for a reader to open.

/** Google Scholar results for the words a reader searched for. */
export function scholarSearchUrl(query: string): string {
  return `https://scholar.google.com/scholar?q=${encodeURIComponent(query.trim())}`
}

/** Google Scholar results for one publication: by exact title when known, else by the fallback (a DOI). */
export function scholarWorkUrl(title: string | null | undefined, fallback: string): string {
  const name = title?.trim()
  return scholarSearchUrl(name ? `"${name}"` : fallback)
}
