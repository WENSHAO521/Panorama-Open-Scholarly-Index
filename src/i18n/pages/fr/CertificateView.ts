import type { text as en } from '../en/CertificateView'

export const text: typeof en = {
  title: 'Certificat d’indexation',
  description: 'Certificats d’indexation vérifiables pour les publications de revues, délivrés gratuitement après contrôle auprès de Crossref, DataCite, Zenodo, OpenAlex et de l’index POSI actuel.',
  crumb: 'Certificat',
  leadA: 'Saisissez les DOI des publications concernées. Chaque DOI est contrôlé auprès de Crossref, DataCite, Zenodo, OpenAlex et de l’index POSI, et un certificat est délivré pour chaque publication de revue indexée, avec mention de l’appartenance éventuelle de la revue à la Collection principale. Toute personne peut vérifier le certificat en scannant son code QR. Pour en savoir plus : ',
  how: 'fonctionnement des certificats', leadEnd: '.',
  journalsA: 'Pour les revues : un ', zoneLink: 'certificat de Zone', journalsB: ' atteste la POSI Zone d’une revue dans le classement en vigueur.',
  zoneTitle: 'Certificat de Zone',
  zoneDescription: 'Certificat vérifiable de la POSI Zone officielle d’une revue, c’est-à-dire la zone de son percentile de PNCI au sein de sa catégorie thématique PSC. Délivré gratuitement et immédiatement.',
  zoneCrumb: 'Zone',
  zoneLead: 'Ce certificat atteste la POSI Zone d’une revue dans le Classement par citations en vigueur, c’est-à-dire la zone de son percentile de PNCI au sein de sa catégorie thématique PSC. Il est disponible pour toutes les revues ayant une Zone officielle, et toute personne peut le vérifier grâce à son code QR. Pour en savoir plus : ',
  zoneHow: 'fonctionnement des certificats de Zone',
  verifyTitle: 'Vérifier un certificat',
  verifyDescription: 'Vérification qu’un certificat d’indexation POSI n’a pas été modifié et que chaque publication qu’il énumère est toujours indexée.',
  verifyCrumb: 'Vérifier',
  verifyLead: 'Ouvrez cette page à partir du code QR du certificat ou collez son adresse de vérification.',
  zoneVerifyTitle: 'Vérifier un certificat de Zone',
  zoneVerifyDescription: 'Vérification qu’un certificat de Zone POSI correspond aux Zones de la revue dans le classement en vigueur.',
  zoneVerifyLead: 'Cette page, ouverte à partir du code QR du certificat, compare le certificat à la notice de classement en vigueur de la revue.',
}
