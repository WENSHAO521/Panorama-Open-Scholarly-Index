export const text = {
  all: { title: 'Citation Rankings, all categories', description: 'Every journal ranked by PNCI within its PSC category, listed together; ranks are category ranks.' },
  category: (name: string, code: string) => ({
    title: `${name} journal citation ranking`,
    description: `Journals in ${name} (${code}) ranked by PNCI, with citation percentile, Citation Quartile (C-Q1 to C-Q4) and POSI Zone.`,
  }),
  edition: (year: string) => ({
    title: `Journal Citation Rankings ${year}`,
    description: `The ${year} edition of the POSI Citation Ranking: journals ranked by PNCI within their PSC subject category, as published.`,
  }),
  allCategories: 'all categories',
  editionCategory: (year: string, name: string) => ({
    title: `Citation Ranking ${year}, ${name}`, description: `The ${year} POSI Citation Ranking for ${name}, as published.`,
  }),
}
