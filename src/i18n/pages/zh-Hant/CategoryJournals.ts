import type { text as en } from '../en/CategoryJournals'

export const text: typeof en = {
  byLetter: '按首字母', filter: '篩選期刊', placeholder: '按刊名、出版商或 ISSN 篩選',
  oa: '開放取用', doaj: '已收錄於 DOAJ', coreOnly: '僅核心合集', sort: '排序', mostWorks: '發文量最多', titleAz: '刊名 A–Z',
  count: ' 種期刊', startingWith: '（首字母 {letter}）', digit: '數字或符號', ofTotal: '，本類別共 {total} 種',
  loadFailed: '期刊清單未能載入。', loading: '正在載入期刊',
  cols: { journal: '期刊', issn: 'ISSN', country: '國家/地區', works: '發文量', access: '取用方式', status: '狀態' },
  core: '核心合集', indexed: '已收錄', none: '沒有符合篩選條件的期刊。',
  pagination: '分頁', previous: '上一頁', next: '下一頁', page: '第 {page} 頁，共 {pages} 頁',
}
