// Each published citation indicator of a journal with everything needed to read it: the metric year, the years its items
// were published in, the number of items, the share of them whose citations were retrieved, the method version and the
// date of the data. One shape for the record page, the journal profile and the journal API (`metrics`, see
// public/openapi.json). It computes no value: every figure comes from the published editions, and a missing value stays
// null with its reason, never zero. Values of experimental methods do not belong here.

import type { JournalEvaluation } from './journal'
import type { PcsEntry } from '../pcs'
import type { PciEntry } from '../pci'
import { RANKING_THRESHOLDS } from './rules.ts'

export type MetricId = 'pnci' | 'pcs' | 'pci'
/** How far the number of items carries the value: under 5 illustrative, 5 to 19 limited, 20 or more adequate. */
export type MetricReliability = 'adequate' | 'limited' | 'illustrative' | 'incomplete_coverage'

export interface MetricStatement {
  id: MetricId
  /** An annual value under the method in force; live and experimental figures are never listed here. */
  series: 'official_annual'
  value: number | null
  /** Why there is no value, when the edition says so. */
  reason: string | null
  metric_year: number | null
  /** First and last publication year of the items counted. */
  window: { start: number; end: number } | null
  items: number | null
  /** Share of the items whose citation data was retrieved, 0 to 1; not a share of all citations in the world. */
  coverage: number | null
  reliability: MetricReliability | null
  version: string | null
  /** YYYY-MM-DD */
  data_date: string | null
}

/** PNCI-1.0 and PCS-1.0 count the items of the four complete years before the metric year (PCS-1.0-SPEC.md § 5). */
export function itemWindow(metricYear: number | null | undefined): { start: number; end: number } | null {
  return metricYear == null ? null : { start: metricYear - 4, end: metricYear - 1 }
}

export function metricReliability(value: number | null, items: number | null, coverage: number | null): MetricReliability | null {
  if (value === null || items === null) return null
  if (coverage !== null && coverage < RANKING_THRESHOLDS.minCoverage) return 'incomplete_coverage'
  return items < 5 ? 'illustrative' : items < 20 ? 'limited' : 'adequate'
}

/**
 * A journal's PCS record as the PCS edition states it. The Citation Ranking edition carries the same values and the items
 * and coverage behind them; `date` is the date of the PCS edition. What the edition does not state stays null.
 */
export function pcsFromEdition(r: {
  journal_id: string; metric_year: number; pcs?: number | null; pcs_methodology_version?: string | null
  eligible_citable_items: number | null; citation_coverage: number | null
}, date: string | null): PcsEntry {
  const w = itemWindow(r.metric_year)
  return {
    journal_id: r.journal_id, metric_year: r.metric_year, pcs: r.pcs ?? null,
    pcs_window_start_year: w?.start ?? null, pcs_window_end_year: w?.end ?? null,
    pcs_eligible_items: r.eligible_citable_items, pcs_items_with_citation_data: null, pcs_coverage: r.citation_coverage,
    pcs_source: null, pcs_source_retrieved_at: date, pcs_methodology_version: r.pcs_methodology_version ?? null,
  }
}

type Fields = Omit<MetricStatement, 'id' | 'series' | 'reliability'>
const day = (d: string | null | undefined) => d?.slice(0, 10) ?? null
const state = (id: MetricId, f: Fields): MetricStatement => ({
  id, series: 'official_annual', ...f, reason: f.value === null ? f.reason : null, reliability: metricReliability(f.value, f.items, f.coverage),
})
const noItems = (items: number | null | undefined) => (items === 0 ? 'no_eligible_items' : null)

/**
 * The statements of one journal, PNCI first because it alone decides the ranking. `pcs` is the journal's own PCS record;
 * without one the value of the PCS edition is stated with that edition's version and date. PCI is stated for Core
 * Collection journals only. Empty for a journal that no edition covers.
 */
export function metricStatements({ ev, core, pcs, pci, pcsEdition }: {
  ev: JournalEvaluation
  core: boolean
  pcs?: PcsEntry | null
  pci?: Omit<PciEntry, 'journal_id' | 'pci_citation_count' | 'pci_5yr' | 'pci_5yr_citable_items' | 'pci_5yr_numerator_capped' | 'pci_source'> | null
  pcsEdition?: { version: string | null; date: string | null } | null
}): MetricStatement[] {
  const c = ev.citations
  const year = c.metricYear ?? null
  const out: MetricStatement[] = []
  if (year !== null && ev.ranking.snapshot) {
    out.push(state('pnci', {
      value: c.pnci, reason: ev.ranking.reason, metric_year: year, window: itemWindow(year), items: c.eligibleItems, coverage: c.coverage,
      version: c.pnciModel, data_date: day(ev.ranking.snapshot),
    }))
  }
  if (pcs) {
    out.push(state('pcs', {
      value: pcs.pcs, reason: noItems(pcs.pcs_eligible_items), metric_year: pcs.metric_year,
      window: pcs.pcs_window_start_year !== null && pcs.pcs_window_end_year !== null ? { start: pcs.pcs_window_start_year, end: pcs.pcs_window_end_year } : null,
      items: pcs.pcs_eligible_items, coverage: pcs.pcs_coverage, version: pcs.pcs_methodology_version, data_date: day(pcs.pcs_source_retrieved_at),
    }))
  } else if (year !== null) {
    out.push(state('pcs', {
      value: c.pcs, reason: noItems(c.eligibleItems), metric_year: year, window: itemWindow(year), items: c.eligibleItems, coverage: c.coverage,
      version: pcsEdition?.version ?? null, data_date: day(pcsEdition?.date),
    }))
  }
  if (core && pci) {
    out.push(state('pci', {
      value: pci.pci, reason: noItems(pci.pci_citable_items), metric_year: pci.metric_year,
      window: pci.pci_window_start_year !== null && pci.pci_window_end_year !== null ? { start: pci.pci_window_start_year, end: pci.pci_window_end_year } : null,
      items: pci.pci_citable_items, coverage: null, version: pci.pci_methodology_version, data_date: day(pci.pci_source_retrieved_at),
    }))
  }
  return out
}
