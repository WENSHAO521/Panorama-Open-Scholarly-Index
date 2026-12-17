// Multi-journal comparison rows (Evaluation 1.1). Pure formatting over the
// static journal profiles: a missing value stays missing (null), never zero,
// and each journal's metric year / ranking status travels with its numbers so
// different editions are not silently compared as if they were one.

import type { JournalProfile } from './journal-profile'
// Same display formats as lib/evaluation/display.ts, inlined so this module
// stays importable by node --test (display.ts pulls rules.ts extensionless).
const fmtScore = (x: number) => x.toFixed(2)
const fmtPqf = (x: number) => String(Math.round(x * 100) / 100)

export const MAX_COMPARE = 4

/** ISSNs from the ?issn=a,b,c query: trimmed, de-duplicated, capped. */
export function parseCompareKeys(raw: string | null): string[] {
  if (!raw) return []
  const seen = new Set<string>()
  const out: string[] = []
  for (const part of raw.split(',')) {
    const key = part.trim().toUpperCase()
    if (!key || seen.has(key)) continue
    seen.add(key)
    out.push(key)
    if (out.length >= MAX_COMPARE) break
  }
  return out
}

export interface CompareRow {
  id: string
  /** One cell per journal; null = not recorded / not applicable. */
  values: (string | null)[]
}

const num = (x: number | undefined) => (x == null || !Number.isFinite(x) ? null : x.toLocaleString('en-US'))
const score = (x: number | undefined) => (x == null ? null : fmtScore(x))

export function compareRows(profiles: JournalProfile[]): CompareRow[] {
  const row = (id: string, f: (j: JournalProfile) => string | null): CompareRow => ({ id, values: profiles.map(f) })
  return [
    row('publisher', j => j.pub ?? null),
    row('country', j => j.cc ?? null),
    row('subject', j => j.ev?.cat ?? j.s ?? null),
    row('oa', j => (j.oa == null ? null : j.oa ? 'OA' : 'Not OA')),
    row('doaj', j => (j.dj == null ? null : j.dj ? 'Listed' : 'Not listed')),
    row('years', j => (j.y0 ? (j.y1 ? `${j.y0}–${j.y1}` : `${j.y0}–`) : null)),
    row('works', j => num(j.w ?? j.cr)),
    row('citations', j => num(j.c)),
    row('hIndex', j => num(j.h)),
    row('apc', j => j.apcx ?? (j.apc != null ? (j.apc === 0 ? 'None' : `USD ${num(j.apc)}`) : null)),
    row('pqf', j => (j.ev?.pqf == null ? null : fmtPqf(j.ev.pqf))),
    row('ajr', j => {
      const a = j.ev?.ajr
      if (!a) return null
      const status = a[3] && a[3] !== 'official' ? a[3] : null
      const date = a[4] ?? null
      const note = [status, date].filter(Boolean).join(', ')
      if (!a[0]) return note || null
      return note ? `${a[0]} (${note})` : a[0]
    }),
    row('pci', j => score(j.ev?.pci)),
    row('pnci', j => score(j.ev?.pnci)),
    row('pcs', j => score(j.ev?.pcs)),
    row('quartile', j => (j.ev?.q ? `C-${j.ev.q}` : null)),
    row('zone', j => (j.ev?.z ? `Zone ${j.ev.z}${j.ev.zs && j.ev.zs !== 'official' ? ` (${j.ev.zs})` : ''}` : null)),
    row('rank', j => (j.ev?.r == null ? null : (j.ev.rt ? `${j.ev.r} / ${j.ev.rt}` : String(j.ev.r)))),
    row('percentile', j => (j.ev?.p == null ? null : j.ev.p.toFixed(1))),
    row('coverage', j => (j.ev?.cov == null ? null : `${(j.ev.cov * 100).toFixed(1)}%`)),
    row('metricYear', j => (j.ev?.y ? String(j.ev.y) : null)),
    row('snapshot', j => j.ev?.snap ?? null),
    row('rankingStatus', j => j.ev?.st ?? null),
  ]
}
