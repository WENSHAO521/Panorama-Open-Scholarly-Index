import { QUARTILE_TITLE, ZONE_SHARE } from './terms'
import type { text as en } from '../en/PosiGrades'

export const text: typeof en = {
  core: 'Colección Principal', coreTitle: 'Colección Principal: certificada tras la evaluación editorial PQF',
  indexed: 'Indexada', indexedTitle: 'Indexada a partir de los metadatos de los registros; no certificada',
  ajrTitle: 'Calificación AJR: calificación absoluta del ciclo de vida, de A+ a D',
  provisional: 'provisional', provisionalTitle: 'Provisional. ',
  cqUnranked: 'C-Q sin clasificar', cqUnrankedTitle: 'Cuartil de citas: aún sin clasificar',
  zone: 'Zone', zoneTitle: 'POSI Zone {zone}: {share} de su categoría PSC por percentil de PNCI', zoneProvisional: ' (provisional)',
  zoneUnassigned: 'Zone sin asignar', zoneUnassignedTitle: 'POSI Zone: aún sin asignar',
  label: 'Evaluaciones de POSI: {list}. Cómo leer las evaluaciones de POSI', own: 'Evaluaciones propias de POSI', sep: ', ',
  quartileTitle: QUARTILE_TITLE, share: ZONE_SHARE,
}
