import type { text as en } from '../en/CategoryJournals'

export const text: typeof en = {
  byLetter: '按首字母', filter: '筛选期刊', placeholder: '按刊名、出版商或 ISSN 筛选',
  oa: '开放获取', doaj: '已收录于 DOAJ', coreOnly: '仅核心合集', sort: '排序', mostWorks: '发文量最多', titleAz: '刊名 A–Z',
  count: ' 种期刊', startingWith: '（首字母 {letter}）', digit: '数字或符号', ofTotal: '，本类别共 {total} 种',
  loadFailed: '期刊列表未能加载。', loading: '正在加载期刊',
  cols: { journal: '期刊', issn: 'ISSN', country: '国家/地区', works: '发文量', access: '获取方式', status: '状态' },
  core: '核心合集', indexed: '已收录', none: '没有符合筛选条件的期刊。',
  pagination: '分页', previous: '上一页', next: '下一页', page: '第 {page} 页，共 {pages} 页',
}
