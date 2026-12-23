import type { text as en } from '../en/RankingHistory'

export const text: typeof en = {
  current: '現行',
  rank: (rank, total) => <> · {total} 誌中 {rank} 位</>,
  note: '各版は公開時のまま保存されます。順位はその年の分野内での順位です。',
}
