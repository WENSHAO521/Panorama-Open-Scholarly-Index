import { PQF_FACTORS } from './terms'
import type { text as en } from '../en/RecordView'

export const text: typeof en = {
  illustrative: 'Orientativo, n < 5', limited: 'Muestra limitada', adequate: 'Muestra adecuada',
  notRecorded: 'Sin registrar: ', listSep: ', ', notComputed: 'No calculado', how: 'Cómo se calcula',
  journals: 'Revistas', website: 'Sitio web de la revista', publications: 'Publicaciones', json: 'JSON del registro',
  discoveredA: 'Esta revista está indexada, pero no certificada. POSI elaboró este registro a partir de registros abiertos y no lo ha revisado, por lo que cada campo debe tratarse como ',
  needsCheck: 'pendiente de comprobar', discoveredB: '. La revista puede ', apply: 'solicitar la certificación', end: '.',
  evaluation: 'Estado de la evaluación', figures: 'Citas y producción',
  pci: 'Impacto de citas (PCI)', citable: n => `${n} documentos citables`, pcs: 'Puntuación de citas (PCS)', supplementary: 'Complementario',
  items: n => `${n} documentos`, articles: 'Artículos', subject: 'Materia', notClassified: 'Sin clasificar', confidence: c => ` · confianza: ${({ high: 'alta', medium: 'media', low: 'baja', verified: 'confirmada' } as Record<string, string>)[c] ?? c}`,
  openalexStats: (citedness, h, date) => <>Estadísticas de la fuente en OpenAlex (valores del registro, no indicadores de POSI): media de citas a 2 años{' '}{citedness}, índice h{' '}{h}, obtenidas el {date}.</>,
  more: 'Más sobre esta revista', certificate: 'Certificado de indexación', history: 'Historial de clasificación', details: 'Detalles del registro',
  identity: 'Identidad', declared: 'Declarado por la editorial',
  declaredIntro: 'Información que la revista ofrece sobre sí misma. POSI la registra como declarada y no la presenta como medida.',
  noApc: 'Sin APC', apcStated: (link, date) => <>Según consta en el {link}, comprobado el {date}</>, apcLink: 'sitio web de la revista',
  observed: 'Valores de los registros y calculados', unknown: 'Desconocido', yes: 'Sí', no: 'No',
  pqf: 'Subfactores PQF', pqfFactors: PQF_FACTORS,
  cite: 'Citar este registro', verification: 'Verificación: ', freshness: 'Actualidad: ', updated: d => `Actualizado: ${d}. `, unknownDate: 'fecha desconocida',
  howStates: 'Cómo se asignan los estados',
}
