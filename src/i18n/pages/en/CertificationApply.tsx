export const FIELDS = [
  { key: 'title', label: 'Journal title', required: true, type: 'text' },
  { key: 'issn', label: 'ISSN (print or electronic)', required: true, type: 'text', help: 'Used to confirm the journal is indexed before you apply.' },
  { key: 'publisher', label: 'Publisher', required: true, type: 'text' },
  { key: 'website', label: 'Journal website', required: true, type: 'url' },
  { key: 'contact', label: 'Contact email', required: true, type: 'email', help: 'Where the evaluation report will be sent.' },
  { key: 'prefix', label: 'Crossref DOI prefix', required: false, type: 'text', help: 'For example 10.12345.' },
  { key: 'board', label: 'Editorial board page', required: true, type: 'url' },
  { key: 'review', label: 'Peer review policy page', required: true, type: 'url' },
  { key: 'fees', label: 'APC or fee information page', required: true, type: 'url' },
  { key: 'license', label: 'Open access or license policy page', required: false, type: 'url' },
  { key: 'ethics', label: 'Publication ethics and corrections policy page', required: true, type: 'url' },
] as const

export type Key = typeof FIELDS[number]['key']

export const text = {
  label: Object.fromEntries(FIELDS.map(f => [f.key, f.label])) as Record<Key, string>,
  help: Object.fromEntries(FIELDS.map(f => [f.key, 'help' in f ? f.help : ''])) as Record<Key, string>,
  optional: ' optional', check: 'Check', checking: 'Checking',
  badIssn: 'Enter an ISSN like 1234-5678.', required: 'Required.',
  badUrl: 'Enter a full address starting with https://', badEmail: 'Enter a valid email address.',
  found: (via: string, name: string) => <>Indexed via {via} as &ldquo;{name}&rdquo;</>,
  missing: 'Not found in Crossref or OpenAlex. Register DOIs with Crossref first; journals must be indexed before certification.',
  prepare: 'Prepare application', openMail: 'Open in your email',
  ready: 'Your mail app opens with the application addressed to {to}. Review it and press send.',
  notSent: 'Nothing is sent until you press send in your own email app.',
}
