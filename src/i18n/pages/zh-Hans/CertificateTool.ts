import type { text as en } from '../en/CertificateTool'

export const text: typeof en = {
  noDoi: '请至少输入一个 DOI。', tooMany: '每份证书最多包含 {max} 个 DOI，您输入了 {n} 个。',
  requester: '申请人姓名', requesterHelp: '将印在证书上，不包含在验证链接中。',
  affiliation: '所属机构', optional: '选填', purpose: '用途',
  dois: 'DOI', doisHint: '每行一个，最多 {max} 个', doisHelp: '可输入 DOI 链接，重复项会自动去除。',
  checking: '正在核查', submit: '核查并出具证书',
  submitNote: '每个 DOI 均会在 Crossref、DataCite、Zenodo、OpenAlex 与 POSI 索引中核查。Google Scholar 未提供 API，每条结果均附有 Google Scholar 检索链接，供人工核对。',
  results: '核查结果', indexedOf: '{total} 篇中 {n} 篇已收录',
  cols: { doi: 'DOI', publication: '文献', result: '结果' }, noMetadata: '无元数据',
  status: {
    indexed: '已被 POSI 收录',
    not_journal: '非期刊文献（图书、数据集、预印本等）',
    no_issn: '期刊论文，但注册记录未注明期刊 ISSN',
    not_found: '在 Crossref、DataCite、Zenodo 与 OpenAlex 中均未找到该 DOI',
    invalid: '不是有效的 DOI',
    error: '注册机构未响应，请重试。',
  },
  journalStatus: '期刊状态：{tier} · 来源 {via}', core: '核心合集', indexed: '已收录',
  none: '以上 DOI 均不是已收录的期刊文献，因此无法出具证书。POSI 收录在 Crossref 或 DataCite 注册、或被 OpenAlex 记录的期刊文献。',
  certificate: '证书', certificateNote: '证书统一使用英文，以确保在任何场合出示时内容一致；扫码打开的验证页面可切换为中文。',
  verify: '验证', preparing: '正在生成 PDF…', download: '下载 PDF',
  pdfError: '当前浏览器无法生成 PDF，请重试或换用其他浏览器。',
}
