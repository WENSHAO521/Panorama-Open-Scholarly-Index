import type { text as en } from '../en/IndicatorTable'

export const text: typeof en = {
  title: '指标详情',
  lead: '以下为依据现行方法发布的年度数值。无法计算的数值标为未计算，不表示为零。',
  th: ['指标', '数值', '统计年度', '样本', '已取得引文数据', '版本与数据日期'],
  names: { pnci: '学科标准化影响力，排名依据', pcs: '四年期引文得分，补充指标', pci: '引文影响力，仅限核心合集' },
  notComputed: '未计算', notStated: '未注明',
  published: y => `${y} 年文献`, items: n => `${n} 篇`,
  reliability: {
    adequate: '样本充足', limited: '样本有限', illustrative: '仅供示意，n < 5', incomplete_coverage: '引文数据不完整',
  },
  note: '“已取得引文数据”指登记机构对这些文献作出回应的比例，并非占全球全部引文的比例。数据日期不同的数值不宜直接比较。',
}
