import type { PqfStatus } from '@/lib/evaluation/rules'
import { formatDate, formatMonth, subjectName } from '@/i18n/format'
import type * as en from '../en/Evaluation'

export const badge: typeof en.badge = {
  notYetRanked: '尚未排名', provisional: '暫定 ', provisionalTip: '暫定。',
  quartileTitle: 'POSI 引文分區，依據期刊在其 PSC 類別內的 PNCI 百分位劃定。',
  noZone: '無 Zone', zoneTitle: (z, share) => `POSI Zone ${z}：按 PNCI 百分位位於期刊所屬 PSC 類別的${share}`,
  zoneProvisional: '（暫定：類別內期刊數為 30–49 種）',
  share: { 1: '前 5%', 2: '前 5%–20%', 3: '前 20%–50%', 4: '後 50%' },
  status: {
    official: '正式', provisional: '暫定', insufficient_items: '資料不足', insufficient_category: '類別規模不足',
    incomplete_coverage: '引文覆蓋不完整', observation: '觀察期', not_available: '尚未排名',
  },
}

const REASON: Record<string, string> = {
  no_eligible_items: '引文視窗內無合格的可引文獻',
  citation_coverage_below_90: '取得到引文資料的合格文獻不足 90%',
  fewer_than_10_items: '合格的可引文獻少於 10 篇',
  no_pnci: '尚未計算 PNCI',
  no_rankable_category: '無高信心度 PSC 類別（多學科或暫定分類）',
  fewer_than_20_items: '合格的可引文獻少於 20 篇',
  fewer_than_2_publication_years: '合格文獻僅來自單一出版年份',
  category_below_20: '該 PSC 類別中可排名期刊少於 20 種',
}
const PQF: Record<PqfStatus, string> = { eligible: '符合條件', review_required: '需複核', insufficient_evidence: '證據不足', not_eligible: '不符合條件' }

export const panel: typeof en.panel = {
  notAvailable: '暫無',
  ajrTitle: 'AJR 評級：依據期刊生命週期給出的絕對評級，並非分區', rating: r => `評級 ${r}`,
  coreCollection: '核心合集', status: '狀態', certified: '符合條件，已認證', notCertified: '已收錄，未認證',
  pqfScore: 'PQF 得分', notAssessed: '未評估', eligibility: '資格', pqfStatus: s => (s ? PQF[s] : '未評估'),
  pqfDisclaimer: 'PQF 是資格與品質框架評估，並非引文排名指標，不決定引文分區或 POSI Zone。',
  pcsDisclaimer: 'PCS 是補充性引文指標，不決定 POSI 官方引文排名、引文百分位、引文分區或 POSI Zone。',
  quartileTooltip: badge.quartileTitle,
  devRating: '期刊發展評級', lifecycle: '生命週期', model: { Observation: '觀察期', 'AJR-E': '早期期刊評級', 'AJR-M': '成熟期刊評級' },
  months: n => `首次出版至今 ${n} 個月`,
  provisionalScore: '暫定分值：證據覆蓋率低於正式門檻值',
  observationModel: '觀察期', observation: '觀察期', ajrmNotYet: 'AJR-M：尚未評級', ajrmNot: 'AJR-M：未評級', notRated: '未評級', notYetRated: '尚未評級',
  rated: '評級日期', reRated: '核心合集期刊每月重新評級',
  citationPerformance: '引文表現', method: '方法', notComputed: '未計算',
  pcsNote: '補充指標，不決定排名、分區或 Zone', eligibleItems: '合格文獻數',
  coverage: c => `引文覆蓋率 ${c}`, pscRank: 'PSC 引文排名', percentile: '百分位', citationQuartile: '引文分區',
  noZoneProvisional: '暫定排名不劃定 Zone', noZoneSmall: '無 Zone：該類別已排名期刊少於 30 種',
  rankingStatus: '排名狀態', snapshot: '快照', notYetGenerated: '尚未生成', statusLabel: badge.status,
  reason: (r, items) => {
    if (!r) return null
    if ((r === 'fewer_than_20_items' || r === 'fewer_than_10_items') && typeof items === 'number' && Number.isFinite(items)) return `合格文獻 ${Math.round(items)} 篇`
    return REASON[r] ?? r.replace(/_/g, ' ')
  },
  day: d => (d && /^\d{4}-\d{2}-\d{2}$/.test(d) ? formatDate('zh-Hant', d) : null),
  month: d => (d && /^\d{4}-\d{2}-\d{2}$/.test(d) ? formatMonth('zh-Hant', d) : '尚未生成'),
  rankIn: (rank, cat) => <>{rank}（{cat}）</>,
  passed: '已依據 POSI 品質框架通過編輯審查。', listed: '已列入期刊目錄。認證須經申請。',
  apply: '申請認證', whatPqf: 'PQF 評估內容',
  autoPqf: (score, version) => <>自動預篩結果：{score}（{version}），並非入選決定。</>,
  pqfFramework: '資格評估框架，並非引文指標。', ajrLifecycle: 'AJR 生命週期評級', aboutAjr: '關於 AJR', ratedOn: d => ` · 評級於 ${d}`,
  provisionalScoreEnd: '。', citationRanking: '引文排名', rankingMethod: '排名方法',
  inCategory: (cat, p) => <>所屬類別：{cat} · 百分位 {p}</>,
  pnci: v => <>PNCI {v}</>, notAvailableLower: '暫無',
  itemsCount: n => `合格文獻 ${n} 篇`, itemsNA: '合格文獻數暫無', coverageShort: c => ` · 覆蓋率 ${c}`,
  snapshotLine: s => `快照：${s}`, notYetGeneratedLower: '尚未生成', stop: '。',
  categoryName: (id, name) => subjectName('zh-Hant', id, name),
}

export const pending: typeof en.pending = {
  title: '首個排名版本正在編制中',
  body: '依據 POSI-EVAL-1.0（PNCI-1.0）編制的首個引文排名版本，將在下一個資料週期依據篇級引文資料計算。在此之前，所有期刊均無排名、引文分區或 POSI Zone。',
  note: '此前基於 PCS 的分區（PCS-Q）已於 2026 年 9 月 28 日停用：PCS 僅為補充指標，不再決定任何排名、分區或 Zone。',
}
