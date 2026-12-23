import { PQF_STATUS } from './terms'
import type { text as en } from '../en/CoreCollectionView'

export const text: typeof en = {
  title: 'Collection principale',
  description: 'Revues certifiées pour la Collection principale de POSI à l’issue d’une évaluation éditoriale conforme au POSI Quality Framework.',
  journals: 'Revues',
  apply: 'Demander la certification',
  leadA: 'Revues ayant demandé la certification et satisfait à l’évaluation éditoriale conforme au POSI Quality Framework. Toutes les autres revues enregistrées auprès de Crossref ou d’OpenAlex sont indexées dans le ',
  directory: 'répertoire des revues',
  leadB: '. Les critères d’admission sont définis dans la ',
  policy: 'politique éditoriale',
  leadC: '.',
  stats: { certified: 'Revues certifiées', ranked: 'Avec Classement par citations', rated: 'Avec note AJR', publishers: 'Éditeurs' },
  cols: { journal: 'Revue', publisher: 'Éditeur', issn: 'ISSN', subject: 'Matière', pqf: 'PQF', ajr: 'AJR', pnci: 'PNCI', quartile: 'Quartile de citations', zone: 'POSI Zone' },
  sep: ', ',
  unclassified: 'Non classée',
  rating: '{model} · Note {r}', observation: 'Observation', ajrMUnrated: 'AJR-M non notée', notRated: 'Non notée',
  pqf: PQF_STATUS,
  notAssessed: 'Non évaluée',
  noteA: 'Le PQF indique le statut d’admissibilité à la Collection principale. Il s’agit d’une évaluation de l’admissibilité et de la qualité, non d’un indicateur de classement par citations, et il ne détermine ni le quartile de citations ni la POSI Zone. L’AJR est la note du cycle de vie (de A+ à D). Le quartile de citations (C-Q1 à C-Q4) et la POSI Zone proviennent du percentile de PNCI de la revue au sein de sa catégorie PSC',
  notePending: ' ; ils seront ajoutés ici lors de la publication de la première édition du classement',
  noteB: '. Consultez la ',
  methodology: 'méthodologie',
  noteC: '.',
}
