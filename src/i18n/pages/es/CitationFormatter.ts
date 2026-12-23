import type { text as en } from '../en/CitationFormatter'

export const text: typeof en = {
  notes: {
    psg: 'Formato de citas autor-fecha PSG: norma oficial de citas de Panorama Scholarly Group',
    apa: 'APA, 7.ª edición: Publication Manual of the American Psychological Association (7th ed.)',
    mla: 'MLA, 9.ª edición: MLA Handbook (9th ed.), 2021',
    chicago: 'Chicago, 17.ª edición, autor-fecha: The Chicago Manual of Style (17th ed.)',
    footnote: 'Nota al pie: Chicago, 17.ª edición, notas y bibliografía; nota completa en la primera cita y nota abreviada en las siguientes',
    gbt: 'GB/T 7714-2015: norma nacional china para referencias bibliográficas',
    bibtex: 'Formato BibTeX: para la gestión de referencias en LaTeX',
    ris: 'Formato RIS: compatible con Zotero, Mendeley, EndNote y RefWorks',
  },
  footnote: 'Nota al pie', inText: 'Cita en el texto', shortNote: 'Nota abreviada', copy: 'Copiar', copied: 'Copiado', copyTitle: 'Copiar al portapapeles',
}
