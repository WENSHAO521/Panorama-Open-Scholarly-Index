export const text = {
  title: 'Check other indexes', listName: 'Scopus source list', searchIssn: 'In Scopus, search ISSN', copyIssn: 'Copy ISSN', copied: 'Copied', copy: 'Copy',
  inPubmed: (id: React.ReactNode) => <>In PubMed’s journal list, NLM ID {id}. Its NLM Catalog page states MEDLINE indexing.</>,
  notPubmed: 'Not found in PubMed’s journal list',
  note: 'Opens Clarivate’s Master Journal List, Scopus and the NLM Catalog. POSI is independent of all three; the Scopus and PubMed statuses are as stated in Elsevier’s and NLM’s published journal lists.',
  sep: ', ', latest: 'latest',
  scopus: {
    none: 'Not found in the Scopus source list, which does not include every Scopus title',
    a: (d: string | number | null) => `Active in Scopus${d ? `, covered since ${d}` : ''}`,
    i: (d: string | number | null) => `Inactive in Scopus${d ? `, coverage ended ${d}` : ''}`,
    x: (d: string | number | null) => `Discontinued by Scopus${d ? ` in ${d}` : ''}`,
    c: (d: string | number | null) => `Accepted by Scopus, being added${d ? ` (accepted ${d})` : ''}`,
  },
}
