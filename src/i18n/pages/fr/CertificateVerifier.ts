import { STATUS } from './terms'
import type { text as en } from '../en/CertificateVerifier'

export const text: typeof en = {
  verdict: {
    valid: { title: 'Certificat valide', body: 'Le certificat n’a pas été modifié et toutes les publications qu’il énumère sont actuellement indexées dans POSI.' },
    changed: { title: 'Authentique, mais des statuts ont changé', body: 'Le certificat n’a pas été modifié, mais au moins une des publications qu’il énumère n’est plus indexée. Consultez les éléments ci-dessous.' },
    tampered: { title: 'Non valide', body: 'Le numéro de certificat ne correspond pas à la date, à l’instantané et à la liste des publications. Le certificat a été modifié ou le lien est incomplet.' },
  },
  status: STATUS,
  badAddress: 'Collez l’adresse de vérification complète imprimée sous le code QR.',
  address: 'Adresse de vérification',
  addressHelp: 'Elle figure au bas de chaque certificat. Le code QR ouvre la même adresse.',
  verify: 'Vérifier',
  number: 'Numéro de certificat', issued: 'Date de délivrance', snapshot: 'Instantané des données', missing: 'absent',
  recheckedA: '(contrôlé de nouveau avec l’instantané actuel, ', recheckedB: ')',
  integrity: 'Intégrité du contenu',
  integrityOk: 'Le numéro correspond à la date, à l’instantané et à la liste des publications', integrityBad: 'Le numéro ne correspond pas au contenu', checking: 'Vérification',
  publication: 'Publication', accession: 'Numéro d’enregistrement', statusToday: 'Statut actuel',
  journalStatus: 'Statut de la revue : ', core: 'Collection principale', indexed: 'Indexée', via: ' · via ',
  footer: 'La vérification recalcule le numéro de certificat à partir de son contenu et contrôle de nouveau chaque publication auprès de Crossref, DataCite, Zenodo, OpenAlex et de l’index POSI actuel. Le nom du demandeur ne figure pas dans le lien et n’est pas vérifié. ',
  how: 'Fonctionnement des certificats', end: '.',
}
