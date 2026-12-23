import type { text as en } from '../en/CertificationView'

export const text: typeof en = {
  title: '申请期刊认证', crumb: '期刊认证',
  description: '凡在 Crossref 注册 DOI 或在 OpenAlex 有记录的期刊均已被 POSI 收录。期刊须申请认证方可进入核心合集。',
  lead: '凡在 Crossref 注册 DOI 或在 OpenAlex 有记录的期刊，均已被 POSI 收录。认证为其后一阶段：一项基于证据的评审，通过者获准进入核心合集（目前共收录 {n} 种期刊）。申请不收取任何费用。',
  indexed: '已收录', indexedNote: '自动收录，无需申请',
  indexedItems: [
    '可检索的期刊页面与文献',
    '引文数据达到最低要求时进入引文排名（适用于所有期刊的同一规则）',
    '作者可申请收录证书',
  ],
  core: '核心合集', coreNote: '经 PQF 评审后认证',
  coreItems: [
    '享有“已收录”层级的全部权益',
    '经编辑整理的 POSI 记录，公开评审证据与 PQF 报告',
    '在排名、文献与证书中标注为核心合集',
    '为期刊颁发认证证书',
  ],
  eligibility: '申请条件',
  eligible: [
    '已收录：在 Crossref 注册了 DOI，或在 OpenAlex 有来源记录',
    '正常出版，并有公开的期刊网站',
    '同行评审流程有公开说明',
    '公布编委会名单，成员所属机构可核实',
    '公开收费信息，或明确声明不收费。任何商业模式经公开披露即可接受',
    '出版伦理、更正与撤稿政策公开',
  ],
  notEligibleTitle: '不符合条件',
  notEligible: [
    '已停刊或不再出版的期刊',
    '编委会未公开或无法核实',
    '虚假声称被 DOAJ、Scopus、Web of Science 或 PubMed 收录',
  ],
  evaluated: '评审内容', fullMethod: '完整方法', factor: 'PQF 指标', points: '分值', total: '合计',
  pqf: ['期刊透明度', '元数据质量', '编辑治理', '技术可发现性', '引文可见度', '科研诚信'],
  reassess: '认证每年复评一次。期刊在作出有书面记录的改进后，可申请提前复评。',
  process: '流程',
  steps: [
    { verb: '提交申请', time: '当天', body: '通过下方表格提交申请，并附上期刊各项公开政策页面的链接。' },
    { verb: '确认受理', time: '2–3 个工作日', body: 'POSI 确认收到申请，并核实期刊已被收录且符合申请条件。' },
    { verb: '评审', time: '10–15 个工作日', body: '依据公开证据逐项核查 PQF 各项标准，必要时 POSI 将要求期刊补充说明。' },
    { verb: '决定', time: '3–5 个工作日', body: '无论结果如何，期刊均将收到评审决定以及逐项标准的证据报告。' },
  ],
  application: '申请表',
}
