// Related parties and independent-review status, from posi-data's governance registers (GOVERNANCE-1.0.md), synced with
// the other collections by scripts/sync-corpus.mjs. Pages must not call a result reviewed on any other basis.
import data from './governance.json' with { type: 'json' }

export interface RelatedParty { id: string; name: string; relation: string; publisher_names: string[] }
export interface ReviewRow { id: string; status: string; valid_until: string | null }

const key = (s: string) => s.normalize('NFKC').toLowerCase().replace(/[\s.,]+/g, ' ').trim()

/** The related party that publishes a journal, or null. A record can name several publishers, separated by semicolons. */
export function relatedPartyOf(publisher: string | null | undefined, parties: RelatedParty[] = data.related_parties): RelatedParty | null {
  const names = (publisher ?? '').split(';').map(key).filter(Boolean)
  return parties.find(p => p.publisher_names.some(n => names.includes(key(n)))) ?? null
}

/** Whether every layer of the related parties' results has a review that is still valid. */
export function relatedResultsReviewed(today = new Date().toISOString().slice(0, 10), rows: ReviewRow[] = data.related_party_results): boolean {
  return rows.length > 0 && rows.every(r => r.status === 'independently_reviewed' && !!r.valid_until && today <= r.valid_until)
}
