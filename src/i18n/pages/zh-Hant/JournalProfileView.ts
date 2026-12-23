import type { text as en } from '../en/JournalProfileView'

export const text: typeof en = {
  noneTitle: '未選擇期刊', noneBody: '請從期刊目錄中開啟一種期刊，或按刊名、ISSN 檢索。',
  errorTitle: '無法載入該期刊', errorBody: '請檢查網路連線後重新整理頁面。',
  missingTitle: '未找到該期刊', missingBody: '沒有與「{key}」匹配的已收錄期刊。POSI 收錄 ISSN 已在 Crossref 註冊或由 OpenAlex 描述的期刊。',
  multidisciplinary: '多學科', since: '{y} 年至今', journals: '期刊',
  openAccess: '開放取用', publisherMissing: '未記錄出版商', alsoKnown: '又名：',
  browse: '瀏覽文獻', website: '期刊網站', record: 'POSI 記錄', certificate: '收錄證書',
  stats: { publications: '發文量', citations: '被引量', apc: 'APC', apcUsd: 'APC（美元）', none: '無', years: '出版年份' },
  subject: '學科', notClassified: '尚未分類',
  confidence: {
    high: '高信心度歸類', verified: '經學科編輯核實', medium: '暫定：文獻少於 50 篇', low: '暫定：無單一主導學科',
    multidisciplinary: '多學科期刊', unclassified: '尚未分類',
  },
  classA: '。分類依據期刊的 OpenAlex 主題，按照', psc: 'POSI 學科分類', classB: '確定。',
  topics: 'OpenAlex 主要主題（按文獻數）',
  coverage: '收錄情況',
  coverageCore: '已入選 POSI 核心合集：期刊已申請認證並通過 PQF 審查。',
  coverageIndexed: '依據登記機構後設資料被 POSI 收錄。期刊可申請核心合集認證。',
  sources: '資料來源：', apply: '申請認證',
  identifiers: '識別碼', crossrefDois: 'Crossref DOI 數', country: '國家/地區', society: '學會',
  evaluation: '評價', history: '排名歷史', zoneCertificate: 'POSI Zone 證書', how: '期刊評價方法',
  loading: '正在載入期刊', search: '檢索期刊', compare: '對比', appeal: '更正與申訴',
}
