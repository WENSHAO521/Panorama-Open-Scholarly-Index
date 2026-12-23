import type { text as en } from '../en/JournalProfileView'

export const text: typeof en = {
  noneTitle: '未选择期刊', noneBody: '请从期刊目录中打开一种期刊，或按刊名、ISSN 检索。',
  errorTitle: '无法加载该期刊', errorBody: '请检查网络连接后刷新页面。',
  missingTitle: '未找到该期刊', missingBody: '没有与“{key}”匹配的已收录期刊。POSI 收录 ISSN 已在 Crossref 注册或由 OpenAlex 描述的期刊。',
  multidisciplinary: '多学科', since: '{y} 年至今', journals: '期刊',
  openAccess: '开放获取', publisherMissing: '未记录出版商', alsoKnown: '又名：',
  browse: '浏览文献', website: '期刊网站', record: 'POSI 记录', certificate: '收录证书',
  stats: { publications: '发文量', citations: '被引量', apc: 'APC', apcUsd: 'APC（美元）', none: '无', years: '出版年份' },
  subject: '学科', notClassified: '尚未分类',
  confidence: {
    high: '高置信度归类', verified: '经学科编辑核实', medium: '暂定：文献少于 50 篇', low: '暂定：无单一主导学科',
    multidisciplinary: '多学科期刊', unclassified: '尚未分类',
  },
  classA: '。分类依据期刊的 OpenAlex 主题，按照', psc: 'POSI 学科分类', classB: '确定。',
  topics: 'OpenAlex 主要主题（按文献数）',
  coverage: '收录情况',
  coverageCore: '已入选 POSI 核心合集：期刊已申请认证并通过 PQF 评审。',
  coverageIndexed: '依据注册机构元数据被 POSI 收录。期刊可申请核心合集认证。',
  sources: '数据来源：', apply: '申请认证',
  identifiers: '标识符', crossrefDois: 'Crossref DOI 数', country: '国家/地区', society: '学会',
  evaluation: '评价', history: '排名历史', zoneCertificate: 'POSI Zone 证书', how: '期刊评价方法',
  loading: '正在加载期刊', search: '检索期刊', compare: '对比', appeal: '更正与申诉',
}
