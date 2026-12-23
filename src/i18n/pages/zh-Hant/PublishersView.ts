import type { text as en } from '../en/PublishersView'

export const text: typeof en = {
  title: '出版商',
  description: '在 POSI 中有收錄期刊的全部出版商，資料來自 Crossref 與 OpenAlex，列出期刊數、開放取用比例與文獻數。',
  lead: '共 {n} 家出版商，涉及 {journals} 種收錄期刊，',
  global: '依據各期刊在 Crossref 與 OpenAlex 註冊的出版商名稱彙總。',
  curated: '依據各編輯審核記錄中的出版商名稱彙總（本次建置未能取得全球期刊目錄）。',
  names: '名稱按註冊原樣顯示，不合併不同拼寫。可下載 ',
  tail: ' 格式資料，或開啟出版商頁面檢視其學科、國家和地區以及在 POSI 中的全部期刊。',
}
