import type { Work } from '../openalex'

/** Publications a page hands to the assistant, to be organised into a review; `q` is the search that found them. */
export interface ReviewRequest { q: string; works: Work[] }

const EVENT = 'posi-assistant'

/** Opens the assistant (components/Assistant.tsx) from anywhere on the page. */
export function openAssistant(review: ReviewRequest): void {
  window.dispatchEvent(new CustomEvent(EVENT, { detail: review }))
}

export function onOpenAssistant(fn: (review: ReviewRequest) => void): () => void {
  const listen = (e: Event) => fn((e as CustomEvent<ReviewRequest>).detail)
  window.addEventListener(EVENT, listen)
  return () => window.removeEventListener(EVENT, listen)
}
