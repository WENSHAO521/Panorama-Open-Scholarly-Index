import type { text as en } from '../en/JournalRecordView'

export const text: typeof en = {
  notFound: 'Registro no encontrado',
  description: j => `Registro de POSI de la revista ${j}: identificadores, pertenencia a la Colección Principal, PQF, calificación AJR (revistas de la Colección Principal), clasificación por citas según el PNCI y procedencia.`,
  profile: 'Publicaciones y citas por año', zone: 'Certificado de Zone', certification: 'Certificado de certificación (PDF)',
}
