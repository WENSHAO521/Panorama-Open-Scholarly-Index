// French words that several page files share: evaluation states and factors, and what a DOI check found.
import type { ItemStatus } from '@/lib/certificate'
import type { PosiZone, PqfStatus } from '@/lib/evaluation/rules'

export const PQF_STATUS: Record<PqfStatus, string> = { eligible: 'Admissible', review_required: 'Examen requis', insufficient_evidence: 'Preuves insuffisantes', not_eligible: 'Non admissible' }

/** The six PQF factors, in the order of the framework. */
export const PQF_FACTORS = ['Transparence de la revue', 'Qualité des métadonnées', 'Gouvernance éditoriale', 'Visibilité technique', 'Visibilité des citations', 'Intégrité de la recherche']

export const ZONE_SHARE: Record<PosiZone, string> = { 1: 'Premiers 5 %', 2: '5–20 % supérieurs', 3: '20–50 % supérieurs', 4: '50 % inférieurs' }

export const QUARTILE_TITLE = 'Quartile de citations POSI, fondé sur le percentile du PNCI au sein de la catégorie PSC de la revue.'

export const STATUS: Record<ItemStatus, string> = {
  indexed: 'Indexée dans POSI',
  not_journal: 'N’est pas une publication de revue (livre, jeu de données, preprint, etc.)',
  no_issn: 'Article de revue dont la notice n’indique pas l’ISSN de la revue',
  not_found: 'DOI introuvable dans Crossref, DataCite, Zenodo et OpenAlex',
  invalid: 'DOI non valide',
  error: 'Les registres n’ont pas répondu. Veuillez réessayer.',
}
