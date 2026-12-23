import type { text as en } from '../en/JournalCompareView'

export const text: typeof en = {
  title: '期刊对比',
  intro: '按 ISSN 最多添加四种期刊。破折号表示 POSI 未记录该期刊的此项数值，不等于零。比较分数前请先看指标年份与排名状态两行：不同年度与状态不可直接等同。',
  add: '按 ISSN 添加', addBtn: '添加', remove: '移除', loading: '加载中…',
  notFound: '索引中未找到', empty: '尚未选择期刊。可在期刊页选择「对比」，或在上方输入 ISSN 添加。',
  rows: {
    publisher: '出版商', country: '国家/地区', subject: '学科类别', oa: '开放获取', doaj: 'DOAJ',
    years: '出版年份', works: '发文量', citations: '被引量', hIndex: 'h 指数', apc: 'APC',
    pqf: 'PQF', ajr: 'AJR 评级', pci: 'PCI', pnci: 'PNCI', pcs: 'PCS', quartile: '引文四分位',
    zone: 'POSI Zone', rank: '学科内引文排名', percentile: '引文百分位',
    coverage: '引文覆盖率', metricYear: '指标年份', snapshot: '排名快照日期', rankingStatus: '排名状态',
  },
  values: {
    OA: '开放获取', 'Not OA': '非开放获取', Listed: '已收录', 'Not listed': '未收录', None: '无',
    official: '正式', provisional: '暂定', insufficient_items: '数据不足', insufficient_category: '类别规模不足',
    incomplete_coverage: '引文覆盖不完整', observation: '观察期', not_available: '尚未排名', not_assigned: '未分配',
  },
}
