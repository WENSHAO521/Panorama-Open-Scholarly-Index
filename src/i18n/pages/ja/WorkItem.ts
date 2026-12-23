import { PUBLICATION_TYPE_JA } from '@/i18n/openalex-ja'
import type { text as en } from '../en/WorkItem'

export const text: typeof en = {
  more: ' 他 {n} 名', sep: '、',
  openAccess: 'オープンアクセス', retracted: '撤回済み', untitled: '無題', noSource: '掲載誌の記録なし',
  vol: '第 {v} 巻', no: '第 {n} 号', pp: 'pp. {p}', fullText: '全文', cite: '引用',
  citationsTitle: 'OpenAlex に記録された被引用数', citations: ' 回被引用', journal: '学術誌',
  registry: '出典：{source}', registryTitle: '{source} のレコードです。OpenAlex と同時に検索したもので、OpenAlex の結果には含まれません',
  registryCitations: '{source} に記録された被引用数',
  types: PUBLICATION_TYPE_JA,
}
