import { PQF_FACTORS } from './terms'
import type { text as en } from '../en/RecordView'

export const text: typeof en = {
  illustrative: 'Indicatif, n < 5', limited: 'Échantillon limité', adequate: 'Échantillon suffisant',
  notRecorded: 'Non renseigné : ', listSep: ', ', notComputed: 'Non calculé', how: 'Mode de calcul',
  journals: 'Revues', website: 'Site web de la revue', publications: 'Publications', json: 'JSON de la notice',
  discoveredA: 'Cette revue est indexée, mais non certifiée. POSI a établi cette notice à partir de registres ouverts et ne l’a pas révisée ; chaque champ doit donc être considéré comme ',
  needsCheck: 'à vérifier', discoveredB: '. La revue peut ', apply: 'demander la certification', end: '.',
  evaluation: 'Statut de l’évaluation', figures: 'Citations et production',
  pci: 'Impact des citations (PCI)', citable: n => `${n} documents citables`, pcs: 'Score de citations (PCS)', supplementary: 'Complémentaire',
  items: n => `${n} documents`, articles: 'Articles', subject: 'Matière', notClassified: 'Non classée', confidence: c => ` · confiance : ${({ high: 'élevée', medium: 'moyenne', low: 'faible', verified: 'confirmée' } as Record<string, string>)[c] ?? c}`,
  openalexStats: (citedness, h, date) => <>Statistiques de la source dans OpenAlex (valeurs du registre, et non indicateurs POSI) : moyenne de citations sur 2 ans{' '}{citedness}, indice h{' '}{h}, relevées le {date}.</>,
  more: 'En savoir plus sur cette revue', certificate: 'Certificat d’indexation', history: 'Historique du classement', details: 'Détails de la notice',
  identity: 'Identité', declared: 'Déclaré par l’éditeur',
  declaredIntro: 'Informations fournies par la revue sur elle-même. POSI les enregistre comme déclarées et ne les présente pas comme mesurées.',
  noApc: 'Sans APC', apcStated: (link, date) => <>Selon le {link}, vérifié le {date}</>, apcLink: 'site web de la revue',
  observed: 'Valeurs des registres et valeurs calculées', unknown: 'Inconnu', yes: 'Oui', no: 'Non',
  pqf: 'Sous-facteurs PQF', pqfFactors: PQF_FACTORS,
  cite: 'Citer cette notice', verification: 'Vérification : ', freshness: 'Actualité : ', updated: d => `Mise à jour : ${d}. `, unknownDate: 'date inconnue',
  howStates: 'Mode d’attribution des statuts',
}
