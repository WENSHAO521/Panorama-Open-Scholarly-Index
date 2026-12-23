import type { text as en } from '../en/PublisherBrowser'

export const text: typeof en = {
  filter: '篩選出版商', placeholder: '按出版商名稱篩選', sort: '排序',
  sorts: { journals: '期刊數從多到少', works: '文獻數從多到少', oa: '開放取用比例從高到低', name: '名稱（A–Z）' },
  count: '家出版商', loading: '，正在載入完整清單',
  cols: { publisher: '出版商', journals: '期刊數', core: '核心合集', oa: '開放取用', doaj: 'DOAJ 收錄', works: '文獻數' },
  none: '沒有與該名稱匹配的出版商。',
  pagination: '分頁', previous: '上一頁', next: '下一頁', page: '第 {page} 頁，共 {pages} 頁',
}
