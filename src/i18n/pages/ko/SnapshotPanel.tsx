import { manifestLabel } from '../en/SnapshotPanel'
import type { text as en } from '../en/SnapshotPanel'

// Labels of the manifest's versions and counts; English labels are derived from the key.
const LABEL: Record<string, string> = {
  lifecycle: '생애 주기', psc_crosswalk: 'PSC 대응표', ajr_e: 'AJR-E', ajr_m: 'AJR-M', rank: '순위', evidence: '근거',
  pcs: 'PCS', pci: 'PCI', pcs_q: 'PCS-Q', journal: '학술지', core_collection: '핵심 컬렉션', benchmark_curated: '벤치마크 정비본',
  benchmark_publisher_catalog: '벤치마크 출판사 목록', pcs_computed: 'PCS 산출', pci_computed: 'PCI 산출',
  early_stage_rated: '초기 단계 평가 완료', citation_q_ranked: '인용 사분위 부여',
}

export const text: typeof en = {
  failed: '스냅샷 정보를 불러오지 못했습니다. 잠시 후 다시 시도하십시오.', loading: '스냅샷 매니페스트를 불러오는 중',
  release: '현재 릴리스', snapshot: '현재 스냅샷',
  official: s => <>스냅샷 {s}(으)로 발행된 공식 릴리스입니다.</>,
  since: r => <>릴리스 {r} 이후 데이터가 갱신되었습니다. 이 스냅샷 자체는 릴리스가 아닙니다.</>,
  pre: '정식 릴리스 전의 데이터 스냅샷입니다. 아직 POSI-R 릴리스가 없습니다.',
  cutoff: c => <>데이터 기준일: {c}.</>,
  dataVersion: '데이터 버전', engineVersion: '엔진 버전', file: '파일', open: '열기',
  label: k => LABEL[k.replace(/_count$/, '').replace(/_version$/, '')] ?? manifestLabel(k),
}
