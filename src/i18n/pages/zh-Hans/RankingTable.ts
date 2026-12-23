import type { text as en } from '../en/RankingTable'

export const text: typeof en = {
  collection: '收录类型', all: '全部（{n}）', core: '核心合集（{n}）', indexed: '收录（{n}）',
  find: '查找期刊', findPlaceholder: '查找期刊、出版商或 ISSN',
  category: 'PSC 学科类别', allCategories: '全部 PSC 类别',
  quartile: '引文分区', allQuartiles: '全部引文分区',
  zone: 'POSI Zone', allZones: '全部 POSI Zone',
  ajr: 'AJR 评级', allAjr: '全部 AJR 评级', rating: '评级 {r}',
  lifecycle: '生命周期', allLifecycle: '全部生命周期阶段',
  lifecycles: { observation: '观察期', early_stage: 'AJR-E（创刊 12–59 个月）', mature: 'AJR-M（创刊 60 个月及以上）' },
  status: '排名状态', allStatus: '正式与暂定',
  cols: { rank: '名次', rankTitle: '在 PSC 类别内的名次', journal: '期刊', pnciTitle: 'POSI 标准化引文指标（PNCI-1.0），即排名指标', percentile: '百分位', quartile: '引文分区', zone: 'POSI Zone', ajr: 'AJR', status: '状态' },
  coreCollection: '核心合集', sep: '，',
  none: '没有符合筛选条件的排名期刊。',
  pagination: '分页', previous: '上一页', next: '下一页', page: '第 {page} 页，共 {pages} 页',
}
