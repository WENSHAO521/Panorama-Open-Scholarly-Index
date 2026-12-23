import type { text as en } from '../en/JournalProfileView'

export const text: typeof en = {
  noneTitle: '学術誌が選択されていません', noneBody: 'ディレクトリから学術誌を開くか、誌名または ISSN で検索してください。',
  errorTitle: '学術誌を読み込めませんでした', errorBody: '接続を確認し、ページを再読み込みしてください。',
  missingTitle: '学術誌が見つかりません', missingBody: '「{key}」に一致する収録誌はありません。POSI は、Crossref に登録されているか OpenAlex に記載されている ISSN を持つ学術誌を収録します。',
  multidisciplinary: '学際', since: '{y} 年創刊', journals: '学術誌',
  openAccess: 'オープンアクセス', publisherMissing: '出版社の記録なし', alsoKnown: '別名：',
  browse: '文献を閲覧', website: '学術誌のウェブサイト', record: 'POSI レコード', certificate: '収録証明書',
  stats: { publications: '文献数', citations: '被引用数', apc: 'APC', apcUsd: 'APC（USD）', none: 'なし', years: '刊行年' },
  subject: '主題', notClassified: '未分類',
  confidence: {
    high: '高い信頼度で付与', verified: '主題編集者が確認済み', medium: '暫定：文献 50 件未満', low: '暫定：支配的な主題なし',
    multidisciplinary: '学際的な学術誌', unclassified: '未分類',
  },
  classA: '。学術誌の OpenAlex トピックに基づき、', psc: 'POSI 主題分類', classB: 'に従って分類しています。',
  topics: '主な OpenAlex トピック（著作物数順）',
  coverage: '収録状況',
  coverageCore: 'POSI コアコレクション収録誌：認証を申請し、PQF 評価に合格しています。',
  coverageIndexed: '登録機関のメタデータに基づき POSI に収録されています。学術誌はコアコレクションの認証を申請できます。',
  sources: '出典：', apply: '認証を申請',
  identifiers: '識別子', crossrefDois: 'Crossref DOI 数', country: '国', society: '学会',
  evaluation: '評価', history: 'ランキングの履歴', zoneCertificate: 'Zone 証明書', how: '学術誌の評価方法',
  loading: '学術誌を読み込み中', search: '学術誌を検索', compare: '比較', appeal: '訂正と異議申し立て',
}
