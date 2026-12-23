// Cloudflare Pages Function: POST /api/assistant, the free use of the AI search assistant. Everything else on the site is static.
import { answerFree, type CountStore, type FreeEnv } from '../../src/lib/assistant/free-server.ts'

export const onRequestPost = ({ request, env }: { request: Request; env: FreeEnv }): Promise<Response> =>
  answerFree(request, env, (caches as unknown as { default: CountStore }).default)
