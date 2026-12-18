// Run against a commit-specific Cloudflare preview, not the mutable branch alias.
// Chrome's real renderer loads the actual Next.js page and external metadata.
import { spawn } from 'node:child_process'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'

const preview = new URL(process.argv[2] ?? 'https://invalid.example')
const deployed = /^https:\/\/[a-f0-9]{8}\.panorama-open-scholarly-index\.pages\.dev$/.test(preview.origin)
const local = preview.protocol === 'http:' && preview.hostname === '127.0.0.1' && !!preview.port
if ((!deployed && !local) || preview.href !== preview.origin + '/') throw new Error('Supply an exact Cloudflare preview origin or an isolated loopback export origin.')
const profile = await mkdtemp(join(tmpdir(), 'posi-preview-'))
let chrome, socket
const report = []
try {
  // --no-sandbox/--disable-gpu: CI runners may deny the user-namespace
  // sandbox or GPU init, which makes headless Chrome exit before opening
  // its debugging port. This does not change what is checked on the page.
  chrome = spawn(process.env.CHROME_BIN || 'google-chrome', ['--headless', '--disable-dev-shm-usage',
    '--no-sandbox', '--disable-gpu',
    '--no-first-run', '--no-default-browser-check', '--remote-debugging-port=0', '--user-data-dir=' + profile, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] })
  let chromeStderr = ''
  chrome.stderr.on('data', chunk => { if (chromeStderr.length < 4000) chromeStderr += chunk })
  chrome.on('error', error => console.error(error.message))
  let port
  for (let i = 0; i < 150 && !port; i++) {
    try { port = Number((await readFile(join(profile, 'DevToolsActivePort'), 'utf8')).split('\n')[0]) } catch {}
    if (!port) await delay(200)
  }
  if (!port) throw new Error('Chrome debugging port unavailable; chrome stderr: ' + chromeStderr.slice(-2000))
  const tabs = await (await fetch('http://127.0.0.1:' + port + '/json/list', { signal: AbortSignal.timeout(5000) })).json()
  const tab = tabs.find(t => t.type === 'page')
  if (!tab) throw new Error('Chrome page unavailable')
  socket = new WebSocket(tab.webSocketDebuggerUrl)
  await new Promise((resolve, reject) => { socket.addEventListener('open', resolve, { once: true }); socket.addEventListener('error', reject, { once: true }) })
  let sequence = 0
  const pending = new Map()
  const failures = []
  const requests = new Map()
  const addFailure = entry => { if (failures.length < 40) failures.push(entry) }
  socket.addEventListener('message', event => {
    const msg = JSON.parse(event.data)
    if (msg.method === 'Network.requestWillBeSent') {
      const p = msg.params
      if (['Document', 'XHR', 'Fetch', 'Script'].includes(p.type)) requests.set(p.requestId, { url: p.request.url.split('?')[0], type: p.type })
    }
    if (msg.method === 'Network.responseReceived' && msg.params.response.status >= 400) {
      const p = msg.params
      addFailure({ type: p.type, status: p.response.status, url: p.response.url.split('?')[0] })
    }
    if (msg.method === 'Network.loadingFailed' && requests.has(msg.params.requestId)) {
      addFailure({ ...requests.get(msg.params.requestId), error: msg.params.errorText })
    }
    if (msg.method === 'Runtime.exceptionThrown') {
      addFailure({ type: 'exception', text: msg.params.exceptionDetails.exception?.description?.slice(0, 600) ?? msg.params.exceptionDetails.text })
    }
    const item = pending.get(msg.id)
    if (!item) return
    pending.delete(msg.id)
    clearTimeout(item.timer)
    if (msg.error) item.reject(new Error(msg.error.message))
    else item.resolve(msg.result)
  })
  const call = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++sequence
    const timer = setTimeout(() => { pending.delete(id); reject(new Error(method + ' timed out')) }, 10000)
    pending.set(id, { resolve, reject, timer })
    socket.send(JSON.stringify({ id, method, params }))
  })
  await call('Page.enable')
  await call('Network.enable')
  await call('Runtime.enable')
  for (const item of [
    { route: '/work/', locale: 'en', width: 1280, height: 900, title: 'Full-text sources' },
    { route: '/zh/work/', locale: 'zh-Hans', width: 390, height: 844, title: '全文来源' },
  ]) {
    await call('Emulation.setDeviceMetricsOverride', { width: item.width, height: item.height, deviceScaleFactor: 1, mobile: item.width < 500 })
    const page = new URL(item.route, preview)
    page.searchParams.set('id', '10.63802/hn.v2.2026.308')
    failures.length = 0
    requests.clear()
    const nav = await call('Page.navigate', { url: page.href })
    if (nav.errorText) throw new Error(nav.errorText)
    let result = null
    for (let i = 0; i < 90; i++) {
      const response = await call('Runtime.evaluate', { expression: "(() => {const h=document.getElementById('full-text-sources');const s=h?.closest('section');if(!s)return null;return {title:h.textContent,links:[...s.querySelectorAll('ul a')].map(a=>({url:a.href,label:a.getAttribute('aria-label'),target:a.target,rel:a.rel})),width:innerWidth,sectionWidth:s.clientWidth,scrollWidth:s.scrollWidth,loading:!!s.querySelector('p[role=status]')&&/Searching additional|正在检索其他/.test(s.textContent),sourceStatus:!!s.querySelector('details'),url:location.href}})()", returnByValue: true })
      result = response.result?.value ?? null
      const origin = await call('Runtime.evaluate', { expression: 'location.origin', returnByValue: true })
      if (String(origin.result?.value).endsWith('.cloudflareaccess.com')) break
      if (result?.title === item.title && result.links.length && result.sourceStatus && !result.loading && new URL(result.url).origin === preview.origin && new URL(result.url).pathname === item.route) break
      await delay(500)
    }
    const ok = result?.title === item.title && result.links.length > 0 && result.sourceStatus && !result.loading &&
      new URL(result.url).pathname === item.route && result.scrollWidth <= result.sectionWidth + 2 &&
      result.links.every(l => l.url.startsWith('https://') && l.target === '_blank' && l.rel.includes('noopener') && l.label)
    const pageState = await call('Runtime.evaluate', { expression: "({url:location.origin+location.pathname,title:document.title,readyState:document.readyState,headings:[...document.querySelectorAll('h1,h2')].slice(0,8).map(h=>h.textContent),body:document.body?.innerText.slice(0,1200)})", returnByValue: true })
    report.push({ locale: item.locale, width: item.width, ok: !!ok, result, page: pageState.result?.value ?? null, failures: [...failures] })
  }
  console.log(JSON.stringify({ mode: local ? 'local-static-export' : 'deployed-preview', preview: preview.origin, report }, null, 2))
  if (report.some(r => !r.ok)) process.exitCode = 1
} finally {
  socket?.close()
  if (chrome && chrome.exitCode === null && chrome.signalCode === null) {
    chrome.kill('SIGTERM')
    await delay(1000)
    if (chrome.exitCode === null && chrome.signalCode === null) chrome.kill('SIGKILL')
  }
  await rm(profile, { recursive: true, force: true, maxRetries: 3 }).catch(() => {})
}
