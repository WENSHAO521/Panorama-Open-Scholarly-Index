import { STATUS } from './terms'
import type { text as en } from '../en/CertificateTool'

export const text: typeof en = {
  noDoi: 'Introduzca al menos un DOI.', tooMany: 'Un certificado admite como máximo {max} DOI. Se han introducido {n}.',
  requester: 'Nombre del solicitante', requesterHelp: 'Se imprime en el certificado. No se incluye en el enlace de verificación.',
  affiliation: 'Afiliación', optional: 'opcional', purpose: 'Finalidad',
  dois: 'DOI', doisHint: 'uno por línea, hasta {max}', doisHelp: 'Se admiten direcciones URL de DOI. Los duplicados se eliminan.',
  checking: 'Comprobando', submit: 'Comprobar y expedir',
  submitNote: 'Cada DOI se coteja con Crossref, DataCite, Zenodo, OpenAlex y el índice de POSI. Google Scholar no ofrece API; cada resultado enlaza a una búsqueda en Google Scholar para su comprobación manual.',
  results: 'Resultados de la comprobación', indexedOf: '{n} de {total} indexadas',
  cols: { doi: 'DOI', publication: 'Publicación', result: 'Resultado' }, noMetadata: 'Sin metadatos',
  status: STATUS,
  journalStatus: 'Estado de la revista: {tier} · a través de {via}', core: 'Colección Principal', indexed: 'Indexada',
  none: 'Ninguno de estos DOI corresponde a una publicación de revista indexada, por lo que no puede expedirse un certificado. POSI indexa las publicaciones de revistas registradas en Crossref o DataCite, o recogidas en OpenAlex.',
  certificate: 'Certificado', certificateNote: 'Los certificados se expiden en inglés para que su contenido sea idéntico en cualquier lugar. La página de verificación que abre el código QR puede cambiarse al español.',
  verify: 'Verificar', preparing: 'Preparando el PDF…', download: 'Descargar PDF',
  pdfError: 'No se pudo crear el PDF en este navegador. Inténtelo de nuevo o utilice otro navegador.',
}
