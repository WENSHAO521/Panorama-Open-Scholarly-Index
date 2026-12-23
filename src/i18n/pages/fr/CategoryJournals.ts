import type { text as en } from '../en/CategoryJournals'

export const text: typeof en = {
  byLetter: 'Par lettre initiale', filter: 'Filtrer les revues', placeholder: 'Filtrer par titre, éditeur ou ISSN',
  oa: 'Libre accès', doaj: 'Dans le DOAJ', coreOnly: 'Collection principale uniquement', sort: 'Trier', mostWorks: 'Nombre de travaux', titleAz: 'Titre, de A à Z',
  count: ' revues', startingWith: ' commençant par {letter}', digit: 'un chiffre ou un symbole', ofTotal: ' (sur {total} dans cette catégorie)',
  loadFailed: 'La liste des revues n’a pas pu être chargée.', loading: 'Chargement des revues',
  cols: { journal: 'Revue', issn: 'ISSN', country: 'Pays', works: 'Travaux', access: 'Accès', status: 'Statut' },
  core: 'Principale', indexed: 'Indexée', none: 'Aucune revue ne correspond à ces filtres.',
  pagination: 'Pagination', previous: 'Précédent', next: 'Suivant', page: 'page {page} sur {pages}',
}
