import type { text as en } from '../en/RankingHistory'

export const text: typeof en = {
  current: '目前',
  rank: (rank, total) => <> · 排名 {rank} / {total}</>,
  note: '各版本均按發布時原樣保留；每一版均依據當年的類別對期刊進行排名。',
}
