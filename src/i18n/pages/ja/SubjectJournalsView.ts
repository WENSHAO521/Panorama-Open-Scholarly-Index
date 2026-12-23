import type { text as en } from '../en/SubjectJournalsView'

export const text: typeof en = {
  metaTitle: '{name}の学術誌',
  metaDescription: 'POSI に収録された{name}のすべての学術誌。',
  journals: '学術誌',
  multi: '学際',
  unclassified: '未分類',
  rankings: 'この分野のランキング',
  count: '収録誌 {n} 誌',
  core: '、うちコアコレクション {n} 誌',
  end: '。',
  unclassifiedNote: 'これらの学術誌にはまだ主題情報がありません。多くは Crossref に登録されているものの、OpenAlex に記載されていないためです。',
  multiNote: 'Science、Nature、The Lancet など、複数の分野にわたる総合的な学術誌です。単一の主題分野内での順位付けは行いません。',
  domain: '大分野：{domain}。',
}
