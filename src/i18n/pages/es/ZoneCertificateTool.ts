import type { text as en } from '../en/ZoneCertificateTool'

export const text: typeof en = {
  issn: 'ISSN de la revista', issnHelpA: 'Cualquiera de los ISSN de la revista. También puede abrir el perfil de la revista y seleccionar ', issnHelpB: 'Certificado de Zone', issnHelpC: '.',
  issue: 'Expedir certificado', loading: 'Cargando', error: 'No se pudo cargar la revista. Compruebe la conexión y vuelva a cargar la página.',
  noMatch: 'Ninguna revista indexada coincide con «{key}».',
  noZone: ' no tiene una POSI Zone oficial en la edición vigente de la Clasificación por citas, por lo que no puede expedirse un certificado de Zone. Las Zones proceden del percentil de PNCI de la revista dentro de su categoría PSC; una Zone oficial requiere una posición oficial en una categoría con al menos 50 revistas clasificadas. ',
  status: 'Consultar el estado de clasificación de la revista', statusEnd: '.',
  note: 'Los certificados se expiden en inglés para que su contenido sea idéntico en cualquier lugar.', verify: 'Verificar', preparing: 'Preparando el PDF…', download: 'Descargar PDF',
  pdfError: 'No se pudo crear el PDF en este navegador. Inténtelo de nuevo o utilice otro navegador.',
}
