import type { text as en } from '../en/RecordView'

export const text: typeof en = {
  illustrative: '仅供示意，n < 5', limited: '样本有限', adequate: '样本充足',
  notRecorded: '未记录：', listSep: '、', notComputed: '未计算', how: '计算方法',
  journals: '期刊', website: '期刊网站', publications: '文献', json: '记录 JSON',
  discoveredA: '该期刊已被收录，但未经认证。此记录由 POSI 依据开放注册机构的数据建立，尚未经过审阅，请将各字段视为',
  needsCheck: '待核查', discoveredB: '。该期刊可', apply: '申请认证', end: '。',
  evaluation: '评价状态', figures: '引文与发文',
  pci: '引文影响力（PCI）', citable: n => `可引文献 ${n} 篇`, pcs: '引文得分（PCS）', supplementary: '补充指标',
  items: n => `${n} 篇`, articles: '文章数', subject: '学科', notClassified: '尚未分类', confidence: c => ` · 置信度：${({ high: '高', medium: '中', low: '低', verified: '已核实' } as Record<string, string>)[c] ?? c}`,
  openalexStats: (citedness, h, date) => <>OpenAlex 来源统计（注册机构数值，并非 POSI 指标）：两年平均被引率{' '}{citedness}，h 指数{' '}{h}，获取于 {date}。</>,
  more: '该期刊的更多服务', certificate: '收录证书', history: '排名历史', details: '记录详情',
  identity: '基本信息', declared: '出版方自述',
  declaredIntro: '由期刊自行陈述。POSI 将其记为自述信息，不作为测量结果呈现。',
  noApc: '不收取 APC', apcStated: (link, date) => <>依据{link}的说明，核查于 {date}</>, apcLink: '期刊网站',
  observed: '注册机构数值与计算值', unknown: '未知', yes: '是', no: '否',
  pqf: 'PQF 分项指标', pqfFactors: ['期刊透明度', '元数据质量', '编辑治理', '技术可发现性', '引文可见度', '科研诚信'],
  cite: '引用本记录', verification: '核验状态：', freshness: '时效：', updated: d => `更新于 ${d}。`, unknownDate: '未知',
  howStates: '状态的判定方法',
}
