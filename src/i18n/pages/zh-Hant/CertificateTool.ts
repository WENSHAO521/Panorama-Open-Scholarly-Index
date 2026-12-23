import type { text as en } from '../en/CertificateTool'

export const text: typeof en = {
  noDoi: '請至少輸入一個 DOI。', tooMany: '每份證書最多包含 {max} 個 DOI，您輸入了 {n} 個。',
  requester: '申請人姓名', requesterHelp: '將印在證書上，不包含在驗證連結中。',
  affiliation: '所屬機構', optional: '選填', purpose: '用途',
  dois: 'DOI', doisHint: '每行一個，最多 {max} 個', doisHelp: '可輸入 DOI 連結，重複項會自動去除。',
  checking: '正在查核', submit: '查核並出具證書',
  submitNote: '每個 DOI 均會在 Crossref、DataCite、Zenodo、OpenAlex 與 POSI 索引中查核。Google Scholar 未提供 API，每條結果均附有 Google Scholar 檢索連結，供人工核對。',
  results: '查核結果', indexedOf: '{total} 篇中 {n} 篇已收錄',
  cols: { doi: 'DOI', publication: '文獻', result: '結果' }, noMetadata: '無後設資料',
  status: {
    indexed: '已被 POSI 收錄',
    not_journal: '非期刊文獻（圖書、資料集、預印本等）',
    no_issn: '期刊論文，但註冊記錄未註明期刊 ISSN',
    not_found: '在 Crossref、DataCite、Zenodo 與 OpenAlex 中均未找到該 DOI',
    invalid: '不是有效的 DOI',
    error: '登記機構未回應，請重試。',
  },
  journalStatus: '期刊狀態：{tier} · 來源 {via}', core: '核心合集', indexed: '已收錄',
  none: '以上 DOI 均不是已收錄的期刊文獻，因此無法出具證書。POSI 收錄在 Crossref 或 DataCite 註冊、或被 OpenAlex 記錄的期刊文獻。',
  certificate: '證書', certificateNote: '證書統一使用英文，以確保在任何場合出示時內容一致；掃碼開啟的驗證頁面可切換為繁體中文。',
  verify: '驗證', preparing: '正在生成 PDF…', download: '下載 PDF',
  pdfError: '目前瀏覽器無法生成 PDF，請重試或換用其他瀏覽器。',
}
