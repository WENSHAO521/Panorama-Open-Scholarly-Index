import type { text as en } from '../en/JournalSearch'

export const text: typeof en = {
  label: 'Rechercher dans toutes les revues',
  placeholder: 'Titre de la revue ou ISSN',
  submit: 'Rechercher',
  results: 'Résultats de la recherche de revues',
  error: 'L’index des revues n’a pas pu être chargé. Vérifiez la connexion et réessayez.',
  none: 'Aucune revue indexée ne correspond à « {q} ». Essayez un autre mot du titre ou un ISSN.',
  top: '{shown} revues sur {total}, en commençant par les titres les plus proches. Ajoutez des mots pour affiner la recherche.',
  one: '1 revue',
  many: '{n} revues',
  works: '{n} travaux',
  clearFilters: 'Effacer les filtres',
  openAccess: 'Libre accès',
}
