import type { text as en } from '../en/JournalsView'

export const text: typeof en = {
  title: '学術誌',
  description: 'Panorama Open Scholarly Index に収録されたすべての学術誌を主題分野別に掲載し、オープンアクセスと DOAJ の状況およびコアコレクションの収録状況を示します。',
  lead: '{n} の収録誌を主題分野別に掲載しています。誌名、出版社または ISSN で検索するか、分野を開いて学術誌を閲覧、絞り込み、ダウンロードできます。',
  stats: { indexed: '収録誌', core: 'コアコレクション', oa: 'オープンアクセス', subjects: '主題分野' },
  bySubject: '主題別に閲覧',
  unclassifiedTitle: '{n} 誌はまだ分類されていません。',
  unclassifiedBody: '他の学術誌と同様に収録され、検索できますが、主題情報がまだありません。多くは Crossref に登録されているものの、OpenAlex にまだ記載されていないためです。上の欄で検索するか、アルファベット順に閲覧できます。',
  az: 'A–Z で閲覧',
}
