import type { text as en } from '../en/JournalSearch'

export const text: typeof en = {
  label: 'Buscar en todas las revistas',
  placeholder: 'Título de la revista o ISSN',
  submit: 'Buscar',
  results: 'Resultados de la búsqueda de revistas',
  error: 'No se pudo cargar el índice de revistas. Compruebe la conexión e inténtelo de nuevo.',
  none: 'Ninguna revista indexada coincide con «{q}». Pruebe con otra palabra del título o con un ISSN.',
  top: '{shown} de {total} revistas, empezando por los títulos más parecidos. Añada palabras para acotar la búsqueda.',
  one: '1 revista',
  many: '{n} revistas',
  works: '{n} obras',
  clearFilters: 'Quitar filtros',
  openAccess: 'Acceso abierto',
}
