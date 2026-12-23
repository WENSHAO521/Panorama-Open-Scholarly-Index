import type { text as en } from '../en/RankingHistory'

export const text: typeof en = {
  current: '현재',
  rank: (rank, total) => <> · {total}종 중 {rank}위</>,
  note: '각 판은 발행된 그대로 보존하며, 해당 연도의 분야 내에서 학술지의 순위를 매깁니다.',
}
