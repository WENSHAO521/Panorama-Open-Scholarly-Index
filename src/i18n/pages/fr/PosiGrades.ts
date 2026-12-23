import { QUARTILE_TITLE, ZONE_SHARE } from './terms'
import type { text as en } from '../en/PosiGrades'

export const text: typeof en = {
  core: 'Collection principale', coreTitle: 'Collection principale : certifiée à l’issue de l’évaluation éditoriale PQF',
  indexed: 'Indexée', indexedTitle: 'Indexée à partir des métadonnées des registres ; non certifiée',
  ajrTitle: 'Note AJR : note absolue du cycle de vie, de A+ à D',
  provisional: 'provisoire', provisionalTitle: 'Provisoire. ',
  cqUnranked: 'C-Q non classée', cqUnrankedTitle: 'Quartile de citations : pas encore classée',
  zone: 'Zone', zoneTitle: 'POSI Zone {zone} : {share} de sa catégorie PSC selon le percentile de PNCI', zoneProvisional: ' (provisoire)',
  zoneUnassigned: 'Zone non attribuée', zoneUnassignedTitle: 'POSI Zone : pas encore attribuée',
  label: 'Évaluations POSI : {list}. Comment lire les évaluations de POSI', own: 'Évaluations propres à POSI', sep: ', ',
  quartileTitle: QUARTILE_TITLE, share: ZONE_SHARE,
}
