import type { text as en } from '../en/JournalCompareView'

export const text: typeof en = {
  title: 'Comparer des revues',
  intro: 'Ajoutez jusqu’à quatre revues par ISSN. Un tiret indique que POSI n’enregistre pas cette valeur pour la revue ; il ne s’agit pas d’un zéro. Vérifiez l’année des indicateurs et le statut de classement avant de comparer des scores : les éditions et les statuts diffèrent.',
  add: 'Ajouter par ISSN', addBtn: 'Ajouter', remove: 'Retirer', loading: 'Chargement…',
  notFound: 'Introuvable dans l’index', empty: 'Aucune revue sélectionnée pour le moment. Ouvrez une revue et choisissez « Comparer », ou ajoutez un ISSN ci-dessus.',
  rows: {
    publisher: 'Éditeur', country: 'Pays', subject: 'Catégorie thématique', oa: 'Libre accès', doaj: 'DOAJ',
    years: 'Années d’activité', works: 'Publications', citations: 'Citations', hIndex: 'Indice h', apc: 'APC',
    pqf: 'PQF', ajr: 'Note AJR', pci: 'PCI', pnci: 'PNCI', pcs: 'PCS', quartile: 'Quartile de citations',
    zone: 'POSI Zone', rank: 'Rang par citations dans la catégorie', percentile: 'Percentile de citations',
    coverage: 'Couverture des citations', metricYear: 'Année des indicateurs', snapshot: 'Instantané du classement', rankingStatus: 'Statut de classement',
  },
  values: {
    OA: 'Libre accès', 'Not OA': 'Pas en libre accès', Listed: 'Répertoriée', 'Not listed': 'Non répertoriée', None: 'Aucun',
    official: 'officiel', provisional: 'provisoire', insufficient_items: 'données insuffisantes', insufficient_category: 'catégorie trop petite',
    incomplete_coverage: 'couverture des citations incomplète', observation: 'période d’observation', not_available: 'pas encore classée', not_assigned: 'non attribuée',
  },
}
