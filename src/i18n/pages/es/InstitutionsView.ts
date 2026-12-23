import type { text as en } from '../en/InstitutionsView'

export const text: typeof en = {
  title: 'Instituciones',
  intro: 'Búsqueda en el Research Organization Registry (ROR) de universidades, institutos de investigación, financiadores y otras organizaciones de investigación, cada una con un ROR ID permanente. Los registros se muestran tal como constan en ROR; POSI no clasifica instituciones ni fusiona registros. También puede pegarse un ROR ID.',
  placeholder: 'Nombre de la institución o ROR ID', search: 'Buscar',
  loading: 'Buscando en ROR…', error: 'ROR no respondió. El resultado se desconoce; no significa que no haya coincidencias. La búsqueda puede repetirse.',
  none: 'Ningún registro de ROR coincide con ese nombre.', notFound: 'Ningún registro de ROR tiene ese identificador.',
  results: '{n} registros en ROR', page: 'página {page}', previous: 'Anterior', next: 'Siguiente',
  empty: 'Introduzca el nombre de una institución para buscar en ROR.',
  types: 'Tipo', place: 'Ubicación', established: 'Fundación', status: 'Estado',
  alsoKnown: 'También registrada como', website: 'Sitio web', domains: 'Dominios',
  externalIds: 'Otros identificadores', relationships: 'Relaciones',
  source: 'Fuente: ROR (api.ror.org), CC0. El navegador envía la consulta únicamente a ROR.',
}
