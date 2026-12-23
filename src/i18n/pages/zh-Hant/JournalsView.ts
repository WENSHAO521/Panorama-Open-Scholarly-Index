import type { text as en } from '../en/JournalsView'

export const text: typeof en = {
  title: '期刊',
  description: 'Panorama Open Scholarly Index 收錄的全部期刊，按學科類別組織，標註開放取用與 DOAJ 收錄狀態及核心合集期刊。',
  lead: '共收錄 {n} 種期刊，按學科類別組織。可按題名、出版商或 ISSN 檢索，也可開啟某一類別瀏覽、篩選和下載其期刊。',
  stats: { indexed: '收錄期刊', core: '核心合集', oa: '開放取用', subjects: '學科類別' },
  bySubject: '按學科瀏覽',
  unclassifiedTitle: '{n} 種期刊尚未分類。',
  unclassifiedBody: '這些期刊與其他期刊一樣已被收錄且可檢索，但暫無學科資訊，通常是因為它們僅在 Crossref 註冊、尚未被 OpenAlex 描述。可在上方檢索，或按字母順序瀏覽。',
  az: '按字母瀏覽',
}
