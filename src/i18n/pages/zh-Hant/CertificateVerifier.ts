import type { text as en } from '../en/CertificateVerifier'

export const text: typeof en = {
  verdict: {
    valid: { title: '證書有效', body: '證書未經改動，所列文獻今天均仍被 POSI 收錄。' },
    changed: { title: '證書真實，但收錄狀態已變化', body: '證書未經改動，但至少有一篇所列文獻已不再被收錄，詳見下方各項。' },
    tampered: { title: '證書無效', body: '證書編號與其出具日期、資料快照和文獻清單不符。證書已被改動，或連結不完整。' },
  },
  status: {
    indexed: '已被 POSI 收錄',
    not_journal: '非期刊文獻（圖書、資料集、預印本等）',
    no_issn: '為期刊文章，但登記記錄中沒有期刊 ISSN',
    not_found: '在 Crossref、DataCite、Zenodo 和 OpenAlex 中均未找到該 DOI',
    invalid: '不是有效的 DOI',
    error: '登記機構未回應，請稍後重試。',
  },
  badAddress: '請貼上印在QR 碼下方的完整驗證地址。',
  address: '驗證地址',
  addressHelp: '印在每份證書底部。掃描QR 碼開啟的是同一地址。',
  verify: '驗證',
  number: '證書編號', issued: '出具日期', snapshot: '資料快照', missing: '缺失',
  recheckedA: '（已按目前快照 ', recheckedB: ' 重新查核）',
  integrity: '內容完整性',
  integrityOk: '編號與日期、快照和文獻清單相符', integrityBad: '編號與內容不符', checking: '查核中',
  publication: '文獻', accession: '收錄號', statusToday: '今日狀態',
  journalStatus: '期刊狀態：', core: '核心合集', indexed: '已收錄', via: ' · 來源 ',
  footer: '驗證時會根據證書內容重新計算證書編號，並在 Crossref、DataCite、Zenodo、OpenAlex 與目前 POSI 索引中逐一重新查核每篇文獻。申請人姓名不在連結中，因此不予驗證。',
  how: '證書說明', end: '。',
}
