import type { text as en } from '../en/PublishersView'

export const text: typeof en = {
  title: '出版社',
  description: 'POSI の収録誌を発行するすべての出版社。Crossref と OpenAlex のデータから集計し、学術誌数、オープンアクセス率および著作物数を示します。',
  lead: '収録誌 {journals} 誌を発行する {n} の出版社です。',
  global: 'Crossref と OpenAlex に登録された各学術誌の出版社名から集計しています。',
  curated: '各整備済みレコードの出版社名から集計しています（このビルドでは全学術誌ディレクトリを利用できませんでした）。',
  names: '名称は登録のとおりに表示し、表記の違いは統合していません。ダウンロード：',
  tail: '。出版社を開くと、主題、国および POSI に収録されたすべての学術誌を確認できます。',
}
