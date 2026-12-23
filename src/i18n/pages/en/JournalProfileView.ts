import { PSC_CONFIDENCE_TEXT } from '@/lib/journal-profile'

export const text = {
  noneTitle: 'No journal selected', noneBody: 'Open a journal from the directory or search by title or ISSN.',
  errorTitle: 'The journal could not be loaded', errorBody: 'Check the connection and reload the page.',
  missingTitle: 'Journal not found', missingBody: 'No indexed journal matches “{key}”. POSI indexes journals with an ISSN registered with Crossref or described by OpenAlex.',
  multidisciplinary: 'Multidisciplinary', since: 'Since {y}', journals: 'Journals',
  openAccess: 'Open access', publisherMissing: 'Publisher not recorded', alsoKnown: 'Also known as ',
  browse: 'Browse publications', website: 'Journal website', record: 'POSI record', certificate: 'Indexing certificate',
  stats: { publications: 'Publications', citations: 'Citations', apc: 'APC', apcUsd: 'APC (USD)', none: 'None', years: 'Years active' },
  subject: 'Subject', notClassified: 'Not yet classified',
  confidence: PSC_CONFIDENCE_TEXT,
  classA: '. Classification follows the', psc: 'POSI Subject Classification', classB: 'from the journal’s OpenAlex topics.',
  topics: 'Top OpenAlex topics, by works',
  coverage: 'Coverage',
  coverageCore: 'In the POSI Core Collection: the journal applied for certification and passed PQF evaluation.',
  coverageIndexed: 'Indexed in POSI from its registry metadata. Journals can apply for Core Collection certification.',
  sources: 'Sources: ', apply: 'Apply for certification',
  identifiers: 'Identifiers', crossrefDois: 'Crossref DOIs', country: 'Country', society: 'Society',
  evaluation: 'Evaluation', history: 'Ranking history', zoneCertificate: 'Zone certificate', how: 'How journals are evaluated',
  loading: 'Loading journal', search: 'Search journals', compare: 'Compare', appeal: 'Corrections and appeals',
}
