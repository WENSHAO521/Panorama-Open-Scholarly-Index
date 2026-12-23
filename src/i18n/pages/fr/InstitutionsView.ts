import type { text as en } from '../en/InstitutionsView'

export const text: typeof en = {
  title: 'Institutions',
  intro: 'Recherche dans le Research Organization Registry (ROR) d’universités, d’instituts de recherche, de financeurs et d’autres organismes de recherche, chacun doté d’un ROR ID permanent. Les notices sont affichées telles qu’elles figurent dans ROR ; POSI ne classe pas les institutions et ne fusionne pas les notices. Un ROR ID peut également être collé.',
  placeholder: 'Nom de l’institution ou ROR ID', search: 'Rechercher',
  loading: 'Recherche dans ROR…', error: 'ROR n’a pas répondu. Le résultat est inconnu ; cela ne signifie pas qu’il n’y a aucune correspondance. La recherche peut être relancée.',
  none: 'Aucune notice ROR ne correspond à ce nom.', notFound: 'Aucune notice ROR ne porte cet identifiant.',
  results: '{n} notices dans ROR', page: 'page {page}', previous: 'Précédent', next: 'Suivant',
  empty: 'Saisissez le nom d’une institution pour interroger ROR.',
  types: 'Type', place: 'Localisation', established: 'Fondation', status: 'Statut',
  alsoKnown: 'Également enregistrée sous', website: 'Site web', domains: 'Domaines',
  externalIds: 'Autres identifiants', relationships: 'Relations',
  source: 'Source : ROR (api.ror.org), CC0. Votre navigateur envoie la requête uniquement à ROR.',
}
