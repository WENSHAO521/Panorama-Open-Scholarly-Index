// Validate a publisher-controlled, complete OJS metadata export before replacing
// the public manifest. No credentials, scraping, or network requests.
import { readFile, writeFile, rename, rm } from 'node:fs/promises'
import { parsePublisherManifest, validPublisherReviewDate } from '../src/lib/fulltext/publisher-manifest.ts'

const args = process.argv.slice(2)
const allowRemovals = args.includes('--allow-removals')
const positional = args.filter(a => a !== '--allow-removals')
const [input, output] = positional
if (!input || positional.length > 2 || positional.some(a => a.startsWith('--'))) throw new Error('Usage: node scripts/import-publisher-manifest.mjs <export.json> [output.json] [--allow-removals]')
const source = JSON.parse(await readFile(input, 'utf8'))
if (source.schemaVersion !== 1 || source.publisher !== 'PSG' || !Array.isArray(source.records)) throw new Error('Invalid publisher export envelope')
const records = []
const seen = new Set()
const errors = []
for (const [index, row] of source.records.entries()) {
  if (!row || typeof row.doi !== 'string' || !Array.isArray(row.pdfUrls) ||
      !validPublisherReviewDate(row.verifiedAt)) {
    errors.push({ index, reason: 'Invalid record fields or future review date' })
    continue
  }
  const doi = row.doi.trim().toLowerCase().replace(/^https:\/\/doi\.org\//, '')
  if (seen.has(doi)) { errors.push({ index, doi, reason: 'Duplicate DOI' }); continue }
  seen.add(doi)
  const links = parsePublisherManifest({ schemaVersion: 1, publisher: 'PSG', records: [row] }, doi)
  const landing = links.find(link => link.format === 'landing')
  const pdfs = links.filter(link => link.format === 'pdf')
  if (!landing || pdfs.length !== new Set(row.pdfUrls).size) {
    errors.push({ index, doi, reason: 'Missing valid landing page, rights or matching PDF URL' })
    continue
  }
  records.push({ doi, landingUrl: landing.url, pdfUrls: pdfs.map(p => p.url).sort(), license: landing.license, verifiedAt: row.verifiedAt })
}
// When replacing an existing file, require an explicit acknowledgement of
// removals and prevent older review dates from overwriting newer records.
let changes = { added: records.length, updated: 0, unchanged: 0, removed: 0 }
if (output && !errors.length) {
  let previous
  try { previous = JSON.parse(await readFile(output, 'utf8')) }
  catch (error) { if (error.code !== 'ENOENT') throw error }
  if (previous) {
    if (previous.schemaVersion !== 1 || previous.publisher !== 'PSG' || !Array.isArray(previous.records)) throw new Error('Existing manifest is invalid; refusing replacement')
    const old = new Map(previous.records.map(row => [row.doi, row]))
    if (old.size !== previous.records.length) throw new Error('Existing manifest contains duplicate DOI records')
    changes = { added: 0, updated: 0, unchanged: 0, removed: 0 }
    for (const row of records) {
      const prior = old.get(row.doi)
      if (!prior) { changes.added++; continue }
      if (!validPublisherReviewDate(prior.verifiedAt) || row.verifiedAt < prior.verifiedAt) errors.push({ doi: row.doi, reason: 'Older review date cannot replace newer metadata' })
      if (JSON.stringify(row) === JSON.stringify(prior)) changes.unchanged++
      else changes.updated++
      old.delete(row.doi)
    }
    changes.removed = old.size
    if (old.size && !allowRemovals) errors.push({ reason: 'Snapshot omits existing DOI records; use --allow-removals only after publisher review', dois: [...old.keys()].sort() })
  }
}
if (errors.length) {
  console.error(JSON.stringify({ accepted: records.length, rejected: errors.length, errors }, null, 2))
  process.exitCode = 1
} else if (!records.length && !(output && allowRemovals && changes.removed > 0)) {
  throw new Error('Refusing to replace manifest with an empty export')
} else {
  records.sort((a, b) => a.doi.localeCompare(b.doi, 'en'))
  const json = JSON.stringify({ schemaVersion: 1, publisher: 'PSG', records }, null, 2) + '\n'
  if (output) {
    const temporary = output + '.tmp-' + process.pid
    try {
      await writeFile(temporary, json, { flag: 'wx' })
      await rename(temporary, output)
    } finally { await rm(temporary, { force: true }) }
  }
  console.log(JSON.stringify({ accepted: records.length, rejected: 0, changes, output: output ?? null }))
}
