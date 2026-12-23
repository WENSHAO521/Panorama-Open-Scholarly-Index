import type { text as en } from '../en/CertificationView'

export const text: typeof en = {
  title: '申請期刊認證', crumb: '期刊認證',
  description: '凡在 Crossref 註冊 DOI 或在 OpenAlex 有記錄的期刊均已被 POSI 收錄。期刊須申請認證方可進入核心合集。',
  lead: '凡在 Crossref 註冊 DOI 或在 OpenAlex 有記錄的期刊，均已被 POSI 收錄。認證為其後一階段：一項基於證據的審查，通過者獲准進入核心合集（目前共收錄 {n} 種期刊）。申請不收取任何費用。',
  indexed: '已收錄', indexedNote: '自動收錄，無需申請',
  indexedItems: [
    '可檢索的期刊頁面與文獻',
    '引文資料達到最低要求時進入引文排名（適用於所有期刊的同一規則）',
    '作者可申請收錄證書',
  ],
  core: '核心合集', coreNote: '經 PQF 審查後認證',
  coreItems: [
    '享有「已收錄」層級的全部權益',
    '經編輯整理的 POSI 記錄，公開審查證據與 PQF 報告',
    '在排名、文獻與證書中標註為核心合集',
    '為期刊頒發認證證書',
  ],
  eligibility: '申請條件',
  eligible: [
    '已收錄：在 Crossref 註冊了 DOI，或在 OpenAlex 有來源記錄',
    '正常出版，並有公開的期刊網站',
    '同儕審查流程有公開說明',
    '公布編委會名單，成員所屬機構可核實',
    '公開收費資訊，或明確聲明不收費。任何商業模式經公開披露即可接受',
    '出版倫理、更正與撤稿政策公開',
  ],
  notEligibleTitle: '不符合條件',
  notEligible: [
    '已停刊或不再出版的期刊',
    '編委會未公開或無法核實',
    '虛假聲稱被 DOAJ、Scopus、Web of Science 或 PubMed 收錄',
  ],
  evaluated: '審查內容', fullMethod: '完整方法', factor: 'PQF 指標', points: '分值', total: '合計',
  pqf: ['期刊透明度', '後設資料品質', '編輯治理', '技術可發現性', '引文可見度', '研究誠信'],
  reassess: '認證每年複評一次。期刊在作出有書面記錄的改進後，可申請提前複評。',
  process: '流程',
  steps: [
    { verb: '提交申請', time: '當天', body: '透過下方表格提交申請，並附上期刊各項公開政策頁面的連結。' },
    { verb: '確認受理', time: '2–3 個工作日', body: 'POSI 確認收到申請，並核實期刊已被收錄且符合申請條件。' },
    { verb: '審查', time: '10–15 個工作日', body: '依據公開證據逐項查核 PQF 各項標準，必要時 POSI 將要求期刊補充說明。' },
    { verb: '決定', time: '3–5 個工作日', body: '無論結果如何，期刊均將收到審查決定以及逐項標準的證據報告。' },
  ],
  application: '申請表',
}
