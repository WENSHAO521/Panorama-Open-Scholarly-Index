import type { text as en } from '../en/SubjectsView'

export const text: typeof en = {
  title: 'Catégories thématiques',
  description: 'Classification thématique POSI (PSC) : six grands domaines et 42 catégories, avec le nombre de revues indexées et classées dans chacune.',
  journals: 'Revues',
  lead: 'La Classification thématique POSI (PSC) {version} répartit les revues en {domains} grands domaines et {cats} catégories, conformément aux domaines de recherche et développement de l’OCDE. Les revues sont classées par citations au sein de ces catégories. L’attribution des revues est décrite dans la ',
  methodology: 'méthodologie',
  leadEnd: '.',
  cols: { code: 'Code', category: 'Catégorie', indexed: 'Revues indexées', ranked: 'Classées par citations', core: 'Collection principale' },
  rankings: 'Classements',
  other: 'Autres groupes',
  multi: 'Multidisciplinaire',
  multiNote: 'Revues généralistes dont la production couvre plusieurs grands domaines. Elles sont classées parmi l’ensemble des revues, et non par catégorie.',
  unclassified: 'Non classées',
  unclassifiedNote: 'Revues sans données thématiques, généralement enregistrées uniquement auprès de Crossref.',
}
