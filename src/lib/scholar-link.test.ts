import { test } from 'node:test'
import assert from 'node:assert/strict'
import { scholarSearchUrl, scholarWorkUrl } from './scholar-link.ts'

const q = (u: string) => new URL(u).searchParams.get('q')

test('a search link carries the words as typed, reserved characters included', () => {
  assert.equal(new URL(scholarSearchUrl('x')).origin, 'https://scholar.google.com')
  assert.equal(q(scholarSearchUrl(' R&D policy #1 ')), 'R&D policy #1')
  assert.equal(q(scholarSearchUrl('开放获取')), '开放获取')
})

test('a publication link searches the exact title, or the fallback without one', () => {
  assert.equal(q(scholarWorkUrl('Open access', '10.1000/x')), '"Open access"')
  assert.equal(q(scholarWorkUrl(null, '10.1000/x')), '10.1000/x')
  assert.equal(q(scholarWorkUrl('  ', '10.1000/x')), '10.1000/x')
})
