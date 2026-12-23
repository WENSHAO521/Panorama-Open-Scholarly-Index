import type { text as en } from '../en/SubjectJournalsView'

export const text: typeof en = {
  metaTitle: 'Revistas de {name}',
  metaDescription: 'Todas las revistas de {name} indexadas en POSI.',
  journals: 'Revistas',
  multi: 'Multidisciplinar',
  unclassified: 'Sin clasificar',
  rankings: 'Clasificación de esta categoría',
  count: '{n} revistas indexadas',
  core: ', {n} en la Colección Principal',
  end: '.',
  unclassifiedNote: ' Estas revistas aún no tienen perfil temático, por lo general porque están registradas en Crossref pero OpenAlex no las describe.',
  multiNote: ' Revistas generales cuya producción abarca varios campos, como Science, Nature y The Lancet. No se clasifican dentro de una única categoría temática.',
  domain: ' {domain}.',
}
