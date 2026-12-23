import type { text as en } from '../en/RankingTable'

export const text: typeof en = {
  collection: 'Colección', all: 'Todas ({n})', core: 'Colección Principal ({n})', indexed: 'Indexadas ({n})',
  find: 'Buscar una revista', findPlaceholder: 'Buscar una revista, editorial o ISSN',
  category: 'Categoría PSC', allCategories: 'Todas las categorías PSC',
  quartile: 'Cuartil de citas', allQuartiles: 'Todos los cuartiles de citas',
  zone: 'POSI Zone', allZones: 'Todas las POSI Zones',
  ajr: 'Calificación AJR', allAjr: 'Todas las calificaciones AJR', rating: 'Calificación {r}',
  lifecycle: 'Ciclo de vida', allLifecycle: 'Todas las etapas',
  lifecycles: { observation: 'Observación', early_stage: 'AJR-E (12–59 meses)', mature: 'AJR-M (60 meses o más)' },
  status: 'Estado de clasificación', allStatus: 'Oficial y provisional',
  cols: { rank: 'Posición', rankTitle: 'Posición dentro de la categoría PSC', journal: 'Revista', pnciTitle: 'POSI Normalized Citation Indicator (PNCI-1.0), el indicador de clasificación', percentile: 'Percentil', quartile: 'Cuartil de citas', zone: 'POSI Zone', ajr: 'AJR', status: 'Estado' },
  coreCollection: 'Colección Principal', sep: ', ',
  none: 'Ninguna revista clasificada coincide con estos filtros.',
  pagination: 'Paginación', previous: 'Anterior', next: 'Siguiente', page: 'página {page} de {pages}',
}
