// Validate a publisher-controlled, complete OJS metadata export before replacing
// the public manifest. No credentials, scraping, or network requests.
import { readFile, writeFile, rename, rm } from 'node:fs/promises'
import { parsePublisherManifest } from '../src/lib/fulltext/publisher-manifest.ts'

const [input, output] = process.argv.slice(2)
if (!input) throw new Error('Usage: node scripts/import-publisher-manifest.mjs <export.json> [output.json]')
const source = JSON.parse(await readFile(input, 'utf8'))
if (source.schemaVersion !== 1 || source.publisher !== 'PSG' || !Array.isArray(source.records)) throw new Error('Invalid publisher export envelope')
const records = []
const seen = new Set()
const errors = []
for (const [index, row] of source.records.entries()) {
  if (!row || typeof row.doi !== 'string' || !Array.isArray(row.pdfUrls) ||
      typeof row.verifiedAt !== 'string' || Date.parse(row.verifiedAt) > Date.now()) {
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
if (errors.length) {
  console.error(JSON.stringify({ accepted: records.length, rejected: errors.length, errors }, null, 2))
  process.exitCode = 1
} else if (!records.length) {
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
  console.log(JSON.stringify({ accepted: records.length, rejected: 0, output: output ?? null }))
}
