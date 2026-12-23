import type { text as en } from '../en/PublisherView'

export const text: typeof en = {
  publishers: 'Éditeurs', download: 'Télécharger le JSON',
  lead1: 'revue indexée enregistrée sous ce nom d’éditeur dans Crossref ou OpenAlex', leadN: 'revues indexées enregistrées sous ce nom d’éditeur dans Crossref ou OpenAlex',
  mainly: ', principalement : {countries}', end: '.', listSep: ', ',
  stats: { indexed: 'Revues indexées', core: 'Collection principale', certified: 'certifiées par POSI', noneCertified: 'aucune certifiée', oa: 'Libre accès', oaNote: '{n} revues', doaj: 'Dans le DOAJ', works: 'Travaux', worksNote: 'travaux OpenAlex ou DOI Crossref', countries: 'Pays' },
  alsoAs: 'Également enregistré sous : ', and: ' et ', noMerge: '. POSI affiche les noms d’éditeurs tels qu’ils sont enregistrés et ne les fusionne pas.',
  subjects: 'Matières', notClassified: '{n} non classées', noSubjects: 'Les revues de cet éditeur n’ont pas encore de profil thématique.',
  countries: 'Pays', noCountries: 'Aucun pays n’est renseigné pour les revues de cet éditeur.', more: 'et {n} autres',
  journals: 'Revues', filter: 'Filtrer les revues', placeholder: 'Filtrer par titre ou ISSN', show: 'Afficher',
  scope: { all: 'Toutes les revues', core: 'Collection principale uniquement', oa: 'Libre accès uniquement', doaj: 'DOAJ uniquement' },
  sort: 'Trier', mostWorks: 'Nombre de travaux', titleAz: 'Titre, de A à Z', of: ' sur {n} revues', loadingFull: ', chargement de la liste complète',
  cols: { journal: 'Revue', issn: 'ISSN', subject: 'Matière', oa: 'Libre accès', works: 'Travaux' },
  core: 'Principale', unclassified: 'Non classée', yesDoaj: 'Oui, dans le DOAJ', yes: 'Oui', no: 'Non', none: 'Aucune revue ne correspond à ce filtre.',
  pagination: 'Pagination', previous: 'Précédent', next: 'Suivant', page: 'page {page} sur {pages}',
  variantBasis: 'Les variantes sont regroupées d’après le nom enregistré normalisé (sans forme juridique ni ponctuation) : il s’agit d’une correspondance de noms, et non d’une identité vérifiée.',
  identifiers: 'Identifiants normalisés', identifiersNote: 'POSI n’enregistre aucun identifiant vérifié pour cet éditeur. Les candidats ci-dessous correspondent par le nom au registre des éditeurs d’OpenAlex (fondé sur ROR et Wikidata) et ne sont pas fusionnés avec les notices de POSI ; vérifiez le motif de la correspondance avant de les utiliser.',
  idLoading: 'Recherche d’identifiants candidats…', idError: 'OpenAlex n’a pas répondu ; l’existence d’identifiants candidats est donc inconnue.',
  idNone: 'Aucun éditeur portant un nom similaire dans le registre d’OpenAlex.',
  match: { 'exact-name': 'correspondance exacte du nom normalisé', 'alternate-name': 'correspond à un autre nom enregistré', 'similar-name': 'nom similaire seulement' },
  idWorks: '{n} travaux', idSources: '{n} sources',
}
