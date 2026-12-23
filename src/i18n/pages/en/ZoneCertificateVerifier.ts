import { ZONE_SHARE } from '@/lib/zone-certificate'
import type { Zone } from '@/lib/zones'

export const text = {
  incomplete: 'This verification address is incomplete. Open it from the QR code on the certificate, or copy the full address printed under it.',
  loadError: 'The journal record could not be loaded. Check the connection and reload the page.',
  validTitle: 'Valid certificate',
  validBody: 'The certificate number matches its date of issue and the journal\u2019s zones in the current ranking edition.',
  mismatchTitle: 'Does not match the current ranking',
  mismatchBody: 'The certificate number does not match the journal\u2019s current zone. Either the zone has changed since the date of issue (a new Citation Ranking edition is published each December), the certificate was issued under the retired PCS-based zone trial (before 28 September 2026), or the certificate has been altered. The current zone is shown below; a new certificate can be issued from the journal\u2019s profile.',
  noJournal: 'No indexed journal matches the ISSN in this address.',
  number: 'Certificate number', issued: 'Issued', journal: 'Journal', zoneToday: 'Zone today',
  share: ZONE_SHARE as Record<Zone, string>,
  inA: ' in ', rank: 'rank',
  noZone: 'No official zone in the current Citation Ranking edition',
  footer: 'The certificate number is recomputed from the date of issue and the journal\u2019s current zones, so a certificate stays valid while its zones hold, whatever the rank movements within a zone. ',
  how: 'How zone certificates work', end: '.',
}
