import { FIELD_ES, OA_STATUS_ES, PUBLICATION_TYPE_ES } from '@/i18n/openalex-es'
import type { text as en } from '../en/WorkViewer'

export const text: typeof en = {
  loading: 'Cargando la publicación', notFoundTitle: 'Publicación no encontrada', errorTitle: 'No se pudo cargar esta publicación',
  noId: 'La dirección no indica ninguna publicación.',
  notFoundBody: 'No se encontró ninguna obra para «{id}» en OpenAlex, Crossref, DataCite ni Zenodo.',
  errorBody: 'No respondió ninguno de los registros OpenAlex, Crossref, DataCite y Zenodo. Suele resolverse en menos de un minuto; vuelva a cargar la página para intentarlo de nuevo.',
  search: 'Buscar publicaciones', breadcrumb: 'Ruta de navegación', publications: 'Publicaciones',
  openAccess: 'Acceso abierto ({status})', retracted: 'Retractada', untitled: 'Sin título',
  publisherPage: 'Página de la editorial', scholar: 'Buscar en Google Scholar', fullText: 'Texto completo', abstract: 'Resumen', noAbstract: 'No hay resumen disponible para esta publicación.',
  keywords: 'Palabras clave', cite: 'Citar', citeFormat: 'Formato de cita', footnote: 'Nota al pie', inText: 'En el texto', shortNote: 'Nota abreviada',
  copy: 'Copiar', download: 'Descargar', moreStyles: 'MLA, Chicago y GB/T',
  publishedIn: 'Publicada en', noSource: 'Fuente no registrada', volume: 'Volumen', issue: 'Número', pages: 'Páginas', license: 'Licencia',
  moreFromSource: 'Más de esta fuente', inPosi: 'En POSI', indexed: 'Indexada',
  inCore: 'Publicada en una revista de la Colección Principal.', inIndexed: 'Publicada en una revista indexada.', eligible: ' Puede obtener un certificado de indexación.',
  issueCertificate: 'Expedir un certificado', notJournal: 'No es una publicación de revista, por lo que no se certifica.',
  citations: 'Citas', references: 'Referencias', topic: 'Tema: {topic}{field}. Datos: OpenAlex, CC0.',
  types: PUBLICATION_TYPE_ES,
  oaStatus: OA_STATUS_ES, fields: FIELD_ES,
}
