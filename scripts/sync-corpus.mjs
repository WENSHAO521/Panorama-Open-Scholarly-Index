#!/usr/bin/env node
/**
 * sync-corpus.mjs
 *
 * Refreshes this repo's small, statically-bundled corpus files from
 * data.posi.panorama-sg.com (posi-data-delivery — see that repo's README)
 * — deliberate, not automatic on every build, so this repo's git history
 * only grows when a sync is actually intended. Always reads current.json
 * first, then follows its manifest pointer, rather than hardcoding a
 * snapshot id — matching posi-data-delivery's own documented consumption
 * pattern.
 *
 * Only pulls small collections:
 *   - src/lib/core-collection.json  — full file, statically imported
 *     (small, ~30 real journals, safe to bundle at build time).
 *   - src/lib/global-benchmark.json — the curated Global Benchmark seed
 *     only (posi-data-delivery's collections/benchmark-curated.json,
 *     already split server-side — no client-side source_note filtering
 *     needed here anymore). Small enough to bundle safely.
 *   - src/lib/pcs.json — PCS (POSI Citation Score, PCS-1.0-SPEC.md)
 *     per-journal records, one entry per journal_id including pcs: null
 *     entries. ~1024 small flat records, safe to bundle. Written through
 *     unmodified — see src/lib/pcs.ts for the typed loader.
 *   - src/lib/pci.json — PCI/PCI-5 (PJR-SPEC.md § 5-6) per-journal
 *     records, one entry per journal_id. Covers Core Collection (2 of 30
 *     with real 2023-2024 output — most are too young) and the curated
 *     Global Benchmark seed (~1,023 records total, safe to bundle). See
 *     posi-data's pjr-seed-corpus-global993-2026 audit. Written through
 *     unmodified — see src/lib/pci.ts for the typed loader.
 *   - src/lib/citation-rankings.json — DEPRECATED archive of the PCI-based
 *     Citation Q (PJR-SPEC.md § 8), retired by POSI-EVAL-1.0; kept in sync
 *     for the record, read by no page. Original note:
 *     Core Collection journal_ids only. Tiny (2 records as of this
 *     writing) — every other Core Collection journal either lacks real
 *     PCI or its PSC category's real-PCI peer pool hasn't reached
 *     MIN_CATEGORY_SIZE=20 yet.
 *
 * Does NOT pull collections/publisher-catalog.json (~5MB) — that file is
 * fetched directly from data.posi.panorama-sg.com at runtime by
 * src/lib/publisher-catalog-client.ts, never vendored into this repo or
 * its Cloudflare Pages deployment at all. Baking the full publisher-
 * catalog expansion into this repo (first as static HTML, then even as a
 * same-origin static asset copied on every sync) produced multi-MB static
 * pages that broke a live Cloudflare Pages deployment ("Failed to publish
 * assets") — see git history around 2026-08-13 for the incident, and
 * posi-data-delivery's README for why a dedicated external data layer
 * replaces vendoring entirely rather than just moving the fetch to
 * runtime within the same deployment.
 *
 * Usage:
 *   node scripts/sync-corpus.mjs
 *   POSI_DATA_BASE=http://localhost:8000 node scripts/sync-corpus.mjs
 */

import { writeFileSync } from 'fs'
import { resolve } from 'path'
import { withoutWithdrawn } from './lib/withdrawn.mjs'

// Duplicated in src/lib/publisher-catalog-client.ts (kept as a plain
// literal in each rather than a shared cross-boundary import — this is a
// standalone Node script, not part of the Next.js app, and importing from
// src/ here would tie the script's module resolution to the app's
// bundler config for no real benefit at only two call sites).
// POSI_DATA_BASE=<url> reads from another copy of the data layer, e.g. a
// local server over a posi-data-delivery clone.
const POSI_DATA_BASE = process.env.POSI_DATA_BASE || 'https://data.posi.panorama-sg.com'

const UA = 'POSI-CorpusSync/0.2 (+https://posi.panorama-sg.com; posi@panoramagroup.org)'

async function fetchJson(url) {
  console.log(`Fetching ${url} ...`)
  const res = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(30000) })
  if (!res.ok) throw new Error(`Failed to fetch ${url}: HTTP ${res.status}`)
  const text = await res.text()
  return JSON.parse(text) // fail fast on malformed JSON rather than writing it
}

