import { STATUS_TEXT, type ItemStatus } from '@/lib/certificate'

export type Verdict = 'valid' | 'changed' | 'tampered'

export const text = {
  verdict: {
    valid: { title: 'Valid certificate', body: 'The certificate is unaltered and every listed publication is indexed in POSI today.' },
    changed: { title: 'Authentic, but status has changed', body: 'The certificate is unaltered, but at least one listed publication is no longer indexed. See the items below.' },
    tampered: { title: 'Not valid', body: 'The certificate number does not match its date, snapshot and publication list. The certificate has been altered or the link is incomplete.' },
  } as Record<Verdict, { title: string; body: string }>,
  status: Object.fromEntries(Object.entries(STATUS_TEXT).map(([k, v]) => [k, v.text])) as Record<ItemStatus, string>,
  badAddress: 'Paste the full verification address printed under the QR code.',
  address: 'Verification address',
  addressHelp: 'Printed at the bottom of every certificate. Scanning the QR code opens the same address.',
  verify: 'Verify',
  number: 'Certificate number', issued: 'Issued', snapshot: 'Data snapshot', missing: 'missing',
  recheckedA: '(re-checked against the current snapshot ', recheckedB: ')',
  integrity: 'Content integrity',
  integrityOk: 'Number matches date, snapshot and publication list', integrityBad: 'Number does not match the content', checking: 'Checking',
  publication: 'Publication', accession: 'Accession', statusToday: 'Status today',
  journalStatus: 'Journal status: ', core: 'Core Collection', indexed: 'Indexed', via: ' · via ',
  footer: 'Verification recomputes the certificate number from its contents and re-checks each publication against Crossref, DataCite, Zenodo, OpenAlex and the current POSI index. The requester\u2019s name is not part of the link and is not verified. ',
  how: 'How certificates work', end: '.',
}
