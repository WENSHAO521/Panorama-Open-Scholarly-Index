import type { text as en } from '../en/PublisherView'

export const text: typeof en = {
  publishers: '出版社', download: 'JSON をダウンロード',
  lead1: '誌が、Crossref または OpenAlex にこの出版社名で登録されている収録誌です', leadN: '誌が、Crossref または OpenAlex にこの出版社名で登録されている収録誌です',
  mainly: '（主な国：{countries}）', end: '。', listSep: '、',
  stats: { indexed: '収録誌', core: 'コアコレクション', certified: 'POSI が認証', noneCertified: '認証済みなし', oa: 'オープンアクセス', oaNote: '{n} 誌', doaj: 'DOAJ 収録', works: '著作物数', worksNote: 'OpenAlex の著作物数または Crossref の DOI 数', countries: '国' },
  alsoAs: '他の登録名：', and: ' および ', noMerge: '。POSI は出版社名を登録のとおりに表示し、統合しません。',
  subjects: '主題', notClassified: '未分類 {n} 誌', noSubjects: 'この出版社の学術誌にはまだ主題情報がありません。',
  countries: '国', noCountries: 'この出版社の学術誌には国の登録がありません。', more: '他 {n}',
  journals: '学術誌', filter: '学術誌を絞り込む', placeholder: '誌名または ISSN で絞り込む', show: '表示',
  scope: { all: 'すべての学術誌', core: 'コアコレクションのみ', oa: 'オープンアクセスのみ', doaj: 'DOAJ 収録のみ' },
  sort: '並べ替え', mostWorks: '著作物数の多い順', titleAz: '誌名順', of: ' / {n} 誌', loadingFull: '、全件を読み込み中',
  cols: { journal: '学術誌', issn: 'ISSN', subject: '主題', oa: 'オープンアクセス', works: '著作物数' },
  core: 'コア', unclassified: '未分類', yesDoaj: 'はい、DOAJ 収録', yes: 'はい', no: 'いいえ', none: '条件に一致する学術誌はありません。',
  pagination: 'ページ送り', previous: '前へ', next: '次へ', page: '{page} / {pages} ページ',
  variantBasis: '表記の異なる名称は、正規化した登録名（法人格と句読点を除去）によってまとめています。これは名称の一致であり、同一性を検証したものではありません。',
  identifiers: '標準識別子', identifiersNote: 'POSI には、この出版社の検証済み識別子の記録がありません。以下の候補は、OpenAlex の出版社登録（ROR と Wikidata に基づく）と名称で照合したもので、POSI レコードには統合していません。使用する前に一致の根拠をご確認ください。',
  idLoading: '識別子の候補を検索中…', idError: 'OpenAlex から応答がないため、識別子の候補は不明です。候補がないことを意味するものではありません。',
  idNone: 'OpenAlex の登録に類似した名称の出版社候補はありません。',
  match: { 'exact-name': '正規化した名称が完全に一致', 'alternate-name': '記録された別名と一致', 'similar-name': '名称の類似のみ' },
  idWorks: '著作物 {n} 件', idSources: 'ソース {n} 件',
}
