import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { relatedPartyOf, relatedResultsReviewed, type ReviewRow } from './governance.ts'

const core = createRequire(import.meta.url)('./core-collection.json') as { publisher: string; source_group: string }[]

test('every journal of the operator is recognised as a related party\'s', () => {
  for (const j of core) assert.equal(relatedPartyOf(j.publisher)?.relation === 'operator', j.source_group === 'psg', j.publisher)
  assert.equal(relatedPartyOf('Asia Technology Research Institute')?.relation, 'partner')
  assert.equal(relatedPartyOf('Another House; Panorama Scholarly Group Ltd')?.relation, 'operator')
  assert.equal(relatedPartyOf('Panorama Scholarly Group Partners'), null)
  assert.equal(relatedPartyOf(null), null)
})

test('results count as reviewed only when every layer has a review that is still valid', () => {
  const row = (status: string, valid_until: string | null): ReviewRow => ({ id: 'pqf', status, valid_until })
  const good = row('independently_reviewed', '2028-03-01')
  assert.equal(relatedResultsReviewed('2027-06-01', [good]), true)
  assert.equal(relatedResultsReviewed('2028-03-02', [good]), false)
  assert.equal(relatedResultsReviewed('2027-06-01', [good, row('not_yet_independently_reviewed', null)]), false)
  assert.equal(relatedResultsReviewed('2027-06-01', [row('review_not_confirmed', '2028-03-01')]), false)
  assert.equal(relatedResultsReviewed('2027-06-01', []), false)
})
