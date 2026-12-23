import type { text as en } from '../en/SubjectsView'

export const text: typeof en = {
  title: 'Categorías temáticas',
  description: 'Clasificación temática de POSI (PSC): seis áreas y 42 categorías, con el número de revistas indexadas y clasificadas en cada una.',
  journals: 'Revistas',
  lead: 'La Clasificación temática de POSI (PSC) {version} agrupa las revistas en {domains} áreas y {cats} categorías, conforme a los campos de investigación y desarrollo de la OCDE. Las revistas se clasifican por citas dentro de estas categorías. La asignación de las revistas se describe en la ',
  methodology: 'metodología',
  leadEnd: '.',
  cols: { code: 'Código', category: 'Categoría', indexed: 'Revistas indexadas', ranked: 'Clasificadas por citas', core: 'Colección Principal' },
  rankings: 'Clasificaciones',
  other: 'Otros grupos',
  multi: 'Multidisciplinar',
  multiNote: 'Revistas generales cuya producción abarca varias áreas. Se clasifican entre todas las revistas, no por categoría.',
  unclassified: 'Sin clasificar',
  unclassifiedNote: 'Revistas sin datos temáticos, por lo general registradas únicamente en Crossref.',
}
