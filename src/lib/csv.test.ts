import { test } from 'node:test'
import assert from 'node:assert/strict'
import { csvCell, csvRow } from './csv.ts'

test('formula-like string cells are neutralised', () => {
  for (const s of ['=2+5', '+2+5', '-2+5', '@SUM(A1)', '\t=cmd', '\r=cmd', '  =2+5']) {
    assert.ok(csvCell(s).startsWith(`'`) || csvCell(s).startsWith(`"'`), csvCell(s))
  }
  assert.equal(csvCell('=HYPERLINK("https://example.invalid")'), `"'=HYPERLINK(""https://example.invalid"")"`)
})

test('ordinary text, numbers and empties pass through', () => {
  assert.equal(csvCell('Journal of Examples'), 'Journal of Examples')
  assert.equal(csvCell(-1.25), '-1.25')
  assert.equal(csvCell(0), '0')
  assert.equal(csvCell(true), 'true')
  assert.equal(csvCell(null), '')
  assert.equal(csvCell(undefined), '')
})

test('quoting still applies', () => {
  assert.equal(csvCell('a,b'), '"a,b"')
  assert.equal(csvCell('say "hi"'), '"say ""hi"""')
  assert.equal(csvRow(['=x', 'a,b', 3]), `'=x,"a,b",3`)
})
