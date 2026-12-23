import type { text as en } from '../en/PublisherBrowser'

export const text: typeof en = {
  filter: '筛选出版商', placeholder: '按出版商名称筛选', sort: '排序',
  sorts: { journals: '期刊数从多到少', works: '文献数从多到少', oa: '开放获取比例从高到低', name: '名称（A–Z）' },
  count: '家出版商', loading: '，正在加载完整列表',
  cols: { publisher: '出版商', journals: '期刊数', core: '核心合集', oa: '开放获取', doaj: 'DOAJ 收录', works: '文献数' },
  none: '没有与该名称匹配的出版商。',
  pagination: '分页', previous: '上一页', next: '下一页', page: '第 {page} 页，共 {pages} 页',
}
