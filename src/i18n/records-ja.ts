// Japanese names of the record states and fields shown on journal records. English comes from lib/records and
// lib/schema; the keys here mirror theirs.
import type { Basis } from '@/lib/schema'
import type { RecordTerms } from './records'

export const RECORDS_JA: RecordTerms = {
  collections: {
    core: {
      label: 'コアコレクション',
      description: '認証済み。学術誌が認証を申請し、PQF 編集評価に合格しています。コア収録誌は POSI コアコレクションマークを表示できます。引用ランキングにはすべての学術誌と同じ規則が適用されます。',
    },
    curated: { label: '収録済み、整備済みレコード', description: '収録済み。永久 POSI-J 番号を付与した整備済みレコードを POSI が保有しています。認証されておらず、コアコレクションには含まれません。' },
    benchmark: { label: '収録済み、ベンチマーク集合', description: '収録済み。POSI が評価方法の検証に用いる Global Benchmark 参照集合にも含まれます。' },
    discovered: { label: '収録済み、整備済みレコード', description: '収録済み。DOAJ、Crossref および OpenAlex に基づいて作成し、永久 POSI-J 番号を付与した整備済みレコードを POSI が保有しています。' },
  },
  verification: {
    VERIFIED: { label: '検証済み', rule: '永続的識別子（ISSN、DOI プレフィックス）を確認し、PQF に基づいて出版社の根拠資料を審査しています。' },
    PARTIALLY_VERIFIED: { label: '一部検証済み', rule: 'ISSN は OpenAlex のソースレコードと対応していますが、学術誌レベルの根拠資料は POSI が審査していません。' },
    NEEDS_CHECK: { label: '要確認', rule: 'オープンな登録機関から収集した妥当な情報ですが、独立した確認は行われていません。高い信頼性を要する主張には使用しないでください。' },
    REJECTED: { label: '却下', rule: '確認できないか、根拠が登録レコードと矛盾しています。監査記録としてのみ保持されます。' },
  },
  freshness: {
    CURRENT: { label: '最新', rule: 'データ基準日前 6 か月以内に更新されたレコードです。' },
    AGING: { label: 'やや古い', rule: '最終更新がデータ基準日の 6～12 か月前のレコードです。' },
    STALE: { label: '古い', rule: '最終更新がデータ基準日より 12 か月以上前のレコードです。更新が必要です。' },
    UNKNOWN: { label: '不明', rule: 'レコードに信頼できる更新日時がありません。' },
  },
  basis: {
    identifier: { label: '識別子', description: '永続的識別子。可能な場合は発行元の登録機関と照合します。' },
    declared: { label: '自己申告', description: '出版社が自ら述べた内容（ウェブサイト、投稿規定）であり、独立した測定は行っていません。' },
    registry: { label: '登録機関', description: 'オープンな学術登録機関（Crossref、OpenAlex、DOAJ、ISSN Portal）の値をそのまま用います。' },
    computed: { label: '算出', description: 'バージョンを明示した公開仕様に基づき、posi-engine が登録機関のデータから算出します。' },
    curated: { label: '編集付与', description: 'POSI の収録規則（収録基準、ベンチマークの選定など）に基づいて付与します。' },
  } satisfies Record<Basis, unknown>,
  fields: {
    posi_id: 'POSI ID', title: '誌名', alternate_titles: '別名', issn_online: 'eISSN', issn_print: 'pISSN',
    openalex_source_id: 'OpenAlex ソース', publisher: '出版社', registration_country: 'ISSN 登録国',
    country: '申告国', language: '言語', frequency: '刊行頻度', open_access: 'オープンアクセス', license: 'ライセンス',
    peer_review_type: '査読', doaj_status: 'DOAJ の状態', website_url: 'ウェブサイト', apc: '論文処理費用（APC）', article_count: '論文数',
  },
  source: s => s.replace(/\bPublisher\b/g, '出版社').replace(/\bJournal website\b/g, '学術誌ウェブサイト'),
}

/** What each schema field means (record schema page), by schema key. */
export const FIELD_DESCRIPTION_JA: Record<string, string> = {
  posi_id: '永久 POSI 識別子。再利用も再割り当ても行いません。',
  journal_code: 'レコードのパス（/journal/<code>/）に用いる URL セーフなキー。',
  title: 'ISSN Portal に登録された誌名。',
  alternate_titles: '学術誌の別名：旧誌名、翻訳名、略称、および改称が反映されていない Crossref/OpenAlex の誌名などの異形。検索対象になりますが、表示名には用いません。',
  issn_online: '電子版 ISSN。登録がない場合は null とし、推測しません。',
  issn_print: '印刷版 ISSN。登録がない場合は null です。',
  openalex_source_id: 'ISSN が対応する OpenAlex のソースレコード。',
  publisher: '登録された出版社名。',
  registration_country: 'ISSN の登録国。学術誌の実際の運営国とは限りません。',
  country: '出版社が運営拠点として申告した国。',
  language: '主な出版言語。',
  frequency: '申告された刊行頻度。実際の刊行間隔は異なる場合があります。',
  open_access: '学術誌が完全オープンアクセスとして記録されているかどうか。DOAJ に未収録で他の出典にも記載がない場合など、不明なときは null です。',
  license: '論文の既定のライセンス。',
  peer_review_type: '申告された査読方式。POSI は査読の過程を直接観察しません。',
  doaj_status: 'listed · application_submitted · not_listed · null（未確認）。',
  website_url: '学術誌のホームページ。',
  apc: '学術誌がウェブサイトに記載した APC と、その掲載ページおよび POSI の確認日。金額 0 は、APC を徴収しないと学術誌が明記していることを示します。公表された APC を POSI が確認できない場合、この項目はありません。',
  article_count: '学術誌が出版した著作物の数：毎日更新される OpenAlex の著作物数。OpenAlex にない学術誌では、その ISSN で Crossref に登録された DOI の数です。学術誌ディレクトリと学術誌ページには同じ数値が表示されます。',
  psc_category: '学術誌の OpenAlex トピックの分布から導いた POSI 主題分類（PSC）の分野。',
  psc_confidence: 'high · low。low は支配的な主題がないことを示し、学際的な学術誌に多く見られます。',
  pqf: '編集選定の根拠スコアで、6 つの下位要素からなります。コアコレクションの収録基準としてのみ用います。',
  early_stage_rating: 'ライフサイクル段階と、創刊後 12～59 か月で評価可能な学術誌の AJR-E スコアおよび評価。コア収録誌のみが対象で、空の項目を推定値で埋めることはありません。',
  mature_rating: '創刊後 60 か月以上の学術誌の AJR-M 評価状況、評価可能な場合のスコアと評価、モデルのバージョンおよび評価日。コア収録誌のみが対象で、AJR-M-1.2 から公開します。',
  collection: 'core · curated · benchmark · discovered。認証済みは core のみです。curated はコアコレクション外の POSI 整備済みレコードです。',
  verification: 'VERIFIED · PARTIALLY_VERIFIED · NEEDS_CHECK · REJECTED。',
  updated_at: 'レコードのいずれかの項目が最後に変更された日時。',
}

/** Notes on the one-letter keys of the index files, by key. */
export const INDEX_NOTE_JA: Record<string, string> = {
  i: '配列、電子版 ISSN が先、重複排除済み', co: '英語の表示名に統一', u: '日付のみ',
}
