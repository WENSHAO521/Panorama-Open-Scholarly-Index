import type { text as en } from '../en/SubjectsView'

export const text: typeof en = {
  title: '学科类别',
  description: 'POSI 学科分类体系（PSC）：6 个学科大类、42 个学科类别，并列出各类别的收录期刊数与参与排名期刊数。',
  journals: '期刊',
  lead: 'POSI 学科分类体系（PSC）{version} 参照经济合作与发展组织（OECD）的研究与发展领域分类（FORD），将期刊划分为 {domains} 个学科大类和 {cats} 个学科类别。期刊在各自类别内参与排名。期刊的归类方法详见',
  methodology: '评价方法',
  leadEnd: '。',
  cols: { code: '代码', category: '学科类别', indexed: '收录期刊', ranked: '参与排名', core: '核心合集' },
  rankings: '排名',
  other: '其他分组',
  multi: '多学科',
  multiNote: '刊载内容横跨多个学科大类的综合性期刊。此类期刊在全部期刊范围内排名，不按类别排名。',
  unclassified: '尚未分类',
  unclassifiedNote: '暂无学科信息的期刊，通常仅在 Crossref 注册。',
}
