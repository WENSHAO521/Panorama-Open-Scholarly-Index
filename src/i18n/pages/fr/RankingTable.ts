import type { text as en } from '../en/RankingTable'

export const text: typeof en = {
  collection: 'Collection', all: 'Toutes ({n})', core: 'Collection principale ({n})', indexed: 'Indexées ({n})',
  find: 'Rechercher une revue', findPlaceholder: 'Rechercher une revue, un éditeur ou un ISSN',
  category: 'Catégorie PSC', allCategories: 'Toutes les catégories PSC',
  quartile: 'Quartile de citations', allQuartiles: 'Tous les quartiles de citations',
  zone: 'POSI Zone', allZones: 'Toutes les POSI Zones',
  ajr: 'Note AJR', allAjr: 'Toutes les notes AJR', rating: 'Note {r}',
  lifecycle: 'Cycle de vie', allLifecycle: 'Toutes les étapes',
  lifecycles: { observation: 'Observation', early_stage: 'AJR-E (12–59 mois)', mature: 'AJR-M (60 mois ou plus)' },
  status: 'Statut de classement', allStatus: 'Officiel et provisoire',
  cols: { rank: 'Rang', rankTitle: 'Rang au sein de la catégorie PSC', journal: 'Revue', pnciTitle: 'POSI Normalized Citation Indicator (PNCI-1.0), l’indicateur de classement', percentile: 'Percentile', quartile: 'Quartile de citations', zone: 'POSI Zone', ajr: 'AJR', status: 'Statut' },
  coreCollection: 'Collection principale', sep: ', ',
  none: 'Aucune revue classée ne correspond à ces filtres.',
  pagination: 'Pagination', previous: 'Précédent', next: 'Suivant', page: 'page {page} sur {pages}',
}
