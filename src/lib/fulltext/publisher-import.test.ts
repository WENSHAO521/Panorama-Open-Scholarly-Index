import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const script = fileURLToPath(new URL('../../../scripts/import-publisher-manifest.mjs', import.meta.url))
const record = {
  doi: '10.63802/test.1',
  landingUrl: 'https://journals.panorama-sg.com/Test/article/view/1',
  pdfUrls: ['https://journals.panorama-sg.com/Test/article/download/1/2/3'],
  license: 'cc-by-4.0',
  verifiedAt: '2025-01-02',
}
const snapshot = (records: unknown[]) => JSON.stringify({ schemaVersion: 1, publisher: 'PSG', records })

test('import protects existing metadata and requires explicit removals', () => {
  const dir = mkdtempSync(join(tmpdir(), 'posi-publisher-test-'))
  try {
    const input = join(dir, 'incoming.json')
    const output = join(dir, 'current.json')
    const original = snapshot([record])
    writeFileSync(output, original)
    const run = (...flags: string[]) => spawnSync(process.execPath, [script, input, output, ...flags], { encoding: 'utf8' })
    writeFileSync(input, snapshot([{ ...record, verifiedAt: '2025-01-01' }]))
    assert.notEqual(run().status, 0)
    assert.equal(readFileSync(output, 'utf8'), original)
    writeFileSync(input, snapshot([]))
    assert.notEqual(run().status, 0)
    assert.equal(readFileSync(output, 'utf8'), original)
    const removed = run('--allow-removals')
    assert.equal(removed.status, 0, removed.stderr)
    assert.deepEqual(JSON.parse(readFileSync(output, 'utf8')).records, [])
  } finally { rmSync(dir, { recursive: true, force: true }) }
})
