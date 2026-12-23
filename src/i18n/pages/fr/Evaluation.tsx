import { formatDate, formatMonth, subjectName } from '@/i18n/format'
import type * as en from '../en/Evaluation'
import { PQF_STATUS, QUARTILE_TITLE, ZONE_SHARE } from './terms'

export const badge: typeof en.badge = {
  notYetRanked: 'Pas encore classée', provisional: 'Provisoire ', provisionalTip: 'Provisoire. ', quartileTitle: QUARTILE_TITLE,
  noZone: 'Sans Zone', zoneTitle: (z, share) => `POSI Zone ${z} : ${share} de la catégorie PSC de la revue selon le percentile de PNCI`,
  zoneProvisional: ' (provisoire : catégorie de 30–49 revues)',
  share: ZONE_SHARE,
  status: {
    official: 'Officiel', provisional: 'Provisoire', insufficient_items: 'Données insuffisantes', insufficient_category: 'Catégorie trop petite',
    incomplete_coverage: 'Couverture des citations incomplète', observation: 'Période d’observation', not_available: 'Pas encore classée',
  },
}

const REASON: Record<string, string> = {
  no_eligible_items: 'aucun document citable admissible dans la fenêtre de citation',
  citation_coverage_below_90: 'données de citations obtenues pour moins de 90 % des documents admissibles',
  fewer_than_10_items: 'moins de 10 documents citables admissibles',
  no_pnci: 'PNCI pas encore calculé',
  no_rankable_category: 'aucune catégorie PSC à confiance élevée (multidisciplinaire ou provisoire)',
  fewer_than_20_items: 'moins de 20 documents citables admissibles',
  fewer_than_2_publication_years: 'documents admissibles d’une seule année de publication',
  category_below_20: 'moins de 20 revues classables dans la catégorie PSC',
}

export const panel: typeof en.panel = {
  notAvailable: 'Non disponible',
  ajrTitle: 'Note AJR : note absolue du cycle de vie, et non un quartile', rating: r => `Note ${r}`,
  coreCollection: 'Collection principale', status: 'Statut', certified: 'Admissible, certifiée', notCertified: 'Indexée, non certifiée',
  pqfScore: 'Score PQF', notAssessed: 'Non évaluée', eligibility: 'Admissibilité', pqfStatus: s => (s ? PQF_STATUS[s] : 'Non évaluée'),
  pqfDisclaimer: 'Le PQF est une évaluation de l’admissibilité et de la qualité. Il ne s’agit pas d’un indicateur de classement par citations, et il ne détermine ni le quartile de citations ni la POSI Zone.',
  pcsDisclaimer: 'Le PCS est un indicateur de citations complémentaire et ne détermine ni le rang par citations, ni le percentile de citations, ni le quartile de citations, ni la POSI Zone officiels de POSI.',
  quartileTooltip: QUARTILE_TITLE,
  devRating: 'Note du développement de la revue', lifecycle: 'Cycle de vie', model: { Observation: 'Observation', 'AJR-E': 'Notation des revues en début de parcours', 'AJR-M': 'Notation des revues établies' },
  months: n => `${n} mois depuis la première publication`,
  provisionalScore: 'Score provisoire : couverture des preuves inférieure au seuil officiel',
  observationModel: 'Observation', observation: 'Période d’observation', ajrmNotYet: 'AJR-M : pas encore notée', ajrmNot: 'AJR-M : non notée', notRated: 'Non notée', notYetRated: 'Pas encore notée',
  rated: 'Notée', reRated: 'Les revues de la Collection principale sont renotées chaque mois',
  citationPerformance: 'Performance en citations', method: 'Méthode', notComputed: 'Non calculé',
  pcsNote: 'Complémentaire ; ne détermine ni le rang, ni le quartile, ni la Zone', eligibleItems: 'Documents admissibles',
  coverage: c => `Couverture des citations ${c}`, pscRank: 'Rang par citations dans la PSC', percentile: 'Percentile', citationQuartile: 'Quartile de citations',
  noZoneProvisional: 'Pas de Zone pour un classement provisoire', noZoneSmall: 'Pas de Zone : la catégorie compte moins de 30 revues classées',
  rankingStatus: 'Statut de classement', snapshot: 'Instantané', notYetGenerated: 'Pas encore généré', statusLabel: badge.status,
  reason: (r, items) => {
    if (!r) return null
    if ((r === 'fewer_than_20_items' || r === 'fewer_than_10_items') && typeof items === 'number' && Number.isFinite(items)) return `${Math.round(items)} documents admissibles`
    return REASON[r] ?? r.replace(/_/g, ' ')
  },
  day: d => (d && /^\d{4}-\d{2}-\d{2}$/.test(d) ? formatDate('fr', d) : null),
  month: d => (d && /^\d{4}-\d{2}-\d{2}$/.test(d) ? formatMonth('fr', d) : 'Pas encore généré'),
  rankIn: (rank, cat) => <>{rank} en {cat}</>,
  passed: 'A satisfait à l’évaluation éditoriale conforme au POSI Quality Framework.', listed: 'Figure dans le répertoire des revues. La certification s’obtient sur demande.',
  apply: 'Demander la certification', whatPqf: 'Ce que mesure le PQF',
  autoPqf: (score, version) => <>Pré-évaluation automatique : {score} ({version}) ; il ne s’agit pas d’une décision d’admission.</>,
  pqfFramework: 'Cadre d’admissibilité ; il ne s’agit pas d’un indicateur de citations.', ajrLifecycle: 'Cycle de vie AJR', aboutAjr: 'À propos de l’AJR', ratedOn: d => ` · notée le ${d}`,
  provisionalScoreEnd: '.', citationRanking: 'Classement par citations', rankingMethod: 'Méthode de classement',
  inCategory: (cat, p) => <>En {cat} · percentile {p}</>,
  pnci: v => <>PNCI {v}</>, notAvailableLower: 'non disponible',
  itemsCount: n => `${n} documents admissibles`, itemsNA: 'documents admissibles non disponibles', coverageShort: c => ` · couverture ${c}`,
  snapshotLine: s => `Instantané : ${s}`, notYetGeneratedLower: 'pas encore généré', stop: '.',
  categoryName: (id, name) => subjectName('fr', id, name),
}

export const pending: typeof en.pending = {
  title: 'La première édition du classement est en préparation',
  body: 'La première édition du Classement par citations selon POSI-EVAL-1.0 (PNCI-1.0) sera calculée à partir de données de citations par document lors du prochain cycle de données. D’ici là, aucune revue n’a de rang, de quartile ni de Zone.',
  note: 'Les anciens quartiles fondés sur le PCS (PCS-Q) ont été retirés le 28 septembre 2026 : le PCS est un indicateur complémentaire et ne détermine plus aucun rang, quartile ni Zone.',
}
