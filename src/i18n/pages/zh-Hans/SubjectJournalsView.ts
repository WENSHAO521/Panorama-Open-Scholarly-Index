import type { text as en } from '../en/SubjectJournalsView'

export const text: typeof en = {
  metaTitle: '{name}期刊',
  metaDescription: 'POSI 收录的全部{name}期刊。',
  journals: '期刊',
  multi: '多学科',
  unclassified: '尚未分类',
  rankings: '本类别排名',
  count: '收录期刊 {n} 种',
  core: '，其中 {n} 种入选核心合集',
  end: '。',
  unclassifiedNote: '这些期刊尚无学科信息，通常是因为它们已在 Crossref 注册，但尚未被 OpenAlex 描述。',
  multiNote: '刊载内容横跨多个领域的综合性期刊，例如 Science、Nature 和 The Lancet。此类期刊不在单一学科类别内排名。',
  domain: '所属学科大类：{domain}。',
}
