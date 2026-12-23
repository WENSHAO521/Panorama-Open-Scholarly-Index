import { manifestLabel } from '../en/SnapshotPanel'
import type { text as en } from '../en/SnapshotPanel'

// Labels of the manifest's versions and counts; English labels are derived from the key.
const LABEL: Record<string, string> = {
  lifecycle: 'ライフサイクル', psc_crosswalk: 'PSC 対応表', ajr_e: 'AJR-E', ajr_m: 'AJR-M', rank: 'ランキング', evidence: '根拠',
  pcs: 'PCS', pci: 'PCI', pcs_q: 'PCS-Q', journal: '学術誌', core_collection: 'コアコレクション', benchmark_curated: 'ベンチマーク整備版',
  benchmark_publisher_catalog: 'ベンチマーク出版社一覧', pcs_computed: 'PCS 算出済み', pci_computed: 'PCI 算出済み',
  early_stage_rated: '初期段階評価済み', citation_q_ranked: '引用四分位付与済み',
}

export const text: typeof en = {
  failed: 'スナップショット情報を読み込めませんでした。しばらくしてからもう一度お試しください。', loading: 'スナップショットのマニフェストを読み込み中',
  release: '現在のリリース', snapshot: '現在のスナップショット',
  official: s => <>スナップショット {s} として公開された公式リリースです。</>,
  since: r => <>リリース {r} 以降にデータが更新されています。このスナップショット自体はリリースではありません。</>,
  pre: '正式リリース前のデータスナップショットです。POSI-R リリースはまだありません。',
  cutoff: c => <>データ基準日：{c}。</>,
  dataVersion: 'データのバージョン', engineVersion: 'エンジンのバージョン', file: 'ファイル', open: '開く',
  label: k => LABEL[k.replace(/_count$/, '').replace(/_version$/, '')] ?? manifestLabel(k),
}
