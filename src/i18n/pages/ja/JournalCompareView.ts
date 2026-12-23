import type { text as en } from '../en/JournalCompareView'

export const text: typeof en = {
  title: '学術誌の比較',
  intro: 'ISSN により最大 4 誌を追加できます。ダッシュは、POSI がその値を記録していないことを示し、0 ではありません。版とランキング状態は学術誌により異なるため、スコアを比較する前に指標の年とランキング状態をご確認ください。',
  add: 'ISSN で追加', addBtn: '追加', remove: '削除', loading: '読み込み中…',
  notFound: '索引に見つかりません', empty: '学術誌が選択されていません。学術誌を開いて「比較」を選択するか、上の欄に ISSN を追加してください。',
  rows: {
    publisher: '出版社', country: '国', subject: '主題分野', oa: 'オープンアクセス', doaj: 'DOAJ',
    years: '刊行年', works: '文献数', citations: '被引用数', hIndex: 'h 指数', apc: 'APC',
    pqf: 'PQF', ajr: 'AJR 評価', pci: 'PCI', pnci: 'PNCI', pcs: 'PCS', quartile: '引用四分位',
    zone: 'POSI Zone', rank: '分野内引用順位', percentile: '引用パーセンタイル',
    coverage: '引用データの網羅率', metricYear: '指標の年', snapshot: 'ランキングのスナップショット', rankingStatus: 'ランキング状態',
  },
  values: {
    OA: 'オープンアクセス', 'Not OA': 'オープンアクセスではない', Listed: '収録', 'Not listed': '未収録', None: 'なし',
    official: '公式', provisional: '暫定', insufficient_items: 'データ不足', insufficient_category: '分野の規模不足',
    incomplete_coverage: '引用データの網羅性不足', observation: '観察期間', not_available: '順位未定', not_assigned: '未割り当て',
  },
}
