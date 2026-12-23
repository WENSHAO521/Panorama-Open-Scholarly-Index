import { PUBLICATION_TYPE_ZH } from '@/i18n/publication-types'
import type { text as en } from '../en/WorkItem'

export const text: typeof en = {
  more: '等 {n} 人', sep: '，',
  openAccess: '开放获取', retracted: '已撤稿', untitled: '无题名', noSource: '未记录来源',
  vol: '第 {v} 卷', no: '第 {n} 期', pp: '第 {p} 页', fullText: '全文', cite: '引用',
  citationsTitle: 'OpenAlex 记录的被引次数', citations: ' 次被引', journal: '期刊',
  registry: '来自 {source}', registryTitle: '记录来自 {source}（与 OpenAlex 同步检索），不在 OpenAlex 的结果中',
  registryCitations: '{source} 记录的被引次数',
  types: PUBLICATION_TYPE_ZH,
}
