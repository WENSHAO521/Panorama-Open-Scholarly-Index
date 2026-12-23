import type { text as en } from '../en/BatchConverter'

export const text: typeof en = {
  sourceNote: {
    doi: '', none: '',
    search: '通过标题检索匹配，请核对是否为所需文献',
    input: '依据您输入的内容生成，未经 Crossref 核验',
  },
  failed: '转换失败，请检查网络连接后重试。',
  converting: '正在转换 {done} / {total}…', converted: '已转换 {n} 条', notFound: ' · {n} 条未找到',
  outputFormat: '输出格式', sort: '按字母排序', copyAll: '全部复制', copied: '已复制', download: '下载',
  shortNote: '简注', inText: '文内引用', byHand: '以下条目未找到，请手动转换',
}
