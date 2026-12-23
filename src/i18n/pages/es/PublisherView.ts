import type { text as en } from '../en/PublisherView'

export const text: typeof en = {
  publishers: 'Editoriales', download: 'Descargar JSON',
  lead1: 'revista indexada registrada con este nombre de editorial en Crossref u OpenAlex', leadN: 'revistas indexadas registradas con este nombre de editorial en Crossref u OpenAlex',
  mainly: ', principalmente en {countries}', end: '.', listSep: ', ',
  stats: { indexed: 'Revistas indexadas', core: 'Colección Principal', certified: 'certificadas por POSI', noneCertified: 'ninguna certificada', oa: 'Acceso abierto', oaNote: '{n} revistas', doaj: 'En DOAJ', works: 'Obras', worksNote: 'obras en OpenAlex o DOI en Crossref', countries: 'Países' },
  alsoAs: 'También registrada como ', and: ' y ', noMerge: '. POSI muestra los nombres de las editoriales tal como están registrados y no los fusiona.',
  subjects: 'Materias', notClassified: '{n} sin clasificar', noSubjects: 'Las revistas de esta editorial aún no tienen perfil temático.',
  countries: 'Países', noCountries: 'No consta ningún país para las revistas de esta editorial.', more: 'y {n} más',
  journals: 'Revistas', filter: 'Filtrar revistas', placeholder: 'Filtrar por título o ISSN', show: 'Mostrar',
  scope: { all: 'Todas las revistas', core: 'Solo Colección Principal', oa: 'Solo acceso abierto', doaj: 'Solo en DOAJ' },
  sort: 'Ordenar', mostWorks: 'Más obras', titleAz: 'Título, de la A a la Z', of: ' de {n} revistas', loadingFull: ', cargando la lista completa',
  cols: { journal: 'Revista', issn: 'ISSN', subject: 'Materia', oa: 'Acceso abierto', works: 'Obras' },
  core: 'Principal', unclassified: 'Sin clasificar', yesDoaj: 'Sí, en DOAJ', yes: 'Sí', no: 'No', none: 'Ninguna revista coincide con ese filtro.',
  pagination: 'Paginación', previous: 'Anterior', next: 'Siguiente', page: 'página {page} de {pages}',
  variantBasis: 'Las variantes se agrupan por el nombre registrado normalizado (sin forma jurídica ni puntuación): se trata de una coincidencia de nombre, no de una identidad verificada.',
  identifiers: 'Identificadores normalizados', identifiersNote: 'POSI no registra ningún identificador verificado para esta editorial. Los candidatos siguientes coinciden por nombre con el registro de editoriales de OpenAlex (basado en ROR y Wikidata) y no se fusionan con los registros de POSI; compruebe el motivo de la coincidencia antes de utilizarlos.',
  idLoading: 'Buscando identificadores candidatos…', idError: 'OpenAlex no respondió, por lo que se desconoce si existen identificadores candidatos.',
  idNone: 'Ninguna editorial con un nombre similar en el registro de OpenAlex.',
  match: { 'exact-name': 'coincidencia exacta del nombre normalizado', 'alternate-name': 'coincide con un nombre alternativo registrado', 'similar-name': 'solo nombre similar' },
  idWorks: '{n} obras', idSources: '{n} fuentes',
}
