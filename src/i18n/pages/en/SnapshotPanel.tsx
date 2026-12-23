/** A label for a manifest key, made from the key itself. */
export function manifestLabel(k: string) {
  return k.replace(/_count$/, '').replace(/_version$/, '').replace(/_/g, ' ').replace(/\b(ajr|pcs|pci|psc|q)\b/gi, m => m.toUpperCase()).replace(/^./, c => c.toUpperCase())
}

export const text = {
  failed: 'Snapshot information could not be loaded. Please try again shortly.', loading: 'Loading snapshot manifest',
  release: 'Current release', snapshot: 'Current snapshot',
  official: (s: React.ReactNode) => <>Official release, published as snapshot {s}.</>,
  since: (r: React.ReactNode) => <>Data updated since release {r}; this snapshot is not itself a release.</>,
  pre: 'Pre-release data snapshot. No POSI-R release has been produced yet.',
  cutoff: (c: React.ReactNode) => <>Data cutoff {c}.</>,
  dataVersion: 'Data version', engineVersion: 'Engine version', file: 'File', open: 'Open',
  label: manifestLabel,
}
