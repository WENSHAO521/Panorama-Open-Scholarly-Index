import type { text as en } from '../en/InstitutionsView'

export const text: typeof en = {
  title: '研究機関',
  intro: 'Research Organization Registry（ROR）から、永続的な ROR ID を持つ大学、研究所、助成機関その他の研究機関を検索します。レコードは ROR の記録のとおりに表示し、POSI は機関の順位付けやレコードの統合を行いません。ROR ID を貼り付けることもできます。',
  placeholder: '機関名または ROR ID', search: '検索',
  loading: 'ROR を検索中…', error: 'ROR から応答がありません。結果は不明であり、該当なしを意味するものではありません。検索は再実行できます。',
  none: 'この名称に一致する ROR レコードはありません。', notFound: 'この ID の ROR レコードはありません。',
  results: 'ROR のレコード {n} 件', page: '{page} ページ', previous: '前へ', next: '次へ',
  empty: '機関名を入力して ROR を検索してください。',
  types: '種別', place: '所在地', established: '設立年', status: 'ステータス',
  alsoKnown: '別名', website: 'ウェブサイト', domains: 'ドメイン',
  externalIds: 'その他の識別子', relationships: '関連機関',
  source: '出典：ROR（api.ror.org）、CC0。検索語はブラウザーから ROR にのみ送信されます。',
}
