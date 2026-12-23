import type { text as en } from '../en/RankingHistory'

export const text: typeof en = {
  current: 'vigente',
  rank: (rank, total) => <> · posición {rank} de {total}</>,
  note: 'Las ediciones se conservan tal como se publicaron; cada una clasifica la revista dentro de su categoría en ese año.',
}
