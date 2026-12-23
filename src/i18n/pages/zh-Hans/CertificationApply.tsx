import type { text as en } from '../en/CertificationApply'

export const text: typeof en = {
  label: {
    title: '期刊名称', issn: 'ISSN（印刷版或电子版）', publisher: '出版商', website: '期刊网站', contact: '联系邮箱',
    prefix: 'Crossref DOI 前缀', board: '编委会页面', review: '同行评审政策页面', fees: 'APC 或收费信息页面',
    license: '开放获取或许可政策页面', ethics: '出版伦理与更正政策页面',
  },
  help: {
    title: '', issn: '用于在申请前确认期刊已被收录。', publisher: '', website: '', contact: '评审报告将发送至此邮箱。',
    prefix: '例如 10.12345。', board: '', review: '', fees: '', license: '', ethics: '',
  },
  optional: '（选填）', check: '核查', checking: '核查中',
  badIssn: '请输入格式如 1234-5678 的 ISSN。', required: '必填项。',
  badUrl: '请输入以 https:// 开头的完整网址', badEmail: '请输入有效的电子邮箱地址。',
  found: (via: string, name: string) => <>已通过 {via} 收录，名称为“{name}”</>,
  missing: '在 Crossref 与 OpenAlex 中均未找到。请先在 Crossref 注册 DOI；期刊须先被收录，方可申请认证。',
  prepare: '生成申请', openMail: '在邮件应用中打开',
  ready: '您的邮件应用将打开一封发往 {to} 的申请邮件（英文）。请核对内容后发送。',
  notSent: '在您于自己的邮件应用中点击发送之前，不会发送任何内容。',
}
