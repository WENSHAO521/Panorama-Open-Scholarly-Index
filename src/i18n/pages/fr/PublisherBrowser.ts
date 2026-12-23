import type { text as en } from '../en/PublisherBrowser'

export const text: typeof en = {
  filter: 'Filtrer les éditeurs', placeholder: 'Filtrer par nom d’éditeur', sort: 'Trier',
  sorts: { journals: 'Nombre de revues', works: 'Nombre de travaux', oa: 'Part de libre accès', name: 'Nom, de A à Z' },
  count: 'éditeurs', loading: ', chargement de la liste complète',
  cols: { publisher: 'Éditeur', journals: 'Revues', core: 'Principale', oa: 'Libre accès', doaj: 'Dans le DOAJ', works: 'Travaux' },
  none: 'Aucun éditeur ne correspond à ce nom.',
  pagination: 'Pagination', previous: 'Précédent', next: 'Suivant', page: 'page {page} sur {pages}',
}
