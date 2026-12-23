import { ZONE_SHARE } from './terms'
import type { text as en } from '../en/ZoneCertificateVerifier'

export const text: typeof en = {
  incomplete: 'Cette adresse de vérification est incomplète. Ouvrez-la à partir du code QR du certificat ou copiez l’adresse complète imprimée au-dessous.',
  loadError: 'La notice de la revue n’a pas pu être chargée. Vérifiez la connexion, puis rechargez la page.',
  validTitle: 'Certificat valide',
  validBody: 'Le numéro de certificat correspond à sa date de délivrance et aux Zones de la revue dans l’édition en vigueur du classement.',
  mismatchTitle: 'Ne correspond pas au classement en vigueur',
  mismatchBody: 'Le numéro de certificat ne correspond pas à la Zone actuelle de la revue. Soit la Zone a changé depuis la date de délivrance (une nouvelle édition du Classement par citations est publiée chaque mois de décembre), soit le certificat a été délivré pendant l’essai retiré de Zones fondées sur le PCS (avant le 28 septembre 2026), soit il a été modifié. La Zone actuelle est indiquée ci-dessous ; un nouveau certificat peut être délivré depuis le profil de la revue.',
  noJournal: 'Aucune revue indexée ne correspond à l’ISSN de cette adresse.',
  number: 'Numéro de certificat', issued: 'Date de délivrance', journal: 'Revue', zoneToday: 'Zone actuelle',
  share: ZONE_SHARE,
  inA: ' en ', rank: 'rang',
  noZone: 'Aucune Zone officielle dans l’édition en vigueur du Classement par citations',
  footer: 'Le numéro de certificat est recalculé à partir de la date de délivrance et des Zones actuelles de la revue ; le certificat reste donc valide tant que celles-ci sont maintenues, même si le rang varie au sein d’une Zone. ',
  how: 'Fonctionnement des certificats de Zone', end: '.',
}
