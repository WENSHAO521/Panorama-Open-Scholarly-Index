import type { text as en } from '../en/CertificateVerifier'

export const text: typeof en = {
  verdict: {
    valid: { title: '证书有效', body: '证书未经改动，所列文献今天均仍被 POSI 收录。' },
    changed: { title: '证书真实，但收录状态已变化', body: '证书未经改动，但至少有一篇所列文献已不再被收录，详见下方各项。' },
    tampered: { title: '证书无效', body: '证书编号与其出具日期、数据快照和文献列表不符。证书已被改动，或链接不完整。' },
  },
  status: {
    indexed: '已被 POSI 收录',
    not_journal: '非期刊文献（图书、数据集、预印本等）',
    no_issn: '为期刊文章，但登记记录中没有期刊 ISSN',
    not_found: '在 Crossref、DataCite、Zenodo 和 OpenAlex 中均未找到该 DOI',
    invalid: '不是有效的 DOI',
    error: '登记机构未响应，请稍后重试。',
  },
  badAddress: '请粘贴印在二维码下方的完整验证地址。',
  address: '验证地址',
  addressHelp: '印在每份证书底部。扫描二维码打开的是同一地址。',
  verify: '验证',
  number: '证书编号', issued: '出具日期', snapshot: '数据快照', missing: '缺失',
  recheckedA: '（已按当前快照 ', recheckedB: ' 重新核查）',
  integrity: '内容完整性',
  integrityOk: '编号与日期、快照和文献列表相符', integrityBad: '编号与内容不符', checking: '核查中',
  publication: '文献', accession: '收录号', statusToday: '今日状态',
  journalStatus: '期刊状态：', core: '核心合集', indexed: '已收录', via: ' · 来源 ',
  footer: '验证时会根据证书内容重新计算证书编号，并在 Crossref、DataCite、Zenodo、OpenAlex 与当前 POSI 索引中逐一重新核查每篇文献。申请人姓名不在链接中，因此不予验证。',
  how: '证书说明', end: '。',
}