async function main() {
  const current = await fetchJson(`${POSI_DATA_BASE}/current.json`)
  console.log(`current.json -> snapshot ${current.snapshot} (is_official_release: ${current.is_official_release})`)
  const manifest = await fetchJson(`${POSI_DATA_BASE}${current.manifest}`)
  const snapshotDir = current.manifest.replace(/\/manifest\.json$/, '')

  // Journals withdrawn from the database (src/lib/withdrawn-journals.json) are dropped from every file.
  const coreCollection = withoutWithdrawn(await fetchJson(`${POSI_DATA_BASE}${snapshotDir}/collections/core-collection.json`), 'core-collection')
  writeFileSync(resolve('src/lib/core-collection.json'), JSON.stringify(coreCollection, null, 2) + '\n', 'utf-8')
  console.log(`  Wrote src/lib/core-collection.json (${coreCollection.length} records)`)
  // The Core Collection journals have Chinese record pages (/zh/journal/<code>/); the interface's link helper reads
  // their codes from this small file instead of bundling the whole collection.
  const coreCodes = coreCollection.filter(j => !j.collection_status || j.collection_status === 'core').map(j => j.journal_code).sort()
  writeFileSync(resolve('src/i18n/core-journal-codes.json'), JSON.stringify(coreCodes, null, 2) + '\n', 'utf-8')
  console.log(`  Wrote src/i18n/core-journal-codes.json (${coreCodes.length} codes)`)

  const curated = await fetchJson(`${POSI_DATA_BASE}${snapshotDir}/collections/benchmark-curated.json`)
  writeFileSync(resolve('src/lib/global-benchmark.json'), JSON.stringify(curated, null, 2) + '\n', 'utf-8')
  console.log(`  Wrote src/lib/global-benchmark.json — curated only (${curated.length} records, statically bundled)`)

  // Optional: older snapshots (before posi-data#22) have no collections/
  // pcs.json at all. Don't fail the whole sync over that — warn and leave
  // the existing src/lib/pcs.json untouched so a partial/older delivery
  // snapshot can't silently wipe real PCS data already synced.
  try {
    const pcs = withoutWithdrawn(await fetchJson(`${POSI_DATA_BASE}${snapshotDir}/collections/pcs.json`), 'pcs')
    writeFileSync(resolve('src/lib/pcs.json'), JSON.stringify(pcs, null, 2) + '\n', 'utf-8')
    const computed = pcs.filter(r => r.pcs != null).length
    console.log(`  Wrote src/lib/pcs.json (${pcs.length} records, ${computed} with a computed pcs value)`)
  } catch (err) {
    console.warn(`  Skipped src/lib/pcs.json — ${err.message}`)
  }

  // Same tolerant pattern as pcs.json above — an older snapshot with no
  // collections/pci.json shouldn't wipe real PCI data already synced.
  try {
    const pci = withoutWithdrawn(await fetchJson(`${POSI_DATA_BASE}${snapshotDir}/collections/pci.json`), 'pci')
    writeFileSync(resolve('src/lib/pci.json'), JSON.stringify(pci, null, 2) + '\n', 'utf-8')
    const computed = pci.filter(r => r.pci != null).length
    console.log(`  Wrote src/lib/pci.json (${pci.length} records, ${computed} with a computed pci value)`)
  } catch (err) {
    console.warn(`  Skipped src/lib/pci.json — ${err.message}`)
  }

  // Real Citation Q — Core Collection journal_ids only (see posi-data's
  // publish-data-snapshot.mjs header for why Global Benchmark journals
  // pooled into the ranking peer group never appear in this collection
  // themselves). Not every snapshot has this collection yet.
  try {
    const rankings = withoutWithdrawn(await fetchJson(`${POSI_DATA_BASE}${snapshotDir}/collections/citation-rankings.json`), 'citation-rankings')
    writeFileSync(resolve('src/lib/citation-rankings.json'), JSON.stringify(rankings, null, 2) + '\n', 'utf-8')
    const ranked = rankings.filter(r => r.ranking_method !== 'unavailable').length
    console.log(`  Wrote src/lib/citation-rankings.json (${rankings.length} records, ${ranked} with a real Citation Q)`)
  } catch (err) {
    console.warn(`  Skipped src/lib/citation-rankings.json — ${err.message}`)
  }

  // Related parties and independent-review status (posi-data GOVERNANCE-1.0.md), for the notices on their journals'
  // pages. Snapshots before the registers existed do not have this collection.
  try {
    const g = await fetchJson(`${POSI_DATA_BASE}${snapshotDir}/collections/governance.json`)
    const { registry_version, related_party_results, related_parties } = g
    if (!related_party_results?.length || !related_parties?.length) throw new Error('governance.json has no review status or related parties')
    writeFileSync(resolve('src/lib/governance.json'), JSON.stringify({ registry_version, related_party_results, related_parties }, null, 2) + '\n', 'utf-8')
    console.log(`  Wrote src/lib/governance.json (${related_parties.length} related parties)`)
  } catch (err) {
    console.warn(`  Skipped src/lib/governance.json — ${err.message}`)
  }

  // Tiny, safe-to-bundle companion so build-time pages can show an accurate
  // publisher-catalog total count (e.g. stat cards) without importing the
  // full multi-MB collection. mature_evidence/not_yet_mature reflect
  // citation_preview.history_evidence only (real, checkable OpenAlex
  // activity evidence >=5 years back) — NOT a ranking split.
  // citation_preview is diagnostic-only (rank/percentile/quartile always
  // null, status always "diagnostic_only"); see posi-data's audits/
  // migrations/citation-preview-correction-2026/ for why the earlier
  // mature_ranked/mature_unclassified split (tied to a withdrawn Citation
  // Q ranking) was removed. Fetched here (not derived from manifest counts)
  // so this stays correct even if the manifest's own count fields lag.
  const publisherCatalog = await fetchJson(`${POSI_DATA_BASE}${snapshotDir}/collections/publisher-catalog.json`)
  const meta = {
    count: publisherCatalog.length,
    mature_evidence: publisherCatalog.filter(j => j.citation_preview?.history_evidence?.has_activity_5y_ago === true).length,
    not_yet_mature: publisherCatalog.filter(j => j.citation_preview?.history_evidence?.has_activity_5y_ago === false).length,
    snapshot: current.snapshot,
    generated_at: new Date().toISOString(),
  }
  writeFileSync(resolve('src/lib/publisher-catalog-meta.json'), JSON.stringify(meta, null, 2) + '\n', 'utf-8')
  console.log(`  Wrote src/lib/publisher-catalog-meta.json — counts only, statically bundled (${JSON.stringify(meta)})`)

  console.log(`\nSynced to posi-data-delivery snapshot ${current.snapshot} (posi-data@${manifest.data_commit.slice(0, 7)}). Review the diff, then commit.`)
}

main().catch(err => { console.error(err); process.exit(1) })
