import type { text as en } from '../en/IndexChecks'

export const text: typeof en = {
  title: 'Consulter d’autres index', listName: 'Liste des sources Scopus', searchIssn: 'Dans Scopus, rechercher l’ISSN', copyIssn: 'Copier l’ISSN', copied: 'Copié', copy: 'Copier',
  inPubmed: id => <>Figure dans la liste des revues de PubMed, NLM ID {id}. Sa page du NLM Catalog indique si elle est indexée dans MEDLINE.</>,
  notPubmed: 'Ne figure pas dans la liste des revues de PubMed',
  note: 'Ouvre la Master Journal List de Clarivate, Scopus et le NLM Catalog. POSI est indépendant de ces trois services ; les statuts Scopus et PubMed sont ceux des listes de revues publiées par Elsevier et la NLM.',
  sep: ', ', latest: 'la plus récente',
  scopus: {
    none: 'Ne figure pas dans la liste des sources Scopus, qui n’inclut pas tous les titres de Scopus',
    a: d => `Active dans Scopus${d ? `, début de couverture : ${d}` : ''}`,
    i: d => `Inactive dans Scopus${d ? `, fin de couverture : ${d}` : ''}`,
    x: d => `Exclue de Scopus${d ? ` (${d})` : ''}`,
    c: d => `Acceptée par Scopus, en cours d’intégration${d ? ` (acceptée : ${d})` : ''}`,
  },
}
