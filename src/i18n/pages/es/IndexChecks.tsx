import type { text as en } from '../en/IndexChecks'

export const text: typeof en = {
  title: 'Consultar otros índices', listName: 'Lista de fuentes de Scopus', searchIssn: 'En Scopus, buscar el ISSN', copyIssn: 'Copiar ISSN', copied: 'Copiado', copy: 'Copiar',
  inPubmed: id => <>Figura en la lista de revistas de PubMed, NLM ID {id}. Su página del NLM Catalog indica si está indexada en MEDLINE.</>,
  notPubmed: 'No figura en la lista de revistas de PubMed',
  note: 'Abre la Master Journal List de Clarivate, Scopus y el NLM Catalog. POSI es independiente de los tres; los estados de Scopus y PubMed son los que constan en las listas de revistas publicadas por Elsevier y la NLM.',
  sep: ', ', latest: 'más reciente',
  scopus: {
    none: 'No figura en la lista de fuentes de Scopus, que no incluye todos los títulos de Scopus',
    a: d => `Activa en Scopus${d ? `, con cobertura desde ${d}` : ''}`,
    i: d => `Inactiva en Scopus${d ? `, con cobertura hasta ${d}` : ''}`,
    x: d => `Excluida por Scopus${d ? ` (${d})` : ''}`,
    c: d => `Aceptada por Scopus, en proceso de incorporación${d ? ` (aceptada: ${d})` : ''}`,
  },
}
