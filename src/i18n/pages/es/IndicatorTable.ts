import type { text as en } from '../en/IndicatorTable'

export const text: typeof en = {
  title: 'Detalle de los indicadores',
  lead: 'Valores anuales publicados con los métodos vigentes. Un valor que no pudo calcularse se indica como no calculado y no significa cero.',
  th: ['Indicador', 'Valor', 'Año de la métrica', 'Muestra', 'Datos de citas obtenidos', 'Versión y fecha de los datos'],
  names: { pnci: 'Impacto normalizado por campo, base de la clasificación', pcs: 'Puntuación de citas de cuatro años, complementaria', pci: 'Impacto de citas, solo Colección Principal' },
  notComputed: 'No calculado', notStated: 'No indicado',
  published: y => `documentos de ${y}`, items: n => `${n} documentos`,
  reliability: {
    adequate: 'Muestra adecuada', limited: 'Muestra limitada', illustrative: 'Ilustrativo, n < 5', incomplete_coverage: 'Datos de citas incompletos',
  },
  note: '«Datos de citas obtenidos» es la proporción de estos documentos para los que respondió el registro, no una proporción de todas las citas del mundo. Los valores con fechas de datos distintas no son directamente comparables.',
}
