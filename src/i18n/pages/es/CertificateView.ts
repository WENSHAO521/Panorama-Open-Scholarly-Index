import type { text as en } from '../en/CertificateView'

export const text: typeof en = {
  title: 'Certificado de indexación',
  description: 'Certificados verificables de indexación para publicaciones de revistas, expedidos gratuitamente tras su comprobación en Crossref, DataCite, Zenodo, OpenAlex y el índice actual de POSI.',
  crumb: 'Certificado',
  leadA: 'Introduzca los DOI de las publicaciones correspondientes. Cada DOI se comprueba en Crossref, DataCite, Zenodo, OpenAlex y el índice de POSI, y se expide un certificado para cada publicación de revista indexada, en el que consta si la revista pertenece a la Colección Principal. Cualquier persona puede verificar el certificado escaneando su código QR. Más información: ',
  how: 'cómo funcionan los certificados', leadEnd: '.',
  journalsA: 'Para revistas: un ', zoneLink: 'certificado de Zone', journalsB: ' acredita la POSI Zone de una revista en la clasificación de revistas vigente.',
  zoneTitle: 'Certificado de Zone',
  zoneDescription: 'Certificado verificable de la POSI Zone oficial de una revista, es decir, la zona de su percentil de PNCI dentro de su categoría temática PSC. Se expide gratuitamente y de inmediato.',
  zoneCrumb: 'Zone',
  zoneLead: 'Este certificado acredita la POSI Zone de una revista en la Clasificación por citas vigente, es decir, la zona de su percentil de PNCI dentro de su categoría temática PSC. Está disponible para todas las revistas con una Zone oficial y cualquier persona puede verificarlo mediante su código QR. Más información: ',
  zoneHow: 'cómo funcionan los certificados de Zone',
  verifyTitle: 'Verificar un certificado',
  verifyDescription: 'Verificación de que un certificado de indexación de POSI no ha sido alterado y de que cada publicación que enumera sigue indexada.',
  verifyCrumb: 'Verificar',
  verifyLead: 'Abra esta página desde el código QR del certificado o pegue su dirección de verificación.',
  zoneVerifyTitle: 'Verificar un certificado de Zone',
  zoneVerifyDescription: 'Verificación de que un certificado de Zone de POSI corresponde a las Zones de la revista en la clasificación de revistas vigente.',
  zoneVerifyLead: 'Esta página, que se abre desde el código QR del certificado, coteja el certificado con el registro de clasificación vigente de la revista.',
}
