import type { text as en } from '../en/JournalCompareView'

export const text: typeof en = {
  title: 'Comparar revistas',
  intro: 'Añada hasta cuatro revistas por ISSN. Un guion indica que POSI no registra ese valor para la revista; no es un cero. Compruebe el año de los indicadores y el estado de clasificación antes de comparar puntuaciones: las ediciones y los estados difieren.',
  add: 'Añadir por ISSN', addBtn: 'Añadir', remove: 'Quitar', loading: 'Cargando…',
  notFound: 'No se encuentra en el índice', empty: 'Aún no se ha seleccionado ninguna revista. Abra una revista y elija «Comparar», o añada un ISSN arriba.',
  rows: {
    publisher: 'Editorial', country: 'País', subject: 'Categoría temática', oa: 'Acceso abierto', doaj: 'DOAJ',
    years: 'Años de actividad', works: 'Publicaciones', citations: 'Citas', hIndex: 'Índice h', apc: 'APC',
    pqf: 'PQF', ajr: 'Calificación AJR', pci: 'PCI', pnci: 'PNCI', pcs: 'PCS', quartile: 'Cuartil de citas',
    zone: 'POSI Zone', rank: 'Posición por citas en la categoría', percentile: 'Percentil de citas',
    coverage: 'Cobertura de citas', metricYear: 'Año de los indicadores', snapshot: 'Instantánea de la clasificación', rankingStatus: 'Estado de clasificación',
  },
  values: {
    OA: 'Acceso abierto', 'Not OA': 'No es de acceso abierto', Listed: 'Incluida', 'Not listed': 'No incluida', None: 'Ninguno',
    official: 'oficial', provisional: 'provisional', insufficient_items: 'datos insuficientes', insufficient_category: 'categoría demasiado pequeña',
    incomplete_coverage: 'cobertura de citas incompleta', observation: 'periodo de observación', not_available: 'aún sin clasificar', not_assigned: 'sin asignar',
  },
}
