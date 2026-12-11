// Resolve an immutable Cloudflare preview from the trusted deployment bot's
// comment for this exact PR head. Never execute comment content or use a branch alias.
import { setTimeout as delay } from 'node:timers/promises'

const { GITHUB_REPOSITORY, GITHUB_TOKEN, PR_NUMBER, PR_HEAD_SHA } = process.env
if (!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(GITHUB_REPOSITORY ?? '') ||
    !/^[1-9]\d*$/.test(PR_NUMBER ?? '') ||
    !/^[a-f0-9]{40}$/.test(PR_HEAD_SHA ?? '') || !GITHUB_TOKEN) throw new Error('Missing PR deployment context')
const endpoint = 'https://api.github.com/repos/' + GITHUB_REPOSITORY + '/issues/' + PR_NUMBER + '/comments?per_page=100'
const headers = { Authorization: 'Bearer ' + GITHUB_TOKEN, Accept: 'application/vnd.github+json' }
const short = PR_HEAD_SHA.slice(0, 7)
for (let i = 0; i < 36; i++) {
  const response = await fetch(endpoint, { headers, signal: AbortSignal.timeout(10000), redirect: 'error' })
  if (!response.ok) throw new Error('PR comments HTTP ' + response.status)
  const comments = await response.json()
  for (const comment of comments.slice().reverse()) {
    if (comment.user?.login !== 'cloudflare-workers-and-pages[bot]' || comment.user?.type !== 'Bot') continue
    const body = comment.body ?? ''
    if (!body.includes('<code>' + short + '</code>') && !body.includes('<code>' + PR_HEAD_SHA + '</code>')) continue
    if (!body.includes('Deploy successful!')) continue
    const match = /https:\/\/[a-f0-9]{8}\.panorama-open-scholarly-index\.pages\.dev(?=['"<\s]|$)/.exec(body)
    if (match) {
      process.stdout.write(match[0] + '\n')
      process.exit(0)
    }
  }
  if (i < 35) await delay(15000)
}
throw new Error('No successful exact-head Cloudflare preview found within the bounded polling window')
