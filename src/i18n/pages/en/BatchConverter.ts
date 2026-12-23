import type { BatchItem } from '@/lib/cite-batch'

export const text = {
  sourceNote: {
    doi: '', none: '',
    search: 'Found by title search - check it is the right work',
    input: 'Built from the input, not verified against Crossref',
  } as Record<BatchItem['source'], string>,
  failed: 'Conversion failed. Check the connection and try again.',
  converting: 'Converting {done} / {total}…', converted: '{n} converted', notFound: ' · {n} not found',
  outputFormat: 'Output format', sort: 'Sort A-Z', copyAll: 'Copy all', copied: 'Copied', download: 'Download',
  shortNote: 'Short note', inText: 'In-text', byHand: 'Not found - convert these by hand',
}
