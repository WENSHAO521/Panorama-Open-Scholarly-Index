export const text = {
  loading: 'Loading publication', notFoundTitle: 'Publication not found', errorTitle: 'Could not load this publication',
  noId: 'The address does not name a publication.',
  notFoundBody: 'No work found for "{id}" in OpenAlex, Crossref, DataCite or Zenodo.',
  errorBody: 'None of OpenAlex, Crossref, DataCite or Zenodo answered. This usually clears within a minute; reload the page to try again.',
  search: 'Search publications', breadcrumb: 'Breadcrumb', publications: 'Publications',
  openAccess: 'Open access ({status})', retracted: 'Retracted', untitled: 'Untitled',
  publisherPage: 'Publisher page', scholar: 'Find in Google Scholar', fullText: 'Full text', abstract: 'Abstract', noAbstract: 'No abstract is available for this publication.',
  keywords: 'Keywords', cite: 'Cite', citeFormat: 'Citation format', footnote: 'Footnote', inText: 'In-text', shortNote: 'Short note',
  copy: 'Copy', download: 'Download', moreStyles: 'MLA, Chicago and GB/T',
  publishedIn: 'Published in', noSource: 'No source recorded', volume: 'Volume', issue: 'Issue', pages: 'Pages', license: 'Licence',
  moreFromSource: 'More from this source', inPosi: 'In POSI', indexed: 'Indexed',
  inCore: 'Published in a Core Collection journal.', inIndexed: 'Published in an indexed journal.', eligible: ' Eligible for an indexing certificate.',
  issueCertificate: 'Issue a certificate', notJournal: 'Not a journal publication, so it is not certified.',
  citations: 'Citations', references: 'References', topic: 'Topic: {topic}{field}. Data: OpenAlex, CC0.',
  types: null as Record<string, string> | null,
  /** Open access routes and OpenAlex fields by their English name; a value without a name is shown as given. */
  oaStatus: {} as Record<string, string>, fields: {} as Record<string, string>,
}
