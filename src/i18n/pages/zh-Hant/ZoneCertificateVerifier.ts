import type { text as en } from '../en/ZoneCertificateVerifier'

export const text: typeof en = {
  incomplete: '此驗證地址不完整。請掃描證書上的 QR 碼開啟，或複製印在QR 碼下方的完整地址。',
  loadError: '無法載入期刊記錄。請檢查網路連線後重新整理頁面。',
  validTitle: '證書有效',
  validBody: '證書編號與其出具日期及期刊在目前排名版本中的 Zone 相符。',
  mismatchTitle: '與目前排名不符',
  mismatchBody: '證書編號與期刊目前的 Zone 不符。可能是自出具之日起 Zone 已發生變化（引文排名每年 12 月發布新版），證書出具於已停用的基於 PCS 的 Zone 試行階段（2026 年 9 月 28 日之前），或證書已被改動。下方顯示期刊目前的 Zone；可在期刊概況頁面重新出具證書。',
  noJournal: '沒有已收錄期刊與此地址中的 ISSN 相符。',
  number: '證書編號', issued: '出具日期', journal: '期刊', zoneToday: '目前 Zone',
  share: { 1: '前 5%', 2: '前 5%–20%', 3: '前 20%–50%', 4: '後 50%' },
  inA: '，類別：', rank: '排名',
  noZone: '在目前引文排名版本中沒有正式 Zone',
  footer: '證書編號根據出具日期和期刊目前的 Zone 重新計算，因此只要 Zone 不變，無論期刊在 Zone 內的排名如何變動，證書都保持有效。',
  how: 'Zone 證書說明', end: '。',
}
