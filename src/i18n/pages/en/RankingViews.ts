import { RANKING_BASIS } from '@/lib/evaluation/rules'

export const text = {
  editions: 'Ranking editions', edition: 'Edition', current: ' · current',
  title: 'Journal Citation Rankings', titleYear: 'Journal Citation Rankings {year}', rankings: 'Rankings', download: 'Download {year}',
  leadA: 'Journals are ranked by ',
  leadB: `, the POSI Normalized Citation Indicator, within their PSC subject category. ${RANKING_BASIS} Categories are never pooled. `,
  leadAvailable: '{n} journals ranked in {cats} categories; snapshot {date}. ',
  methodologyPre: '', methodology: 'Methodology', end: '.',
  stats: [
    ['Ranking metric', 'PNCI', 'Citations per item relative to items of the same PSC field, publication year and document type ({pnci}). 1.00 is the field average.'],
    ['Citation Quartile', 'C-Q1 to C-Q4', 'From the mid-rank percentile: C-Q1 at 75 and above. Ties share rank and percentile.'],
    ['POSI Zone', 'Zone 1 to 4', 'Top 5%, top 5–20%, top 20–50%, lower 50%, from the same percentile. Official zones need {zone}+ journals in the category.'],
    ['Minimum data', '{items}+ items', 'Official: {items}+ eligible items over {years}+ publication years and {coverage}% citation coverage; {prov}–{max} items are provisional. Categories under {catq} journals are not ranked.'],
  ] as [string, string, string][],
  cats: 'Subject categories', catsPending: 'Each category gets its own ranking once the first edition is published.',
  notRanked: 'Not ranked', core: '{n} Core', sep: ', ',
  all: 'All categories', highest: 'Highest PNCI journals, top {n}',
  highestNote: 'Listed by PNCI across categories for browsing. Every rank, percentile, quartile and zone shown is the journal’s place within its own PSC category.',
  archived: 'The {year} edition, as published{snapshot}{archive}. Editions are frozen once published; each year is computed under the methodology version it names ({version}, {pnciVersion}), so ranks from different editions compare journals within that year only. Core Collection membership and AJR Ratings describe a journal’s current state and are shown with the current edition only.',
  snapshot: ' (snapshot {date})', archive: ', archive {archive}',
}
