import type { text as en } from '../en/ranking-pages'

export const text: typeof en = {
  all: { title: 'Classement par citations : toutes les catégories', description: 'Toutes les revues classées selon le PNCI au sein de leur catégorie PSC, réunies en une seule liste ; les rangs sont ceux de chaque catégorie.' },
  category: (name, code) => ({
    title: `Classement par citations des revues : ${name}`,
    description: `Revues de la catégorie ${name} (${code}) classées selon le PNCI, avec percentile de citations, quartile de citations (C-Q1 à C-Q4) et POSI Zone.`,
  }),
  edition: year => ({
    title: `Classement des revues par citations ${year}`,
    description: `Édition ${year} du Classement par citations de POSI : revues classées selon le PNCI au sein de leur catégorie thématique PSC, telle que publiée.`,
  }),
  allCategories: 'toutes les catégories',
  editionCategory: (year, name) => ({
    title: `Classement par citations ${year} : ${name}`, description: `Classement par citations de POSI ${year} pour la catégorie ${name}, tel que publié.`,
  }),
}
