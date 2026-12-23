import type { text as en } from '../en/ZoneCertificateTool'

export const text: typeof en = {
  issn: 'ISSN de la revue', issnHelpA: 'L’un des ISSN de la revue. Vous pouvez également ouvrir le profil de la revue et sélectionner ', issnHelpB: 'Certificat de Zone', issnHelpC: '.',
  issue: 'Délivrer le certificat', loading: 'Chargement', error: 'La revue n’a pas pu être chargée. Vérifiez la connexion, puis rechargez la page.',
  noMatch: 'Aucune revue indexée ne correspond à « {key} ».',
  noZone: ' n’a pas de POSI Zone officielle dans l’édition en vigueur du Classement par citations ; aucun certificat de Zone ne peut donc être délivré. Les Zones proviennent du percentile de PNCI de la revue au sein de sa catégorie PSC ; une Zone officielle exige un rang officiel dans une catégorie d’au moins 50 revues classées. ',
  status: 'Consulter le statut de classement de la revue', statusEnd: '.',
  note: 'Les certificats sont délivrés en anglais afin que leur contenu soit identique partout.', verify: 'Vérifier', preparing: 'Préparation du PDF…', download: 'Télécharger le PDF',
  pdfError: 'Le PDF n’a pas pu être créé dans ce navigateur. Réessayez ou utilisez un autre navigateur.',
}
