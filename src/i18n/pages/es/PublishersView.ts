import type { text as en } from '../en/PublishersView'

export const text: typeof en = {
  title: 'Editoriales',
  description: 'Todas las editoriales con revistas indexadas en POSI, recopiladas a partir de Crossref y OpenAlex, con el número de revistas, la proporción de acceso abierto y el número de obras.',
  lead: '{n} editoriales con {journals} revistas indexadas,',
  global: ' reunidas a partir del nombre de la editorial registrado para cada revista en Crossref y OpenAlex.',
  curated: ' reunidas a partir del nombre de la editorial en cada registro revisado (el directorio mundial de revistas no estaba disponible para esta compilación).',
  names: ' Los nombres se muestran tal como están registrados y no se fusionan sus variantes. Descargar como ',
  tail: '; al abrir una editorial se accede a su página, con sus materias, países y todas sus revistas en POSI.',
}
