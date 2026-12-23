import { PQF_STATUS } from './terms'
import type { text as en } from '../en/CoreCollectionView'

export const text: typeof en = {
  title: 'コアコレクション',
  description: 'POSI Quality Framework に基づく編集評価を経て、POSI コアコレクションとして認証された学術誌。',
  journals: '学術誌',
  apply: '認証を申請',
  leadA: '認証を申請し、POSI Quality Framework に基づく編集評価に合格した学術誌です。Crossref または OpenAlex に登録された他のすべての学術誌は、',
  directory: '学術誌ディレクトリ',
  leadB: 'に収録されています。収録基準は',
  policy: '編集方針',
  leadC: 'に定めています。',
  stats: { certified: '認証済み学術誌', ranked: '引用ランキング掲載', rated: 'AJR 評価済み', publishers: '出版社' },
  cols: { journal: '学術誌', publisher: '出版社', issn: 'ISSN', subject: '主題', pqf: 'PQF', ajr: 'AJR', pnci: 'PNCI', quartile: '引用四分位', zone: 'POSI Zone' },
  sep: '、',
  unclassified: '未分類',
  rating: '{model} · 評価 {r}', observation: '観察期間', ajrMUnrated: 'AJR-M 未評価', notRated: '評価なし',
  pqf: PQF_STATUS,
  notAssessed: '未評価',
  noteA: 'PQF はコアコレクションの収録資格を示します。PQF は資格と品質の枠組みに関する評価であり、引用ランキングの指標ではなく、引用四分位や POSI Zone を決定しません。AJR はライフサイクル評価（A+～D）です。引用四分位（C-Q1～C-Q4）と POSI Zone は、PSC 分野内における学術誌の PNCI パーセンタイルによって決まります',
  notePending: '。これらはランキングの初版の公開後にここに追加します',
  noteB: '。詳細：',
  methodology: '評価方法',
  noteC: '。',
}
