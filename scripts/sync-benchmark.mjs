#!/usr/bin/env node
/**
 * sync-benchmark.mjs
 *
 * Copies the newest benchmark snapshot (posi-data GLOBAL-BENCHMARK-1.0-SPEC.md) from the data layer into
 * src/lib/benchmark-snapshot.json, for /benchmark/: the populations, the reasons for leaving, the subject categories
 * and the composition, with the list of earlier snapshots. A snapshot in force is preferred; until there is one the
 * newest experimental snapshot is taken, and its status travels with it, because the page must say so. Every file is
 * checked against the manifest. When anything is missing or inconsistent, the committed copy stays as it is.
 *
 * Usage: node scripts/sync-benchmark.mjs [path to a local posi-data-delivery checkout]
 */
import { createHash } from 'crypto'
import { readFileSync, writeFileSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'src/lib/benchmark-snapshot.json')
const DATA = process.env.POSI_DATA_BASE || 'https://data.posi.panorama-sg.com'
const local = process.argv[2]

async function read(path) {
  if (local) return readFileSync(join(local, path))
  const res = await fetch(`${DATA}${path}`, { signal: AbortSignal.timeout(30_000), headers: { 'User-Agent': 'posi-site-build' } })
  if (!res.ok) throw new Error(`HTTP ${res.status} ${path}`)
  return Buffer.from(await res.arrayBuffer())
}

try {
  const index = JSON.parse(await read('/benchmarks/index.json'))
  const id = index.current ?? index.current_experimental
  const entry = index.snapshots.find(s => s.id === id)
  if (!entry) throw new Error('the index names no snapshot')
  const manifest = JSON.parse(await read(entry.manifest))
  if (manifest.shadow !== (entry.status === 'experimental')) throw new Error(`${id}: index and manifest disagree on its status`)
  const file = async name => {
    const body = await read(entry.manifest.replace('manifest.json', name))
    if (createHash('sha256').update(body).digest('hex') !== manifest.files[name]) throw new Error(`${id}/${name} does not match its manifest`)
    return JSON.parse(body)
  }
  const [populations, exclusions, categories, composition, criteria] = await Promise.all(
    ['populations.json', 'exclusions.json', 'categories.json', 'composition.json', 'criteria.json'].map(file))
  // What the page states as sums has to add up.
  const sum = (rows, k) => rows.reduce((n, r) => n + r[k], 0)
  if (sum(categories, 'benchmark') !== populations.benchmark) throw new Error(`${id}: categories do not add up to the benchmark`)
  if (sum(exclusions, 'left_here') !== populations.registry - populations.benchmark) throw new Error(`${id}: exclusions do not add up`)
  for (const [k, groups] of Object.entries(composition)) {
    if (sum(Object.values(groups), 'benchmark') !== populations.benchmark) throw new Error(`${id}: ${k} does not add up to the benchmark`)
  }
  const out = {
    id, status: entry.status, method: manifest.method, metric_year: manifest.metric_year, ranking_indicator: manifest.ranking_indicator,
    window: manifest.window, cutoff: manifest.observation_cutoff.publications_and_citations, created: manifest.created,
    populations, category_size: criteria.category_size, provisional_items_under: criteria.provisional.items_under,
    exclusions: exclusions.map(({ id, step, left_here, applies_to }) => ({ id, step, left_here, applies_to })),
    categories: categories.map(({ category, name, benchmark, provisional, items, citations, left_out, use }) => ({ category, name, benchmark, provisional, items, citations, left_out, use })),
    composition: Object.fromEntries(Object.entries(composition).map(([k, groups]) => [k, Object.entries(groups).map(([id, g]) => ({ id, registry: g.registry, active: g.active, benchmark: g.benchmark }))])),
    snapshots: index.snapshots.map(({ id, status, metric_year, created, replaced_by, populations: p }) => ({ id, status, metric_year, created, replaced_by, active: p.active, benchmark: p.benchmark })),
  }
  writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n')
  console.log(`sync-benchmark: ${id} (${entry.status}), ${populations.benchmark} benchmark journals`)
} catch (e) {
  console.warn(`sync-benchmark: keeping the committed copy (${e.message})`)
}
