#!/usr/bin/env node
/**
 * sync-source-registry.mjs
 *
 * Copies posi-engine's register of data sources (src/sources/capabilities.json: what each source supplies, under
 * which terms, and whether the pipeline may read it) into src/lib/source-registry.json, for /transparency/. Only the
 * fields the page shows are kept. The scheduled data sync runs it; when the register cannot be read or is not in the
 * expected shape, the committed copy stays as it is.
 *
 * Usage: node scripts/sync-source-registry.mjs [path to a local capabilities.json]
 */
import { readFileSync, writeFileSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'src/lib/source-registry.json')
const URL_ = 'https://raw.githubusercontent.com/WENSHAO521/posi-engine/master/src/sources/capabilities.json'
const FIELDS = ['id', 'name', 'status', 'metadata', 'citation_edges', 'aggregate_citations', 'licence', 'licence_verified', 'redistribute', 'terms_url']

try {
  const local = process.argv[2]
  const raw = local ? readFileSync(local, 'utf-8') : await (async () => {
    const res = await fetch(URL_, { signal: AbortSignal.timeout(30_000), headers: { 'User-Agent': 'posi-site-build' } })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return res.text()
  })()
  const { version, checked_at, sources } = JSON.parse(raw)
  if (!version || !checked_at || !Array.isArray(sources) || !sources.length) throw new Error('unexpected shape')
  for (const s of sources) for (const f of FIELDS) if (s[f] === undefined) throw new Error(`${s.id ?? 'a source'} has no ${f}`)
  const out = { version, checked_at, sources: sources.map(s => Object.fromEntries(FIELDS.map(f => [f, s[f]]))) }
  writeFileSync(OUT, JSON.stringify(out, null, 2) + '\n')
  console.log(`sync-source-registry: ${sources.length} sources, checked ${checked_at}`)
} catch (e) {
  console.warn(`sync-source-registry: keeping the committed copy (${e.message})`)
}
