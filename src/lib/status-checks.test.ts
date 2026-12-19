import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { STATUS_CHECKS, parseCurrent, lagDays, runCheck } from './status-checks.ts'

test('every probe host is in the deployed CSP connect-src', () => {
  const headers = readFileSync(new URL('../../public/_headers', import.meta.url), 'utf8')
  const policy = headers.split('\n').find(line => /^\s*Content-Security-Policy:/i.test(line)) ?? ''
  const sources = (/connect-src\s+([^;]+);/.exec(policy)?.[1] ?? '').split(/\s+/)
  for (const def of STATUS_CHECKS) {
    assert.ok(sources.includes(new URL(def.url).origin), `${def.id} origin missing from connect-src`)
  }
  assert.match(policy, /frame-ancestors 'self'/)
  assert.match(headers, /X-Content-Type-Options: nosniff/)
  assert.match(headers, /Referrer-Policy:/)
  assert.match(headers, /Permissions-Policy:/)
})

test('parseCurrent reads the pointer and rejects the unexpected', () => {
  assert.deepEqual(parseCurrent({ snapshot: '2026-12-17', latest_release: 'POSI-R-2026.1' }),
    { snapshot: '2026-12-17', release: 'POSI-R-2026.1' })
  assert.deepEqual(parseCurrent(null), { snapshot: null, release: null })
  assert.deepEqual(parseCurrent({ snapshot: 7 }), { snapshot: null, release: null })
})

test('lagDays counts whole days and refuses non-dates', () => {
  assert.equal(lagDays('2026-12-17', '2026-12-18'), 1)
  assert.equal(lagDays('2026-12-18', '2026-12-18'), 0)
  assert.equal(lagDays(null, '2026-12-18'), null)
  assert.equal(lagDays('soon', '2026-12-18'), null)
  assert.equal(lagDays('2026-10-11-3', '2026-10-13'), 2)
  assert.equal(lagDays('2026-10-11-x', '2026-10-13'), null)
})

test('runCheck reports ok, http and unreachable without throwing', async () => {
  const def = STATUS_CHECKS[1]
  let t = 0
  const now = () => (t += 40)
  let seenCache: string | undefined
  const ok = await runCheck(def, async (_url, init) => { seenCache = init.cache; return { ok: true, status: 200, json: async () => ({}) } }, now)
  assert.equal(seenCache, 'no-store')
  assert.equal(ok.outcome.kind, 'ok')
  const http = await runCheck(def, async () => ({ ok: false, status: 429, json: async () => ({}) }), now)
  assert.deepEqual(http.outcome.kind === 'http' ? http.outcome.status : null, 429)
  const down = await runCheck(def, async () => { throw new Error('offline') }, now)
  assert.equal(down.outcome.kind, 'unreachable')
  const data = await runCheck(STATUS_CHECKS[0],
    async () => ({ ok: true, status: 200, json: async () => ({ snapshot: '2026-12-17', latest_release: 'POSI-R-2026.1' }) }), now)
  assert.equal(data.current?.snapshot, '2026-12-17')
})
