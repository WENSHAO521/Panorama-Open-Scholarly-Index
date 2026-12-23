import type { text as en } from '../en/RankingHistory'

export const text: typeof en = {
  current: '当前',
  rank: (rank, total) => <> · 排名 {rank} / {total}</>,
  note: '各版本均按发布时原样保留；每一版均依据当年的类别对期刊进行排名。',
}
