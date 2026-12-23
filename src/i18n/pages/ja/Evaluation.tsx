import { formatDate, formatMonth, subjectName } from '@/i18n/format'
import type * as en from '../en/Evaluation'
import { PQF_STATUS, QUARTILE_TITLE, ZONE_SHARE } from './terms'

export const badge: typeof en.badge = {
  notYetRanked: '順位未定', provisional: '暫定 ', provisionalTip: '暫定。', quartileTitle: QUARTILE_TITLE,
  noZone: 'Zone なし', zoneTitle: (z, share) => `POSI Zone ${z}：PNCI パーセンタイルによる、学術誌が属する PSC 分野の${share}`,
  zoneProvisional: '（暫定：30～49 誌の分野）',
  share: ZONE_SHARE,
  status: {
    official: '公式', provisional: '暫定', insufficient_items: 'データ不足', insufficient_category: '分野の規模不足',
    incomplete_coverage: '引用データの網羅性不足', observation: '観察期間', not_available: '順位未定',
  },
}

const REASON: Record<string, string> = {
  no_eligible_items: '引用期間内に適格な引用対象文献がない',
  citation_coverage_below_90: '引用データのある適格文献が 90% 未満',
  fewer_than_10_items: '適格な引用対象文献が 10 件未満',
  no_pnci: 'PNCI が未算出',
  no_rankable_category: '信頼度の高い PSC 分野がない（学際的または暫定的な分類）',
  fewer_than_20_items: '適格な引用対象文献が 20 件未満',
  fewer_than_2_publication_years: '適格文献の出版年が 1 年分のみ',
  category_below_20: 'PSC 分野の順位付け対象誌が 20 誌未満',
}

export const panel: typeof en.panel = {
  notAvailable: '情報なし',
  ajrTitle: 'AJR 評価：絶対的なライフサイクル評価であり、四分位ではありません', rating: r => `評価 ${r}`,
  coreCollection: 'コアコレクション', status: 'ステータス', certified: '適格、認証済み', notCertified: '収録済み、未認証',
  pqfScore: 'PQF スコア', notAssessed: '未評価', eligibility: '収録資格', pqfStatus: s => (s ? PQF_STATUS[s] : '未評価'),
  pqfDisclaimer: 'PQF は資格と品質の枠組みに関する評価です。引用ランキングの指標ではなく、引用四分位や POSI Zone を決定しません。',
  pcsDisclaimer: 'PCS は補足的な引用指標であり、POSI の公式な引用順位、引用パーセンタイル、引用四分位または POSI Zone を決定しません。',
  quartileTooltip: QUARTILE_TITLE,
  devRating: '学術誌発展評価', lifecycle: 'ライフサイクル', model: { Observation: '観察期間', 'AJR-E': '初期段階学術誌評価', 'AJR-M': '成熟段階学術誌評価' },
  months: n => `創刊から ${n} か月`,
  provisionalScore: '暫定スコア：根拠の充足率が公式基準未満',
  observationModel: '観察期間', observation: '観察期間', ajrmNotYet: 'AJR-M：未評価', ajrmNot: 'AJR-M：評価なし', notRated: '評価なし', notYetRated: '未評価',
  rated: '評価日', reRated: 'コア収録誌は毎月再評価します',
  citationPerformance: '引用実績', method: '方法', notComputed: '未算出',
  pcsNote: '補足的な指標であり、順位、四分位または Zone を決定しません', eligibleItems: '適格文献',
  coverage: c => `引用データの網羅率 ${c}`, pscRank: 'PSC 引用順位', percentile: 'パーセンタイル', citationQuartile: '引用四分位',
  noZoneProvisional: '暫定順位には Zone を付与しません', noZoneSmall: 'Zone なし：分野内の順位付き学術誌が 30 誌未満',
  rankingStatus: 'ランキング状態', snapshot: 'スナップショット', notYetGenerated: '未生成', statusLabel: badge.status,
  reason: (r, items) => {
    if (!r) return null
    if ((r === 'fewer_than_20_items' || r === 'fewer_than_10_items') && typeof items === 'number' && Number.isFinite(items)) return `適格文献 ${Math.round(items)} 件`
    return REASON[r] ?? r.replace(/_/g, ' ')
  },
  day: d => (d && /^\d{4}-\d{2}-\d{2}$/.test(d) ? formatDate('ja', d) : null),
  month: d => (d && /^\d{4}-\d{2}-\d{2}$/.test(d) ? formatMonth('ja', d) : '未生成'),
  rankIn: (rank, cat) => <>{rank}（{cat}）</>,
  passed: 'POSI Quality Framework に基づく編集評価に合格しています。', listed: '学術誌ディレクトリに掲載されています。認証は申請制です。',
  apply: '認証を申請', whatPqf: 'PQF の評価内容',
  autoPqf: (score, version) => <>自動予備審査：{score}（{version}）。収録の決定ではありません。</>,
  pqfFramework: '収録資格の枠組みであり、引用指標ではありません。', ajrLifecycle: 'AJR ライフサイクル', aboutAjr: 'AJR について', ratedOn: d => ` · 評価日 ${d}`,
  provisionalScoreEnd: '。', citationRanking: '引用ランキング', rankingMethod: 'ランキングの方法',
  inCategory: (cat, p) => <>分野：{cat} · パーセンタイル {p}</>,
  pnci: v => <>PNCI {v}</>, notAvailableLower: '情報なし',
  itemsCount: n => `適格文献 ${n} 件`, itemsNA: '適格文献数の情報なし', coverageShort: c => ` · 網羅率 ${c}`,
  snapshotLine: s => `スナップショット：${s}`, notYetGeneratedLower: '未生成', stop: '。',
  categoryName: (id, name) => subjectName('ja', id, name),
}

export const pending: typeof en.pending = {
  title: 'ランキングの初版を準備中です',
  body: 'POSI-EVAL-1.0（PNCI-1.0）に基づく引用ランキングの初版は、次のデータサイクルで文献単位の引用データから算出します。それまでは、いずれの学術誌にも順位、四分位または Zone はありません。',
  note: '従来の PCS に基づく四分位（PCS-Q）は 2026 年 9 月 28 日に廃止されました。PCS は補足的な指標であり、順位、四分位または Zone を決定することはありません。',
}
