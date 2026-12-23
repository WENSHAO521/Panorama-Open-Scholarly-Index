import type { text as en } from '../en/IndexChecks'

export const text: typeof en = {
  title: '查核其他索引', listName: 'Scopus 來源清單', searchIssn: '在 Scopus 中檢索 ISSN', copyIssn: '複製 ISSN', copied: '已複製', copy: '複製',
  inPubmed: (id: React.ReactNode) => <>已列入 PubMed 期刊清單，NLM ID {id}。其 NLM Catalog 頁面註明 MEDLINE 收錄狀態。</>,
  notPubmed: 'PubMed 期刊清單中未找到',
  note: '將開啟 Clarivate 的 Master Journal List、Scopus 與 NLM Catalog。POSI 獨立於這三者；Scopus 與 PubMed 的狀態以 Elsevier 和 NLM 公布的期刊清單為準。',
  sep: '，', latest: '最新版',
  scopus: {
    none: 'Scopus 來源清單中未找到（該清單並未涵蓋 Scopus 的全部刊物）',
    a: (d: string | number | null) => `Scopus 在收${d ? `，收錄始於 ${d}` : ''}`,
    i: (d: string | number | null) => `Scopus 已停止更新${d ? `，收錄截至 ${d}` : ''}`,
    x: (d: string | number | null) => `已被 Scopus 剔除${d ? `（${d}）` : ''}`,
    c: (d: string | number | null) => `已被 Scopus 接收，正在收錄${d ? `（接收於 ${d}）` : ''}`,
  },
}
