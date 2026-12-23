export type CitationFormat = 'psg' | 'apa' | 'mla' | 'chicago' | 'footnote' | 'gbt' | 'bibtex' | 'ris'

export const FORMAT_NOTES: Record<CitationFormat, string> = {
  psg:     'PSG Author-Date Citation Format - official citation standard of Panorama Scholarly Group',
  apa:     'APA 7th Edition - Publication Manual of the American Psychological Association (7th ed.)',
  mla:     'MLA 9th Edition - MLA Handbook (9th ed.), 2021',
  chicago: 'Chicago 17th Edition Author-Date - The Chicago Manual of Style (17th ed.)',
  footnote: 'Footnote - Chicago 17th Edition Notes-Bibliography: the full note the first time a work is cited, the short note after',
  gbt:     'GB/T 7714-2015 - Chinese national standard for bibliographic references',
  bibtex:  'BibTeX format - for use with LaTeX reference management',
  ris:     'RIS format - compatible with Zotero, Mendeley, EndNote, and RefWorks',
}

export const text = {
  notes: FORMAT_NOTES,
  footnote: 'Footnote', inText: 'In-text Citation', shortNote: 'Short note', copy: 'Copy', copied: 'Copied', copyTitle: 'Copy to clipboard',
}
