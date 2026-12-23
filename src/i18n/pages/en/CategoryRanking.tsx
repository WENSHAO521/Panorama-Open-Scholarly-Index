export const text = {
  allTitle: 'Citation Rankings, all categories', rankings: 'Rankings', allCrumb: 'All categories', csv: 'Ranked journals CSV',
  allLead: (n: string) => <>All {n} journals with a category rank, listed by PNCI. Ranks, percentiles, quartiles and zones are each journal&rsquo;s place within its own PSC category.</>,
  lead: (n: string, code: string, name: string, domain: string, core: number) => <>{n} journals in <span className="font-mono">{code}</span> {name} ({domain}), ranked by PNCI. {core > 0 ? `${core} of them are Core Collection journals.` : ''}</>,
  none: (code: string, name: string, domain: string, when: string, why: string) => <><span className="font-mono">{code}</span> {name} ({domain}) has no Citation Ranking{when}{why}.</>,
  yet: ' yet', inYear: (y: number) => ` in ${y}`, tooFew: (q: number) => `: fewer than ${q} journals meet the minimum data requirements`,
  snapshot: (d: string) => ` Snapshot ${d}.`, how: 'How the ranking works', end: '.',
  capped: (cap: string, total: string, ranked: React.ReactNode, complete: React.ReactNode, index: React.ReactNode) => <>Showing the top {cap} of {total} journals. The {ranked} lists every ranked journal; the {complete} has every journal of the edition, and the {index} lists one file per category.</>,
  rankedCsv: 'ranked journals CSV', completeCsv: 'complete CSV', editionIndex: 'edition index',
  provisionalZones: (n: number, z: number) => `This category has ${n} ranked journals: POSI Zones are provisional below ${z}.`,
  noZones: (n: number, z: number) => `This category has ${n} ranked journals: no POSI Zones are assigned below ${z}.`,
  footer: (v: string, p: number, m: number) => `${v}. Provisional rankings (dashed) have ${p}–${m} eligible items or items from a single publication year, and carry no zone.`,
  unranked: (n: string, current: boolean) => ` ${n} further journals in this category have citation data but no rank (too few items, incomplete citation coverage, or category too small)${current ? '; their PNCI is shown on their journal pages' : ''}.`,
}
