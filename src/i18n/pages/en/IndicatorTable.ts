import type { MetricId, MetricReliability } from '@/lib/evaluation/metrics'

export const text = {
  title: 'Indicators in detail',
  lead: 'Annual values published under the methods in force. A value that could not be computed is marked as not computed and does not mean zero.',
  th: ['Indicator', 'Value', 'Metric year', 'Sample', 'Citation data retrieved', 'Version and data date'],
  names: { pnci: 'Field-normalized impact, basis of the ranking', pcs: 'Four-year citation score, supplementary', pci: 'Citation impact, Core Collection only' } as Record<MetricId, string>,
  notComputed: 'Not computed', notStated: 'Not stated',
  published: (y: string) => `items of ${y}`, items: (n: string) => `${n} items`,
  reliability: {
    adequate: 'Adequate sample', limited: 'Limited sample', illustrative: 'Illustrative, n < 5', incomplete_coverage: 'Incomplete citation data',
  } as Record<MetricReliability, string>,
  note: '“Citation data retrieved” is the share of these items for which the registry answered, not a share of all citations in the world. Values with different data dates are not directly comparable.',
}
