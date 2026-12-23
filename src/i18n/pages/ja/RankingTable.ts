import type { text as en } from '../en/RankingTable'

export const text: typeof en = {
  collection: 'コレクション', all: 'すべて（{n}）', core: 'コア（{n}）', indexed: '収録済み（{n}）',
  find: '学術誌を探す', findPlaceholder: '誌名、出版社または ISSN で検索',
  category: 'PSC 分野', allCategories: 'すべての PSC 分野',
  quartile: '引用四分位', allQuartiles: 'すべての引用四分位',
  zone: 'POSI Zone', allZones: 'すべての POSI Zone',
  ajr: 'AJR 評価', allAjr: 'すべての AJR 評価', rating: '評価 {r}',
  lifecycle: 'ライフサイクル', allLifecycle: 'すべての段階',
  lifecycles: { observation: '観察期間', early_stage: 'AJR-E（12～59 か月）', mature: 'AJR-M（60 か月以上）' },
  status: 'ランキング状態', allStatus: '公式および暫定',
  cols: { rank: '順位', rankTitle: 'PSC 分野内の順位', journal: '学術誌', pnciTitle: 'POSI Normalized Citation Indicator（PNCI-1.0）、順位付けに用いる指標', percentile: 'パーセンタイル', quartile: '引用四分位', zone: 'POSI Zone', ajr: 'AJR', status: 'ステータス' },
  coreCollection: 'コアコレクション', sep: '、',
  none: '条件に一致する順位付き学術誌はありません。',
  pagination: 'ページ送り', previous: '前へ', next: '次へ', page: '{page} / {pages} ページ',
}
