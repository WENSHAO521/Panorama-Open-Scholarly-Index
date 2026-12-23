// Japanese words that several page files share: evaluation states and factors, and what a DOI check found.
import type { ItemStatus } from '@/lib/certificate'
import type { PosiZone, PqfStatus } from '@/lib/evaluation/rules'

export const PQF_STATUS: Record<PqfStatus, string> = { eligible: '適格', review_required: '要審査', insufficient_evidence: '根拠不足', not_eligible: '不適格' }

/** The six PQF factors, in the order of the framework. */
export const PQF_FACTORS = ['学術誌の透明性', 'メタデータの品質', '編集ガバナンス', '技術的な発見可能性', '引用の可視性', '研究公正']

export const ZONE_SHARE: Record<PosiZone, string> = { 1: '上位 5%', 2: '上位 5～20%', 3: '上位 20～50%', 4: '下位 50%' }

export const QUARTILE_TITLE = 'PSC 分野内における学術誌の PNCI パーセンタイルに基づく POSI の引用四分位。'

export const STATUS: Record<ItemStatus, string> = {
  indexed: 'POSI に収録済み',
  not_journal: '学術誌の文献ではありません（図書、データセット、プレプリントなど）',
  no_issn: '学術誌論文ですが、登録レコードに学術誌の ISSN がありません',
  not_found: 'Crossref、DataCite、Zenodo および OpenAlex に DOI が見つかりません',
  invalid: '有効な DOI ではありません',
  error: '登録機関から応答がありません。もう一度お試しください。',
}
