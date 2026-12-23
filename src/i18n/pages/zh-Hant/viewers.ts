import type { ViewerMeta } from '@/i18n/viewer-meta'

export const viewers: ViewerMeta = {
  compare: {
    title: '期刊對比',
    description: '並列比較最多四種期刊在 POSI 中記錄的資訊、指標與引文排名。',
  },
  institutions: {
    title: '機構',
    description: '在研究機構註冊庫（ROR）中檢索研究機構，附持久 ROR ID。',
  },
  publisher: {
    title: '出版商',
    description: '在 POSI 中有收錄期刊的出版商，由公開資料分片在瀏覽器中生成。',
  },
  status: {
    title: '服務狀態',
    description: '即時檢查 POSI 資料層與本站從瀏覽器呼叫的學術服務，並列出本建置的資料快照與評級發布。',
  },
  work: {
    title: '文獻',
    description: '文獻詳情：作者、摘要、期刊、引用次數與現成的引文格式。',
  },
  workspace: {
    title: '研究工作區',
    description: '本機優先的研究工作區：儲存的文獻、標籤、筆記、儲存的檢索與檢索歷史，只存放在您的瀏覽器（IndexedDB）中，支援 BibTeX、RIS 與 CSL-JSON 匯入匯出。',
  },
}
