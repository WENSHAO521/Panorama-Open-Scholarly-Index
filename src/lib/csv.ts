// One CSV cell writer for every export (publication search, journal
// directory, citation rankings, the static /data/index/*.csv files).
// Titles and publisher names come from upstream metadata, so a cell can
// begin with =, +, -, @, a tab or a carriage return — spreadsheet apps
// would run that as a formula (CSV injection). String cells that could
// be read as a formula are prefixed with an apostrophe, which Excel and
// LibreOffice display as a text marker, not as part of the value.
// Numbers pass through untouched, so a negative metric stays numeric.

const FORMULA_START = /^[\s]*[=+\-@\t\r]/

export function csvCell(v: unknown): string {
  if (v === null || v === undefined) return ''
  if (typeof v === 'number' || typeof v === 'boolean') return String(v)
  let s = String(v)
  if (FORMULA_START.test(s)) s = `'${s}`
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
}

export function csvRow(values: unknown[]): string {
  return values.map(csvCell).join(',')
}
