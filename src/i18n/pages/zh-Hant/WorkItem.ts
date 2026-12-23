import { PUBLICATION_TYPE_ZH_HANT } from '@/i18n/openalex-zh-Hant'
import type { text as en } from '../en/WorkItem'

export const text: typeof en = {
  more: '等 {n} 人', sep: '，',
  openAccess: '開放取用', retracted: '已撤稿', untitled: '無題名', noSource: '未記錄來源',
  vol: '第 {v} 卷', no: '第 {n} 期', pp: '第 {p} 頁', fullText: '全文', cite: '引用',
  citationsTitle: 'OpenAlex 記錄的被引次數', citations: ' 次被引', journal: '期刊',
  registry: '來自 {source}', registryTitle: '記錄來自 {source}（與 OpenAlex 同步檢索），不在 OpenAlex 的結果中',
  registryCitations: '{source} 記錄的被引次數',
  types: PUBLICATION_TYPE_ZH_HANT,
}
