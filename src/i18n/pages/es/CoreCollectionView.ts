import { PQF_STATUS } from './terms'
import type { text as en } from '../en/CoreCollectionView'

export const text: typeof en = {
  title: 'Colección Principal',
  description: 'Revistas certificadas para la Colección Principal de POSI tras una evaluación editorial conforme al POSI Quality Framework.',
  journals: 'Revistas',
  apply: 'Solicitar la certificación',
  leadA: 'Revistas que solicitaron la certificación y superaron la evaluación editorial conforme al POSI Quality Framework. Todas las demás revistas registradas en Crossref u OpenAlex están indexadas en el ',
  directory: 'directorio de revistas',
  leadB: '. Los criterios de admisión se establecen en la ',
  policy: 'política editorial',
  leadC: '.',
  stats: { certified: 'Revistas certificadas', ranked: 'Con Clasificación por citas', rated: 'Con calificación AJR', publishers: 'Editoriales' },
  cols: { journal: 'Revista', publisher: 'Editorial', issn: 'ISSN', subject: 'Materia', pqf: 'PQF', ajr: 'AJR', pnci: 'PNCI', quartile: 'Cuartil de citas', zone: 'POSI Zone' },
  sep: ', ',
  unclassified: 'Sin clasificar',
  rating: '{model} · Calificación {r}', observation: 'Observación', ajrMUnrated: 'AJR-M sin calificar', notRated: 'Sin calificar',
  pqf: PQF_STATUS,
  notAssessed: 'Sin evaluar',
  noteA: 'El PQF muestra el estado de admisibilidad en la Colección Principal. Es una evaluación de admisibilidad y calidad, no un indicador de clasificación por citas, y no determina el cuartil de citas ni la POSI Zone. El AJR es la calificación del ciclo de vida (de A+ a D). El cuartil de citas (C-Q1 a C-Q4) y la POSI Zone proceden del percentil de PNCI de la revista dentro de su categoría PSC',
  notePending: '; se añadirán aquí cuando se publique la primera edición de la clasificación',
  noteB: '. Consulte la ',
  methodology: 'metodología',
  noteC: '.',
}
