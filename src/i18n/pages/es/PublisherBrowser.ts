import type { text as en } from '../en/PublisherBrowser'

export const text: typeof en = {
  filter: 'Filtrar editoriales', placeholder: 'Filtrar por nombre de la editorial', sort: 'Ordenar',
  sorts: { journals: 'Más revistas', works: 'Más obras', oa: 'Mayor proporción de acceso abierto', name: 'Nombre, de la A a la Z' },
  count: 'editoriales', loading: ', cargando la lista completa',
  cols: { publisher: 'Editorial', journals: 'Revistas', core: 'Principal', oa: 'Acceso abierto', doaj: 'En DOAJ', works: 'Obras' },
  none: 'Ninguna editorial coincide con ese nombre.',
  pagination: 'Paginación', previous: 'Anterior', next: 'Siguiente', page: 'página {page} de {pages}',
}
