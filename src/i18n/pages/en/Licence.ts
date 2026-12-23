export const text = {
  names: {
    'publisher-specific-oa': 'Publisher-specific open licence',
    'other-oa': 'Other open licence',
    'implied-oa': 'Open access, no licence stated',
    'public-domain': 'Public domain',
    'public domain': 'Public domain',
    'open access': 'Open Access',
    "publisher's own license": "Publisher's own licence",
  } as Record<string, string>,
  publicDomainMark: 'Public Domain Mark', terms: (host: string) => `Licence terms (${host})`,
}
