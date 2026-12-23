import type { text as en } from '../en/ranking-pages'

export const text: typeof en = {
  all: { title: 'Clasificación por citas: todas las categorías', description: 'Todas las revistas clasificadas según el PNCI dentro de su categoría PSC, reunidas en una lista; las posiciones son las de cada categoría.' },
  category: (name, code) => ({
    title: `Clasificación por citas de revistas de ${name}`,
    description: `Revistas de ${name} (${code}) clasificadas según el PNCI, con percentil de citas, cuartil de citas (C-Q1 a C-Q4) y POSI Zone.`,
  }),
  edition: year => ({
    title: `Clasificación de revistas por citas ${year}`,
    description: `Edición de ${year} de la Clasificación por citas de POSI: revistas clasificadas según el PNCI dentro de su categoría temática PSC, tal como se publicó.`,
  }),
  allCategories: 'todas las categorías',
  editionCategory: (year, name) => ({
    title: `Clasificación por citas ${year}: ${name}`, description: `Clasificación por citas de POSI de ${year} para ${name}, tal como se publicó.`,
  }),
}
