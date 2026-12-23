import { manifestLabel } from '../en/SnapshotPanel'
import type { text as en } from '../en/SnapshotPanel'

// Labels of the manifest's versions and counts; English labels are derived from the key.
const LABEL: Record<string, string> = {
  lifecycle: '生命週期', psc_crosswalk: 'PSC 對照表', ajr_e: 'AJR-E', ajr_m: 'AJR-M', rank: '排名', evidence: '證據',
  pcs: 'PCS', pci: 'PCI', pcs_q: 'PCS-Q', journal: '期刊', core_collection: '核心合集', benchmark_curated: 'Benchmark 精選',
  benchmark_publisher_catalog: 'Benchmark 出版商目錄', pcs_computed: '已計算 PCS', pci_computed: '已計算 PCI',
  early_stage_rated: 'Early-Stage 已評級', citation_q_ranked: '已獲引文分區',
}

export const text: typeof en = {
  failed: '暫時無法載入快照資訊，請稍後再試。', loading: '正在載入快照清單',
  release: '目前發布版本', snapshot: '目前快照',
  official: (s: React.ReactNode) => <>正式發布版本，以快照 {s} 發布。</>,
  since: (r: React.ReactNode) => <>資料已在發布版本 {r} 之後更新；本快照本身不是發布版本。</>,
  pre: '預發布資料快照，尚未產生 POSI-R 發布版本。',
  cutoff: (c: React.ReactNode) => <>資料截止日期 {c}。</>,
  dataVersion: '資料版本', engineVersion: '引擎版本', file: '檔案', open: '開啟',
  label: k => LABEL[k.replace(/_count$/, '').replace(/_version$/, '')] ?? manifestLabel(k),
}
