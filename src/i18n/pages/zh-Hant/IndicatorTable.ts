import type { text as en } from '../en/IndicatorTable'

export const text: typeof en = {
  title: '指標詳情',
  lead: '以下為依據現行方法發布的年度數值。無法計算的數值標為未計算，不表示為零。',
  th: ['指標', '數值', '統計年度', '樣本', '已取得引文資料', '版本與資料日期'],
  names: { pnci: '學科標準化影響力，排名依據', pcs: '四年期引文得分，補充指標', pci: '引文影響力，僅限核心合集' },
  notComputed: '未計算', notStated: '未註明',
  published: y => `${y} 年文獻`, items: n => `${n} 篇`,
  reliability: {
    adequate: '樣本充足', limited: '樣本有限', illustrative: '僅供示意，n < 5', incomplete_coverage: '引文資料不完整',
  },
  note: '「已取得引文資料」指登記機構對這些文獻作出回應的比例，並非占全球全部引文的比例。資料日期不同的數值不宜直接比較。',
}
