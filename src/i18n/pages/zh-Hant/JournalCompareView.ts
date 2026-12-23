import type { text as en } from '../en/JournalCompareView'

export const text: typeof en = {
  title: '期刊對比',
  intro: '按 ISSN 最多新增四種期刊。破折號表示 POSI 未記錄該期刊的此項數值，不等於零。比較分數前請先看指標年份與排名狀態兩行：不同年度與狀態不可直接等同。',
  add: '按 ISSN 新增', addBtn: '新增', remove: '移除', loading: '載入中…',
  notFound: '索引中未找到', empty: '尚未選擇期刊。可在期刊頁選擇「對比」，或在上方輸入 ISSN 新增。',
  rows: {
    publisher: '出版商', country: '國家/地區', subject: '學科類別', oa: '開放取用', doaj: 'DOAJ',
    years: '出版年份', works: '發文量', citations: '被引量', hIndex: 'h 指數', apc: 'APC',
    pqf: 'PQF', ajr: 'AJR 評級', pci: 'PCI', pnci: 'PNCI', pcs: 'PCS', quartile: '引文四分位',
    zone: 'POSI Zone', rank: '學科內引文排名', percentile: '引文百分位',
    coverage: '引文覆蓋率', metricYear: '指標年份', snapshot: '排名快照日期', rankingStatus: '排名狀態',
  },
  values: {
    OA: '開放取用', 'Not OA': '非開放取用', Listed: '已收錄', 'Not listed': '未收錄', None: '無',
    official: '正式', provisional: '暫定', insufficient_items: '資料不足', insufficient_category: '類別規模不足',
    incomplete_coverage: '引文覆蓋不完整', observation: '觀察期', not_available: '尚未排名', not_assigned: '未分配',
  },
}
