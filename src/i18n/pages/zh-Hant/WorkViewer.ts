import { FIELD_ZH_HANT, OA_STATUS_ZH_HANT } from '@/i18n/openalex-zh-Hant'
import { PUBLICATION_TYPE_ZH_HANT } from '@/i18n/openalex-zh-Hant'
import type { text as en } from '../en/WorkViewer'

export const text: typeof en = {
  loading: '正在載入文獻', notFoundTitle: '未找到該文獻', errorTitle: '無法載入該文獻',
  noId: '該網址未指定文獻。',
  notFoundBody: '在 OpenAlex、Crossref、DataCite 和 Zenodo 中均未找到「{id}」。',
  errorBody: 'OpenAlex、Crossref、DataCite 和 Zenodo 均未回應。這通常會在一分鐘內恢復，請重新整理頁面重試。',
  search: '檢索文獻', breadcrumb: '導覽路徑', publications: '文獻',
  openAccess: '開放取用（{status}）', retracted: '已撤稿', untitled: '無題名',
  publisherPage: '出版商頁面', scholar: '在Google 學術搜尋中尋找', fullText: '全文', abstract: '摘要', noAbstract: '該文獻暫無摘要。',
  keywords: '關鍵詞', cite: '引用', citeFormat: '引文格式', footnote: '腳註', inText: '文內引注', shortNote: '簡注',
  copy: '複製', download: '下載', moreStyles: 'MLA、Chicago 與 GB/T',
  publishedIn: '發表於', noSource: '未記錄來源', volume: '卷', issue: '期', pages: '頁碼', license: '授權條款',
  moreFromSource: '該來源的更多文獻', inPosi: 'POSI 收錄情況', indexed: '已收錄',
  inCore: '發表於核心合集期刊。', inIndexed: '發表於收錄期刊。', eligible: '可申請收錄證書。',
  issueCertificate: '開具證書', notJournal: '並非期刊文獻，因此不予認證。',
  citations: '被引次數', references: '參考文獻', topic: '主題：{topic}{field}。資料來源：OpenAlex，CC0。',
  types: PUBLICATION_TYPE_ZH_HANT,
  oaStatus: OA_STATUS_ZH_HANT, fields: FIELD_ZH_HANT,
}
