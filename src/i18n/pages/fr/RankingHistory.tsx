import type { text as en } from '../en/RankingHistory'

export const text: typeof en = {
  current: 'en vigueur',
  rank: (rank, total) => <> · rang {rank} sur {total}</>,
  note: 'Les éditions sont conservées telles qu’elles ont été publiées ; chacune classe la revue au sein de sa catégorie pour l’année concernée.',
}
