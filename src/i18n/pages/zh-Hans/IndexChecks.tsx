import type { text as en } from '../en/IndexChecks'

export const text: typeof en = {
  title: '核查其他索引', listName: 'Scopus 来源列表', searchIssn: '在 Scopus 中检索 ISSN', copyIssn: '复制 ISSN', copied: '已复制', copy: '复制',
  inPubmed: (id: React.ReactNode) => <>已列入 PubMed 期刊列表，NLM ID {id}。其 NLM Catalog 页面注明 MEDLINE 收录状态。</>,
  notPubmed: 'PubMed 期刊列表中未找到',
  note: '将打开 Clarivate 的 Master Journal List、Scopus 与 NLM Catalog。POSI 独立于这三者；Scopus 与 PubMed 的状态以 Elsevier 和 NLM 公布的期刊列表为准。',
  sep: '，', latest: '最新版',
  scopus: {
    none: 'Scopus 来源列表中未找到（该列表并未涵盖 Scopus 的全部刊物）',
    a: (d: string | number | null) => `Scopus 在收${d ? `，收录始于 ${d}` : ''}`,
    i: (d: string | number | null) => `Scopus 已停止更新${d ? `，收录截至 ${d}` : ''}`,
    x: (d: string | number | null) => `已被 Scopus 剔除${d ? `（${d}）` : ''}`,
    c: (d: string | number | null) => `已被 Scopus 接收，正在收录${d ? `（接收于 ${d}）` : ''}`,
  },
}
