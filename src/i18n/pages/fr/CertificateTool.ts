import { STATUS } from './terms'
import type { text as en } from '../en/CertificateTool'

export const text: typeof en = {
  noDoi: 'Saisissez au moins un DOI.', tooMany: 'Un certificat comporte au plus {max} DOI. Vous en avez saisi {n}.',
  requester: 'Nom du demandeur', requesterHelp: 'Imprimé sur le certificat. Ne figure pas dans le lien de vérification.',
  affiliation: 'Affiliation', optional: 'facultatif', purpose: 'Objet',
  dois: 'DOI', doisHint: 'un par ligne, jusqu’à {max}', doisHelp: 'Les adresses URL de DOI sont acceptées. Les doublons sont supprimés.',
  checking: 'Vérification', submit: 'Vérifier et délivrer',
  submitNote: 'Chaque DOI est contrôlé auprès de Crossref, DataCite, Zenodo, OpenAlex et de l’index POSI. Google Scholar ne propose pas d’API ; chaque résultat renvoie vers une recherche Google Scholar pour un contrôle manuel.',
  results: 'Résultats de la vérification', indexedOf: '{n} sur {total} indexées',
  cols: { doi: 'DOI', publication: 'Publication', result: 'Résultat' }, noMetadata: 'Aucune métadonnée',
  status: STATUS,
  journalStatus: 'Statut de la revue : {tier} · via {via}', core: 'Collection principale', indexed: 'Indexée',
  none: 'Aucun de ces DOI ne correspond à une publication de revue indexée ; aucun certificat ne peut donc être délivré. POSI indexe les publications de revues enregistrées auprès de Crossref ou de DataCite, ou répertoriées dans OpenAlex.',
  certificate: 'Certificat', certificateNote: 'Les certificats sont délivrés en anglais afin que leur contenu soit identique partout. La page de vérification ouverte par le code QR peut être affichée en français.',
  verify: 'Vérifier', preparing: 'Préparation du PDF…', download: 'Télécharger le PDF',
  pdfError: 'Le PDF n’a pas pu être créé dans ce navigateur. Réessayez ou utilisez un autre navigateur.',
}
