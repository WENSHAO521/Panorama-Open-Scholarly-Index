import type { text as en } from '../en/SubjectJournalsView'

export const text: typeof en = {
  metaTitle: 'Revues : {name}',
  metaDescription: 'Toutes les revues de la catégorie {name} indexées dans POSI.',
  journals: 'Revues',
  multi: 'Multidisciplinaire',
  unclassified: 'Non classées',
  rankings: 'Classement de cette catégorie',
  count: '{n} revues indexées',
  core: ', dont {n} dans la Collection principale',
  end: '.',
  unclassifiedNote: ' Ces revues n’ont pas encore de profil thématique, généralement parce qu’elles sont enregistrées auprès de Crossref mais non décrites par OpenAlex.',
  multiNote: ' Revues généralistes dont la production couvre plusieurs domaines, telles que Science, Nature et The Lancet. Elles ne sont pas classées au sein d’une seule catégorie thématique.',
  domain: ' {domain}.',
}
