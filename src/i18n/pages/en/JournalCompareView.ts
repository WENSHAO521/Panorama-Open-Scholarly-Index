export const text = {
  title: 'Compare journals',
  intro: 'Add up to four journals by ISSN. A dash means POSI does not record that value for the journal; it is not a zero. Check the metric year and ranking status rows before comparing scores: editions and statuses differ.',
  add: 'Add by ISSN', addBtn: 'Add', remove: 'Remove', loading: 'Loading…',
  notFound: 'Not found in the index', empty: 'No journals selected yet. Open a journal and choose Compare, or add an ISSN above.',
  rows: {
    publisher: 'Publisher', country: 'Country', subject: 'Subject category', oa: 'Open access', doaj: 'DOAJ',
    years: 'Years active', works: 'Publications', citations: 'Citations', hIndex: 'h-index', apc: 'APC',
    pqf: 'PQF', ajr: 'AJR rating', pci: 'PCI', pnci: 'PNCI', pcs: 'PCS', quartile: 'Citation Quartile',
    zone: 'POSI Zone', rank: 'Citation rank in category', percentile: 'Citation percentile',
    coverage: 'Citation coverage', metricYear: 'Metric year', snapshot: 'Ranking snapshot', rankingStatus: 'Ranking status',
  } as Record<string, string>,
  /** Recorded values that are words; the keys are the codes compareRows returns. */
  values: {
    OA: 'OA', 'Not OA': 'Not OA', Listed: 'Listed', 'Not listed': 'Not listed', None: 'None',
    official: 'official', provisional: 'provisional', insufficient_items: 'insufficient data', insufficient_category: 'category too small',
    incomplete_coverage: 'incomplete citation coverage', observation: 'under observation', not_available: 'not yet ranked', not_assigned: 'not assigned',
  } as Record<string, string>,
}
