import type { text as en } from '../en/PublishersView'

export const text: typeof en = {
  title: 'Éditeurs',
  description: 'Tous les éditeurs ayant des revues indexées dans POSI, recensés à partir de Crossref et d’OpenAlex, avec le nombre de revues, la part de libre accès et le nombre de travaux.',
  lead: '{n} éditeurs pour {journals} revues indexées,',
  global: ' recensés à partir du nom d’éditeur enregistré pour chaque revue dans Crossref et OpenAlex.',
  curated: ' recensés à partir du nom d’éditeur de chaque notice révisée (le répertoire mondial des revues n’était pas disponible pour cette compilation).',
  names: ' Les noms sont affichés tels qu’ils sont enregistrés et leurs variantes ne sont pas fusionnées. Télécharger au format ',
  tail: ' ; ouvrir un éditeur donne accès à sa page, avec ses matières, ses pays et toutes ses revues dans POSI.',
}
