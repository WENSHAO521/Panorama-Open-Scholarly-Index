import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { discoverFullText } from './providers.ts'

test('deployed CSP permits every fixed full-text metadata API without wildcard origins', async t => {
  const headers = readFileSync(new URL('../../../public/_headers', import.meta.url), 'utf8')
  const policy = headers.split('\n').find(line => /^\s*Content-Security-Policy:/i.test(line)) ?? ''
  const directive = /\bconnect-src\s+([^;]+);/.exec(policy)?.[1] ?? ''
  const sources = directive.split(/\s+/)
  assert.ok(sources.includes("'self'"))
  assert.ok(!sources.some(s => s === '*' || s === 'https:' || s.includes('*')))
  const origins = new Set<string>()
  t.mock.method(globalThis, 'fetch', async (url: string) => {
    origins.add(new URL(url).origin)
    return new Response(null, { status: 404 })
  })
  await discoverFullText('10.63802/csp-acceptance-test')
  assert.equal(origins.size, 6)
  for (const origin of origins) assert.ok(sources.includes(origin), 'Missing connect-src origin: ' + origin)
})
