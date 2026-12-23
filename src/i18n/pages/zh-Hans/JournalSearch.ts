import type { text as en } from '../en/JournalSearch'

export const text: typeof en = {
  label: '检索全部期刊',
  placeholder: '期刊名称或 ISSN',
  submit: '检索',
  results: '期刊检索结果',
  error: '期刊索引加载失败，请检查网络连接后重试。',
  none: '没有与“{q}”匹配的收录期刊。请尝试题名中的其他词语，或输入 ISSN。',
  top: '共 {total} 种期刊，显示题名最接近的前 {shown} 种。增加检索词可缩小范围。',
  one: '1 种期刊',
  many: '{n} 种期刊',
  works: '{n} 篇文献',
  clearFilters: '清除筛选',
  openAccess: '开放获取',
}
