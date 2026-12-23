import type { text as en } from '../en/CategoryJournals'

export const text: typeof en = {
  byLetter: 'Por letra inicial', filter: 'Filtrar revistas', placeholder: 'Filtrar por título, editorial o ISSN',
  oa: 'Acceso abierto', doaj: 'En DOAJ', coreOnly: 'Solo Colección Principal', sort: 'Ordenar', mostWorks: 'Más obras', titleAz: 'Título, de la A a la Z',
  count: ' revistas', startingWith: ' que empiezan por {letter}', digit: 'una cifra o un símbolo', ofTotal: ' (de {total} en esta categoría)',
  loadFailed: 'No se pudo cargar la lista de revistas.', loading: 'Cargando revistas',
  cols: { journal: 'Revista', issn: 'ISSN', country: 'País', works: 'Obras', access: 'Acceso', status: 'Estado' },
  core: 'Principal', indexed: 'Indexada', none: 'Ninguna revista coincide con estos filtros.',
  pagination: 'Paginación', previous: 'Anterior', next: 'Siguiente', page: 'página {page} de {pages}',
}
