import { manifestLabel } from '../en/SnapshotPanel'
import type { text as en } from '../en/SnapshotPanel'

// Labels of the manifest's versions and counts; English labels are derived from the key.
const LABEL: Record<string, string> = {
  lifecycle: '生命周期', psc_crosswalk: 'PSC 对照表', ajr_e: 'AJR-E', ajr_m: 'AJR-M', rank: '排名', evidence: '证据',
  pcs: 'PCS', pci: 'PCI', pcs_q: 'PCS-Q', journal: '期刊', core_collection: '核心合集', benchmark_curated: 'Benchmark 精选',
  benchmark_publisher_catalog: 'Benchmark 出版商目录', pcs_computed: '已计算 PCS', pci_computed: '已计算 PCI',
  early_stage_rated: 'Early-Stage 已评级', citation_q_ranked: '已获引文分区',
}

export const text: typeof en = {
  failed: '暂时无法加载快照信息，请稍后再试。', loading: '正在加载快照清单',
  release: '当前发布版本', snapshot: '当前快照',
  official: (s: React.ReactNode) => <>正式发布版本，以快照 {s} 发布。</>,
  since: (r: React.ReactNode) => <>数据已在发布版本 {r} 之后更新；本快照本身不是发布版本。</>,
  pre: '预发布数据快照，尚未产生 POSI-R 发布版本。',
  cutoff: (c: React.ReactNode) => <>数据截止日期 {c}。</>,
  dataVersion: '数据版本', engineVersion: '引擎版本', file: '文件', open: '打开',
  label: k => LABEL[k.replace(/_count$/, '').replace(/_version$/, '')] ?? manifestLabel(k),
}
