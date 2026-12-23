import type { LifecycleStage } from '@/lib/evaluation/rules'

export const text = {
  collection: 'Collection', all: 'All ({n})', core: 'Core ({n})', indexed: 'Indexed ({n})',
  find: 'Find a journal', findPlaceholder: 'Find a journal, publisher or ISSN',
  category: 'PSC category', allCategories: 'All PSC categories',
  quartile: 'Citation Quartile', allQuartiles: 'All Citation Quartiles',
  zone: 'POSI Zone', allZones: 'All POSI Zones',
  ajr: 'AJR Rating', allAjr: 'All AJR Ratings', rating: 'Rating {r}',
  lifecycle: 'Lifecycle', allLifecycle: 'All lifecycle stages',
  lifecycles: { observation: 'Observation', early_stage: 'AJR-E (12–59 months)', mature: 'AJR-M (60+ months)' } as Record<Exclude<LifecycleStage, 'unknown'>, string>,
  status: 'Ranking status', allStatus: 'Official and provisional',
  cols: { rank: 'Rank', rankTitle: 'Rank within the PSC category', journal: 'Journal', pnciTitle: 'POSI Normalized Citation Indicator (PNCI-1.0), the ranking metric', percentile: 'Percentile', quartile: 'Citation Quartile', zone: 'POSI Zone', ajr: 'AJR', status: 'Status' },
  coreCollection: 'Core Collection', sep: ', ',
  none: 'No ranked journal matches these filters.',
  pagination: 'Pagination', previous: 'Previous', next: 'Next', page: 'page {page} of {pages}',
}
