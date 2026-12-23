import type { text as en } from '../en/RankingTable'

export const text: typeof en = {
  collection: '收錄類型', all: '全部（{n}）', core: '核心合集（{n}）', indexed: '收錄（{n}）',
  find: '尋找期刊', findPlaceholder: '尋找期刊、出版商或 ISSN',
  category: 'PSC 學科類別', allCategories: '全部 PSC 類別',
  quartile: '引文分區', allQuartiles: '全部引文分區',
  zone: 'POSI Zone', allZones: '全部 POSI Zone',
  ajr: 'AJR 評級', allAjr: '全部 AJR 評級', rating: '評級 {r}',
  lifecycle: '生命週期', allLifecycle: '全部生命週期階段',
  lifecycles: { observation: '觀察期', early_stage: 'AJR-E（創刊 12–59 個月）', mature: 'AJR-M（創刊 60 個月及以上）' },
  status: '排名狀態', allStatus: '正式與暫定',
  cols: { rank: '名次', rankTitle: '在 PSC 類別內的名次', journal: '期刊', pnciTitle: 'POSI 標準化引文指標（PNCI-1.0），即排名指標', percentile: '百分位', quartile: '引文分區', zone: 'POSI Zone', ajr: 'AJR', status: '狀態' },
  coreCollection: '核心合集', sep: '，',
  none: '沒有符合篩選條件的排名期刊。',
  pagination: '分頁', previous: '上一頁', next: '下一頁', page: '第 {page} 頁，共 {pages} 頁',
}
