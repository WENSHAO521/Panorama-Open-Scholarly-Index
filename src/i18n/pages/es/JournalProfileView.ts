import type { text as en } from '../en/JournalProfileView'

export const text: typeof en = {
  noneTitle: 'Ninguna revista seleccionada', noneBody: 'Abra una revista desde el directorio o búsquela por título o ISSN.',
  errorTitle: 'No se pudo cargar la revista', errorBody: 'Compruebe la conexión y vuelva a cargar la página.',
  missingTitle: 'Revista no encontrada', missingBody: 'Ninguna revista indexada coincide con «{key}». POSI indexa revistas con un ISSN registrado en Crossref o descrito por OpenAlex.',
  multidisciplinary: 'Multidisciplinar', since: 'Desde {y}', journals: 'Revistas',
  openAccess: 'Acceso abierto', publisherMissing: 'Editorial no registrada', alsoKnown: 'También conocida como ',
  browse: 'Explorar publicaciones', website: 'Sitio web de la revista', record: 'Registro de POSI', certificate: 'Certificado de indexación',
  stats: { publications: 'Publicaciones', citations: 'Citas', apc: 'APC', apcUsd: 'APC (USD)', none: 'Ninguno', years: 'Años de actividad' },
  subject: 'Materia', notClassified: 'Sin clasificar',
  confidence: {
    high: 'Asignada con confianza alta', verified: 'Confirmada por un editor de materia', medium: 'Provisional: menos de 50 obras', low: 'Provisional: ninguna materia predomina',
    multidisciplinary: 'Revista multidisciplinar', unclassified: 'Sin clasificar',
  },
  classA: '. La clasificación sigue la', psc: 'Clasificación temática de POSI', classB: 'a partir de los temas de OpenAlex de la revista.',
  topics: 'Principales temas de OpenAlex, por número de obras',
  coverage: 'Cobertura',
  coverageCore: 'Pertenece a la Colección Principal de POSI: la revista solicitó la certificación y superó la evaluación PQF.',
  coverageIndexed: 'Indexada en POSI a partir de los metadatos de los registros. Las revistas pueden solicitar la certificación para la Colección Principal.',
  sources: 'Fuentes: ', apply: 'Solicitar la certificación',
  identifiers: 'Identificadores', crossrefDois: 'DOI en Crossref', country: 'País', society: 'Sociedad académica',
  evaluation: 'Evaluación', history: 'Historial de clasificación', zoneCertificate: 'Certificado de Zone', how: 'Cómo se evalúan las revistas',
  loading: 'Cargando la revista', search: 'Buscar revistas', compare: 'Comparar', appeal: 'Correcciones y recursos',
}
