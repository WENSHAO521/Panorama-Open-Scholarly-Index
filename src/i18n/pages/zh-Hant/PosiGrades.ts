import type { text as en } from '../en/PosiGrades'

export const text: typeof en = {
  core: '核心合集', coreTitle: '核心合集：經 PQF 編輯審查認證',
  indexed: '已收錄', indexedTitle: '依據登記機構後設資料收錄，未經認證',
  ajrTitle: 'AJR 評級：期刊生命週期絕對評級，A+ 至 D',
  provisional: '暫定', provisionalTitle: '暫定。',
  cqUnranked: 'C-Q 未排名', cqUnrankedTitle: '引文分區：尚未排名',
  zone: 'Zone', zoneTitle: 'POSI Zone {zone}：按 PNCI 百分位位於其 PSC 類別的{share}', zoneProvisional: '（暫定）',
  zoneUnassigned: 'Zone 未劃定', zoneUnassignedTitle: 'POSI Zone：尚未劃定',
  label: 'POSI 等級：{list}。檢視如何解讀 POSI 等級', own: 'POSI 自有等級', sep: '，',
  quartileTitle: 'POSI 引文分區，依據期刊在其 PSC 類別內的 PNCI 百分位劃定。',
  share: { 1: '前 5%', 2: '前 5%–20%', 3: '前 20%–50%', 4: '後 50%' },
}
