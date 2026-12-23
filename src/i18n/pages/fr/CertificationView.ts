import { PQF_FACTORS } from './terms'
import type { text as en } from '../en/CertificationView'

export const text: typeof en = {
  title: 'Demander la certification', crumb: 'Certification',
  description: 'POSI indexe toutes les revues disposant de DOI enregistrés auprès de Crossref ou d’une notice dans OpenAlex. L’admission à la Collection principale requiert une demande de certification.',
  lead: 'POSI indexe toutes les revues disposant de DOI enregistrés auprès de Crossref ou d’une notice dans OpenAlex. La certification est l’étape suivante : une évaluation fondée sur des preuves, à l’issue de laquelle une revue est admise dans la Collection principale, qui compte actuellement {n} revues. La demande est gratuite.',
  indexed: 'Indexée', indexedNote: 'Automatique ; aucune demande n’est requise',
  indexedItems: [
    'Notice de la revue et publications interrogeables',
    'Inclusion dans le Classement par citations lorsque ses données de citations satisfont aux exigences minimales (règle appliquée de la même manière à toutes les revues)',
    'Certificats d’indexation à la disposition de ses auteurs',
  ],
  core: 'Collection principale', coreNote: 'Certifiée à l’issue de l’évaluation PQF',
  coreItems: [
    'Tout ce que prévoit le niveau « Indexée »',
    'Notice POSI révisée, avec publication des preuves et du rapport PQF',
    'Mention de la Collection principale dans les classements, les publications et les certificats',
    'Certificat de certification pour la revue',
  ],
  eligibility: 'Conditions d’admissibilité',
  eligible: [
    'Indexée : DOI enregistrés auprès de Crossref ou notice de source dans OpenAlex',
    'Publication active, avec un site web public de la revue',
    'Processus d’évaluation par les pairs documenté publiquement',
    'Comité éditorial publié, avec des affiliations vérifiables',
    'Tarifs publiés, ou absence de frais expressément déclarée. Tout modèle économique est accepté dès lors qu’il est rendu public',
    'Politiques d’éthique éditoriale, de correction et de rétractation accessibles au public',
  ],
  notEligibleTitle: 'Non admissibles',
  notEligible: [
    'Revues suspendues ou inactives',
    'Comité éditorial non publié ou non vérifiable',
    'Fausses déclarations d’indexation dans le DOAJ, Scopus, Web of Science ou PubMed',
  ],
  evaluated: 'Éléments évalués', fullMethod: 'Méthode complète', factor: 'Facteur PQF', points: 'Points', total: 'Total',
  pqf: PQF_FACTORS,
  reassess: 'La certification est réévaluée chaque année. Une revue peut demander un réexamen anticipé si elle justifie d’améliorations.',
  process: 'Procédure',
  steps: [
    { verb: 'Demande', time: 'Le jour même', body: 'La demande ci-dessous est déposée avec des liens vers les pages publiques de politiques de la revue.' },
    { verb: 'Accusé de réception', time: '2 à 3 jours ouvrables', body: 'POSI confirme la réception et vérifie que la revue est indexée et admissible.' },
    { verb: 'Évaluation', time: '10 à 15 jours ouvrables', body: 'Chaque critère PQF est évalué à partir de preuves publiques. POSI peut demander des précisions.' },
    { verb: 'Décision', time: '3 à 5 jours ouvrables', body: 'La revue reçoit la décision accompagnée d’un rapport de preuves par critère, quelle que soit l’issue.' },
  ],
  application: 'Demande',
}
