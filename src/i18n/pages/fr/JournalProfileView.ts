import type { text as en } from '../en/JournalProfileView'

export const text: typeof en = {
  noneTitle: 'Aucune revue sélectionnée', noneBody: 'Ouvrez une revue depuis le répertoire ou recherchez-la par titre ou ISSN.',
  errorTitle: 'La revue n’a pas pu être chargée', errorBody: 'Vérifiez la connexion, puis rechargez la page.',
  missingTitle: 'Revue introuvable', missingBody: 'Aucune revue indexée ne correspond à « {key} ». POSI indexe les revues dont l’ISSN est enregistré auprès de Crossref ou décrit par OpenAlex.',
  multidisciplinary: 'Multidisciplinaire', since: 'Depuis {y}', journals: 'Revues',
  openAccess: 'Libre accès', publisherMissing: 'Éditeur non renseigné', alsoKnown: 'Également connue sous le nom de ',
  browse: 'Parcourir les publications', website: 'Site web de la revue', record: 'Notice POSI', certificate: 'Certificat d’indexation',
  stats: { publications: 'Publications', citations: 'Citations', apc: 'APC', apcUsd: 'APC (USD)', none: 'Aucun', years: 'Années d’activité' },
  subject: 'Matière', notClassified: 'Non classée',
  confidence: {
    high: 'Attribuée avec une confiance élevée', verified: 'Confirmée par un éditeur spécialisé', medium: 'Provisoire : moins de 50 travaux', low: 'Provisoire : aucune matière dominante',
    multidisciplinary: 'Revue multidisciplinaire', unclassified: 'Non classée',
  },
  classA: '. La classification suit la', psc: 'Classification thématique POSI', classB: 'à partir des thèmes OpenAlex de la revue.',
  topics: 'Principaux thèmes OpenAlex, par nombre de travaux',
  coverage: 'Couverture',
  coverageCore: 'Appartient à la Collection principale de POSI : la revue a demandé la certification et satisfait à l’évaluation PQF.',
  coverageIndexed: 'Indexée dans POSI à partir des métadonnées des registres. Les revues peuvent demander la certification pour la Collection principale.',
  sources: 'Sources : ', apply: 'Demander la certification',
  identifiers: 'Identifiants', crossrefDois: 'DOI dans Crossref', country: 'Pays', society: 'Société savante',
  evaluation: 'Évaluation', history: 'Historique du classement', zoneCertificate: 'Certificat de Zone', how: 'Comment les revues sont évaluées',
  loading: 'Chargement de la revue', search: 'Rechercher des revues', compare: 'Comparer', appeal: 'Corrections et recours',
}
