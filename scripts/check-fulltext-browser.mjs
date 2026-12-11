// Real Chromium fetch/CORS check from an isolated loopback origin.
// Serve only the two production provider modules, never arbitrary URLs.
import { createServer } from 'node:http'
import { readFile, mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { spawn } from 'node:child_process'
import { stripTypeScriptTypes } from 'node:module'

const modules = new Map()
for (const name of ['providers.ts', 'resolver.ts']) {
  const source = await readFile(new URL('../src/lib/fulltext/' + name, import.meta.url), 'utf8')
  modules.set('/' + name, stripTypeScriptTypes(source, { mode: 'strip' }))
}
const page = `<!doctype html><meta charset="utf-8"><title>POSI full-text browser diagnostics</title>
<script type="module">
import { discoverFullText, discoverBiomedicalFullText } from '/providers.ts'
const cases = [
  ['PLOS OA', () => discoverFullText('10.1371/journal.pone.0000001')],
  ['PSG article', () => discoverFullText('10.63802/hn.v2.2026.308')],
  ['PubMed', () => discoverBiomedicalFullText('pmid:18431481')],
  ['HAL positive sample', () => discoverFullText('10.70675/4dec4749zd94bz4282z9200z992f4b6f5b1b')]
]
const report = []
const requests = []
const originalFetch = globalThis.fetch
let activeFixture = ''
globalThis.fetch = async (url, options) => {
  const row = { fixture: activeFixture, host: new URL(String(url)).hostname, status: null }
  requests.push(row)
  try {
    const response = await originalFetch(url, options)
    row.status = response.status
    return response
  } catch (error) {
    row.error = error.name
    throw error
  }
}
try {
  for (const [fixture, query] of cases) {
    activeFixture = fixture
    const results = await query()
    report.push({ fixture, sources: results.map(r => ({ provider: r.provider, status: r.status, links: r.links.length })) })
  }
  await originalFetch('/result', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ origin: location.origin, report, requests }) })
} catch (e) {
  await originalFetch('/result', { method: 'POST', body: JSON.stringify({ error: String(e) }) })
}
</script>`
let finish
const completion = new Promise(resolve => { finish = resolve })
const server = createServer(async (req, res) => {
  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); res.end(page)
  } else if (req.method === 'GET' && modules.has(req.url)) {
    res.writeHead(200, { 'Content-Type': 'application/javascript; charset=utf-8' }); res.end(modules.get(req.url))
  } else if (req.method === 'POST' && req.url === '/result') {
    let body = ''
    for await (const chunk of req) {
      body += chunk
      if (body.length > 65536) { res.writeHead(413); res.end(); return }
    }
    try { finish(JSON.parse(body)); res.writeHead(204); res.end() }
    catch { res.writeHead(400); res.end() }
  } else { res.writeHead(404); res.end() }
})
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
const profile = await mkdtemp(join(tmpdir(), 'posi-chrome-'))
let browser
let timer
try {
  browser = spawn(process.env.CHROME_BIN || 'google-chrome', [
    '--headless', '--disable-dev-shm-usage', '--no-first-run', '--no-default-browser-check',
    '--user-data-dir=' + profile, 'http://127.0.0.1:' + server.address().port + '/'
  ], { stdio: 'ignore' })
  const ended = new Promise(resolve => {
    browser.once('error', e => resolve({ error: String(e) }))
    browser.once('exit', code => resolve({ error: 'Chromium exited: ' + code }))
  })
  const timeout = new Promise(resolve => { timer = setTimeout(() => resolve({ error: 'Browser diagnostic timeout' }), 95000) })
  const result = await Promise.race([completion, ended, timeout])
  console.log(JSON.stringify(result, null, 2))
  if (result.error || !Array.isArray(result.report) || result.report.length !== 4 ||
    result.report.some(r => r.fixture !== 'HAL positive sample' && !r.sources.some(s => s.status === 'found')) ||
    !result.report.find(r => r.fixture === 'PLOS OA')?.sources.some(s => s.provider === 'DOAJ' && s.status === 'found') ||
    !result.report.find(r => r.fixture === 'PSG article')?.sources.some(s => s.provider === 'PSG Journals (Crossref)' && s.status === 'found')) process.exitCode = 1
} finally {
  clearTimeout(timer)
  if (browser && browser.exitCode === null && browser.signalCode === null) {
    const exited = new Promise(resolve => browser.once('exit', resolve))
    browser.kill('SIGTERM')
    await Promise.race([exited, new Promise(resolve => setTimeout(resolve, 3000))])
    if (browser.exitCode === null && browser.signalCode === null) browser.kill('SIGKILL')
  }
  server.closeAllConnections()
  await new Promise(resolve => server.close(resolve))
  await rm(profile, { recursive: true, force: true, maxRetries: 3 }).catch(() => {})
}
