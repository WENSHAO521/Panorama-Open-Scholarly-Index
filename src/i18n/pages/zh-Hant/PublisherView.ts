import type { text as en } from '../en/PublisherView'

export const text: typeof en = {
  publishers: '出版商', download: '下載 JSON',
  lead1: '種收錄期刊在 Crossref 或 OpenAlex 以此出版商名稱註冊', leadN: '種收錄期刊在 Crossref 或 OpenAlex 以此出版商名稱註冊',
  mainly: '，主要分佈在{countries}', end: '。', listSep: '、',
  stats: { indexed: '收錄期刊', core: '核心合集', certified: '經 POSI 認證', noneCertified: '暫無認證期刊', oa: '開放取用', oaNote: '{n} 種期刊', doaj: '已收錄於 DOAJ', works: '發文量', worksNote: 'OpenAlex 作品或 Crossref DOI', countries: '國家/地區' },
  alsoAs: '該出版商也以下列名稱註冊：', and: '、', noMerge: '。POSI 按註冊名稱展示出版商，不作合併。',
  subjects: '學科', notClassified: '{n} 種尚未分類', noSubjects: '該出版商的期刊暫無學科資訊。',
  countries: '國家/地區', noCountries: '該出版商的期刊均未登記國家/地區。', more: '另有 {n} 個',
  journals: '期刊', filter: '篩選期刊', placeholder: '按刊名或 ISSN 篩選', show: '顯示',
  scope: { all: '全部期刊', core: '僅核心合集', oa: '僅開放取用', doaj: '僅 DOAJ 收錄' },
  sort: '排序', mostWorks: '發文量最多', titleAz: '刊名 A–Z', of: ' / 共 {n} 種期刊', loadingFull: '，正在載入完整清單',
  cols: { journal: '期刊', issn: 'ISSN', subject: '學科', oa: '開放取用', works: '發文量' },
  core: '核心合集', unclassified: '尚未分類', yesDoaj: '是，已收錄於 DOAJ', yes: '是', no: '否', none: '沒有符合篩選條件的期刊。',
  pagination: '分頁', previous: '上一頁', next: '下一頁', page: '第 {page} 頁，共 {pages} 頁',
  variantBasis: '變體按規範化註冊名稱分組（去除法律形式與標點），只是名稱匹配，不是已核實的身分。',
  identifiers: '標準識別碼', identifiersNote: 'POSI 未記錄該出版商的已核實識別碼。以下候選按名稱在 OpenAlex 出版商註冊庫（以 ROR 與 Wikidata 為據）中匹配，未合併進 POSI 記錄——使用前請核對匹配依據。',
  idLoading: '正在尋找識別碼候選…', idError: 'OpenAlex 未回應，識別碼候選為未知，不等於不存在。',
  idNone: 'OpenAlex 註冊庫中沒有名稱相近的候選出版商。',
  match: { 'exact-name': '規範化名稱完全匹配', 'alternate-name': '匹配其記錄的別名', 'similar-name': '僅名稱相近' },
  idWorks: '{n} 篇作品', idSources: '{n} 個來源',
}
