import test from 'node:test'
import assert from 'node:assert/strict'
import { formatNumber, formatPercent } from './number.ts'

test('thousands are grouped with a comma, except where the language reads a comma as the decimal sign', () => {
  assert.equal(formatNumber('en', 186919), '186,919')
  assert.equal(formatNumber('ja', 1471402), '1,471,402')
  assert.equal(formatNumber('es', 1471402), '1\u202f471\u202f402')
  assert.equal(formatNumber('es', 554), '554')
})

test('the percent sign is parted from the figure where the language does so', () => {
  assert.equal(formatPercent('ko', 40.6), '41%')
  assert.equal(formatPercent('es', 40.6), '41\u00a0%')
})
