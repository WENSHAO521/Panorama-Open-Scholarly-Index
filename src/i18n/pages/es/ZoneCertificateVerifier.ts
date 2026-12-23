import { ZONE_SHARE } from './terms'
import type { text as en } from '../en/ZoneCertificateVerifier'

export const text: typeof en = {
  incomplete: 'Esta dirección de verificación está incompleta. Ábrala desde el código QR del certificado o copie la dirección completa impresa debajo.',
  loadError: 'No se pudo cargar el registro de la revista. Compruebe la conexión y vuelva a cargar la página.',
  validTitle: 'Certificado válido',
  validBody: 'El número de certificado coincide con su fecha de expedición y con las Zones de la revista en la edición vigente de la clasificación.',
  mismatchTitle: 'No coincide con la clasificación vigente',
  mismatchBody: 'El número de certificado no coincide con la Zone actual de la revista. O bien la Zone ha cambiado desde la fecha de expedición (cada diciembre se publica una nueva edición de la Clasificación por citas), o bien el certificado se expidió durante la prueba retirada de Zones basadas en el PCS (antes del 28 de septiembre de 2026), o bien ha sido alterado. La Zone actual se muestra a continuación; puede expedirse un nuevo certificado desde el perfil de la revista.',
  noJournal: 'Ninguna revista indexada coincide con el ISSN de esta dirección.',
  number: 'Número de certificado', issued: 'Fecha de expedición', journal: 'Revista', zoneToday: 'Zone actual',
  share: ZONE_SHARE,
  inA: ' en ', rank: 'posición',
  noZone: 'Sin Zone oficial en la edición vigente de la Clasificación por citas',
  footer: 'El número de certificado se vuelve a calcular a partir de la fecha de expedición y de las Zones actuales de la revista, por lo que el certificado sigue siendo válido mientras estas se mantengan, aunque varíe la posición dentro de una Zone. ',
  how: 'Cómo funcionan los certificados de Zone', end: '.',
}
