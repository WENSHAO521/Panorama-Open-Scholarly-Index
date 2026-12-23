import { PQF_FACTORS } from './terms'
import type { text as en } from '../en/CertificationView'

export const text: typeof en = {
  title: '認証を申請', crumb: '認証',
  description: 'Crossref に DOI を登録しているか、OpenAlex にレコードがあるすべての学術誌を POSI は収録します。コアコレクションへの収録には認証の申請が必要です。',
  lead: 'Crossref に DOI を登録しているか、OpenAlex にレコードがあるすべての学術誌を POSI は収録します。認証はその次の段階であり、根拠に基づく評価を経て学術誌をコアコレクションに収録します。コアコレクションは現在 {n} 誌で構成されています。申請に費用はかかりません。',
  indexed: '収録済み', indexedNote: '自動収録、申請不要',
  indexedItems: [
    '検索可能な学術誌レコードと文献',
    '引用データが最低要件を満たした時点での引用ランキングへの掲載（すべての学術誌に等しく適用される規則）',
    '著者が利用できる収録証明書',
  ],
  core: 'コアコレクション', coreNote: 'PQF 評価を経て認証',
  coreItems: [
    '「収録済み」のすべての内容',
    '根拠と PQF 報告書を公開した POSI 整備済みレコード',
    'ランキング、文献および証明書におけるコアの表示',
    '学術誌の認証証明書',
  ],
  eligibility: '申請資格',
  eligible: [
    '収録済み：Crossref に登録された DOI、または OpenAlex のソースレコードがあること',
    '継続して刊行しており、公開された学術誌ウェブサイトがあること',
    '査読の過程が公開文書で説明されていること',
    '編集委員会が、確認可能な所属とともに掲載されていること',
    '費用が開示されているか、徴収しないことが明記されていること。開示されていれば事業モデルは問いません',
    '出版倫理、訂正および撤回の方針が公開されていること',
  ],
  notEligibleTitle: '申請できない場合',
  notEligible: [
    '廃刊または休刊中の学術誌',
    '編集委員会が非公開であるか、確認できない場合',
    'DOAJ、Scopus、Web of Science または PubMed への収録を偽っている場合',
  ],
  evaluated: '評価の内容', fullMethod: '評価方法の全文', factor: 'PQF 要素', points: '配点', total: '合計',
  pqf: PQF_FACTORS,
  reassess: '認証は毎年再評価されます。学術誌は、改善を文書で示して早期の再審査を申請できます。',
  process: '手続き',
  steps: [
    { verb: '申請', time: '当日', body: '学術誌の公開方針ページへのリンクを添えて、以下の申請書を提出します。' },
    { verb: '受領確認', time: '2～3 営業日', body: 'POSI が受領を通知し、学術誌が収録済みで申請資格を満たすことを確認します。' },
    { verb: '評価', time: '10～15 営業日', body: 'PQF の各基準を公開された根拠に照らして評価します。POSI が説明を求める場合があります。' },
    { verb: '決定', time: '3～5 営業日', body: '結果にかかわらず、決定と基準ごとの根拠報告書を学術誌に送付します。' },
  ],
  application: '申請書',
}
