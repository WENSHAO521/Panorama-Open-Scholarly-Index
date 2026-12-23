import type { text as en } from '../en/CitationFormatter'

export const text: typeof en = {
  notes: {
    psg: 'Format de citation auteur-date PSG : norme officielle de citation de Panorama Scholarly Group',
    apa: 'APA, 7e édition : Publication Manual of the American Psychological Association (7th ed.)',
    mla: 'MLA, 9e édition : MLA Handbook (9th ed.), 2021',
    chicago: 'Chicago, 17e édition, auteur-date : The Chicago Manual of Style (17th ed.)',
    footnote: 'Note de bas de page : Chicago, 17e édition, notes et bibliographie ; note complète à la première citation, note abrégée ensuite',
    gbt: 'GB/T 7714-2015 : norme nationale chinoise pour les références bibliographiques',
    bibtex: 'Format BibTeX : pour la gestion des références LaTeX',
    ris: 'Format RIS : compatible avec Zotero, Mendeley, EndNote et RefWorks',
  },
  footnote: 'Note de bas de page', inText: 'Citation dans le texte', shortNote: 'Note abrégée', copy: 'Copier', copied: 'Copié', copyTitle: 'Copier dans le presse-papiers',
}
