import type { text as en } from '../en/JournalRecordView'

export const text: typeof en = {
  notFound: 'Notice introuvable',
  description: j => `Notice POSI de la revue ${j} : identifiants, appartenance à la Collection principale, PQF, note AJR (revues de la Collection principale), classement par citations selon le PNCI et provenance.`,
  profile: 'Publications et citations par année', zone: 'Certificat de Zone', certification: 'Certificat de certification (PDF)',
}
