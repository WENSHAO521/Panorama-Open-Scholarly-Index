import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

// The published OpenAPI description of the static data interface
// (public/openapi.json, served at /openapi.json) must stay valid and
// keep describing the real data-layer contract: current pointer,
// dated snapshots with checksums, formal releases, site data v1.
const spec = JSON.parse(readFileSync(new URL('../../public/openapi.json', import.meta.url), 'utf8'))

test('openapi spec is 3.1 with the data layer as its only server', () => {
  assert.equal(spec.openapi, '3.1.0')
  assert.deepEqual(spec.servers, [{ url: 'https://data.posi.panorama-sg.com' }])
  assert.equal(spec.info.license.name, 'CC BY 4.0')
})

test('openapi spec covers pointer, snapshot, checksum, collection and release paths', () => {
  for (const path of [
    '/current.json',
    '/snapshots/{date}/manifest.json',
    '/snapshots/{date}/SHA256SUMS',
    '/snapshots/{date}/collections/{collection}',
    '/releases/{release}/manifest.json',
    '/site/v1/{path}',
  ]) {
    assert.ok(spec.paths[path]?.get, `missing GET ${path}`)
    assert.ok(spec.paths[path].get.responses['200'], `missing 200 for ${path}`)
  }
})

test('openapi spec states the honest limits: no server-side query, missing is not zero', () => {
  const text = JSON.stringify(spec)
  assert.match(text, /no server-side filtering, search or pagination/)
  assert.match(text, /never zero-filled/)
  assert.match(text, /not itself a release/)
})

test('openapi schemas keep snapshot and release distinguishable', () => {
  const current = spec.components.schemas.Current
  assert.ok(current.required.includes('is_official_release'))
  assert.ok(current.required.includes('latest_release'))
  assert.ok(spec.components.schemas.Manifest.properties.files)
})

test('openapi collections allow top-level arrays and snapshot revision suffixes', () => {
  const coll = spec.paths['/snapshots/{date}/collections/{collection}'].get
  const schema = coll.responses['200'].content['application/json'].schema
  assert.ok(schema.oneOf.some((s: { type?: string }) => s.type === 'array'))
  const date = coll.parameters.find((p: { name: string }) => p.name === 'date')
  assert.match('2026-10-11-3', new RegExp(date.schema.pattern))
  assert.match('2026-12-17', new RegExp(date.schema.pattern))
})

test('openapi spec covers the journal files, the methods and the benchmark snapshots', () => {
  for (const path of [
    '/site/v1/journal/{code}.json',
    '/site/v1/j/{shard}.json',
    '/snapshots/{date}/collections/governance.json',
    '/benchmarks/index.json',
    '/benchmarks/{id}/manifest.json',
    '/benchmarks/{id}/{file}',
  ]) assert.ok(spec.paths[path]?.get.responses['200'], `missing GET ${path}`)
  for (const [, ref] of JSON.stringify(spec).matchAll(/"#\/components\/schemas\/(\w+)"/g)) assert.ok(spec.components.schemas[ref], ref)
  // categories.json and exclusions.json are arrays, the other files objects.
  const file = spec.paths['/benchmarks/{id}/{file}'].get.responses['200'].content['application/json'].schema
  assert.deepEqual(file.oneOf.map((s: { type: string }) => s.type), ['object', 'array'])
  const shard = new RegExp(spec.paths['/site/v1/j/{shard}.json'].get.parameters[0].schema.pattern)
  for (const s of ['0000', '0829', '1023']) assert.match(s, shard)
  for (const s of ['1024', '829']) assert.doesNotMatch(s, shard)
})

test('openapi spec keeps experimental results apart from journal indicators', () => {
  const { MetricStatement, BenchmarkIndex } = spec.components.schemas
  assert.equal(MetricStatement.properties.series.const, 'official_annual')
  assert.ok(BenchmarkIndex.properties.snapshots.items.properties.status.enum.includes('experimental'))
  assert.match(spec.paths['/benchmarks/index.json'].get.description, /not used by any published rank/)
})
