import { FIELD_JA, OA_STATUS_JA, PUBLICATION_TYPE_JA } from '@/i18n/openalex-ja'
import type { text as en } from '../en/WorkViewer'

export const text: typeof en = {
  loading: '文献を読み込み中', notFoundTitle: '文献が見つかりません', errorTitle: '文献を読み込めませんでした',
  noId: 'アドレスに文献が指定されていません。',
  notFoundBody: 'OpenAlex、Crossref、DataCite および Zenodo に「{id}」に該当する文献は見つかりませんでした。',
  errorBody: 'OpenAlex、Crossref、DataCite および Zenodo のいずれからも応答がありませんでした。通常は 1 分以内に解消します。ページを再読み込みしてもう一度お試しください。',
  search: '文献を検索', breadcrumb: '現在の位置', publications: '文献',
  openAccess: 'オープンアクセス（{status}）', retracted: '撤回済み', untitled: '無題',
  publisherPage: '出版社のページ', scholar: 'Google Scholar で探す', fullText: '全文', abstract: '抄録', noAbstract: 'この文献の抄録はありません。',
  keywords: 'キーワード', cite: '引用', citeFormat: '引用形式', footnote: '脚注', inText: '本文中の引用', shortNote: '短縮脚注',
  copy: 'コピー', download: 'ダウンロード', moreStyles: 'MLA、Chicago および GB/T',
  publishedIn: '掲載誌', noSource: '掲載誌の記録なし', volume: '巻', issue: '号', pages: 'ページ', license: 'ライセンス',
  moreFromSource: '同じ掲載誌の他の文献', inPosi: 'POSI での収録状況', indexed: '収録済み',
  inCore: 'コアコレクション収録誌に掲載されています。', inIndexed: '収録誌に掲載されています。', eligible: '収録証明書を発行できます。',
  issueCertificate: '証明書を発行', notJournal: '学術誌の文献ではないため、証明の対象外です。',
  citations: '被引用数', references: '参考文献数', topic: 'トピック：{topic}{field}。データ：OpenAlex、CC0。',
  types: PUBLICATION_TYPE_JA,
  oaStatus: OA_STATUS_JA, fields: FIELD_JA,
}
