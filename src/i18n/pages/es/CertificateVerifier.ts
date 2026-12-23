import { STATUS } from './terms'
import type { text as en } from '../en/CertificateVerifier'

export const text: typeof en = {
  verdict: {
    valid: { title: 'Certificado válido', body: 'El certificado no ha sido alterado y todas las publicaciones que enumera están indexadas en POSI en la actualidad.' },
    changed: { title: 'Auténtico, pero con cambios de estado', body: 'El certificado no ha sido alterado, pero al menos una de las publicaciones que enumera ya no está indexada. Consulte los elementos siguientes.' },
    tampered: { title: 'No válido', body: 'El número de certificado no coincide con la fecha, la instantánea y la lista de publicaciones. El certificado ha sido alterado o el enlace está incompleto.' },
  },
  status: STATUS,
  badAddress: 'Pegue la dirección de verificación completa impresa bajo el código QR.',
  address: 'Dirección de verificación',
  addressHelp: 'Figura al pie de todos los certificados. Al escanear el código QR se abre la misma dirección.',
  verify: 'Verificar',
  number: 'Número de certificado', issued: 'Fecha de expedición', snapshot: 'Instantánea de datos', missing: 'ausente',
  recheckedA: '(comprobado de nuevo con la instantánea actual, ', recheckedB: ')',
  integrity: 'Integridad del contenido',
  integrityOk: 'El número coincide con la fecha, la instantánea y la lista de publicaciones', integrityBad: 'El número no coincide con el contenido', checking: 'Comprobando',
  publication: 'Publicación', accession: 'Número de registro', statusToday: 'Estado actual',
  journalStatus: 'Estado de la revista: ', core: 'Colección Principal', indexed: 'Indexada', via: ' · a través de ',
  footer: 'La verificación vuelve a calcular el número de certificado a partir de su contenido y comprueba de nuevo cada publicación en Crossref, DataCite, Zenodo, OpenAlex y el índice actual de POSI. El nombre del solicitante no forma parte del enlace y no se verifica. ',
  how: 'Cómo funcionan los certificados', end: '.',
}
