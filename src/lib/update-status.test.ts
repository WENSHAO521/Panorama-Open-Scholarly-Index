import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

// Regression (round 10 QA): the vendored pcs.json drops withdrawn journals
// at sync time, so `npm run status` must not compare its length against the
// manifest's raw journal_count — that left a permanent WARN (4320 vs 4321).
test('update-status compares pcs records after the withdrawn filter', () => {
  const script = readFileSync(new URL('../../scripts/update-status.mjs', import.meta.url), 'utf8')
  assert.match(script, /upstreamPcs\.filter\(\(r\) => !isWithdrawn\(r\)\)/)
  assert.doesNotMatch(script, /withoutWithdrawn\(upstreamPcs/)
  assert.doesNotMatch(script, /'pcs records', read\('pcs\.json'\)\.length, manifest\.journal_count/)
})
