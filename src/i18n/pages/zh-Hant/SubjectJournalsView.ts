import type { text as en } from '../en/SubjectJournalsView'

export const text: typeof en = {
  metaTitle: '{name}期刊',
  metaDescription: 'POSI 收錄的全部{name}期刊。',
  journals: '期刊',
  multi: '多學科',
  unclassified: '尚未分類',
  rankings: '本類別排名',
  count: '收錄期刊 {n} 種',
  core: '，其中 {n} 種入選核心合集',
  end: '。',
  unclassifiedNote: '這些期刊尚無學科資訊，通常是因為它們已在 Crossref 註冊，但尚未被 OpenAlex 描述。',
  multiNote: '刊載內容橫跨多個領域的綜合性期刊，例如 Science、Nature 和 The Lancet。此類期刊不在單一學科類別內排名。',
  domain: '所屬學科大類：{domain}。',
}
