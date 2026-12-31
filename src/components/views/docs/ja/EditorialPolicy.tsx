import Link from 'next/link'
import { PageHeader, OnThisPage } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { PQF_FACTORS, PQF_STATUS } from '@/i18n/pages/ja/terms'
import { PQF_STATUS_BANDS, type PqfStatus } from '@/lib/evaluation/rules'
import { PQF } from '../shared/EditorialPolicy'

export const meta = {
  title: '編集方針',
  description: 'POSI における学術誌の収録方法、コアコレクションの認証方法、および収録状況の審査、変更と異議申し立ての手続き。',
}

const L = (p: string) => localizedHref('ja', p)

/** What each PQF factor assesses, by code. */
const FACTOR_BODY: Record<string, string> = {
  JTF: '公開されたガバナンス、編集方針、著者負担費用および査読者向け指針。',
  MQF: 'Crossref に登録された論文単位の識別子、抄録、キーワードおよび参考文献一覧。',
  EGF: '確認可能な編集委員会、その地理的多様性および査読者の独立性。',
  TDF: '機械可読な論文メタデータ、正常に機能する DOI リンクおよびアクセス可能な学術誌ページ。',
  CVF: 'Crossref、OpenAlex および OpenCitations で確認できる引用データと、公開された参考文献一覧。',
  RIF: '撤回、類似度検査、データの利用可能性、倫理および著者資格に関する方針。',
}

// Status bands from the central evaluation module (POSI-EVAL-1.0 § 2).
const OUTCOME_RESULT: Record<PqfStatus, string> = {
  eligible: 'コアコレクションに収録します。',
  review_required: '決定の前に編集部が審査します。',
  insufficient_evidence: '収録しません。不足している根拠を公開した後に再申請できます。',
  not_eligible: '収録しません。',
}

const OUTCOMES = PQF_STATUS_BANDS.map(([status, min], i) => [
  PQF_STATUS[status],
  i === 0 ? `${min.toFixed(2)} 以上` : min === 0 ? `${PQF_STATUS_BANDS[i - 1][1]} 未満` : `${min.toFixed(2)}–${(PQF_STATUS_BANDS[i - 1][1] - 0.01).toFixed(2)}`,
  OUTCOME_RESULT[status],
])

const STATES = [
  ['継続審査', 'すべてのコア収録誌を、少なくとも年 1 回、同じ基準で再確認します。懸念が示された場合は、より早く確認します。'],
  ['警告', '方針ページが削除された、編集委員会を確認できなくなったなど、具体的で未解決の懸念がある状態です。POSI が出版社に回答を求めている間、懸念を学術誌レコードに表示します。'],
  ['停止', '警告が期限内に解決されない場合、または引用の公正性に関する問題が認められた場合です。該当する指標は、理由を明記して公開を保留します。レコードは引き続き表示します。'],
  ['自主的な取り下げ', '出版社の求めによるもので、理由は問いません。公正性に関する問題とはみなしません。'],
  ['廃刊', '学術誌が刊行を終了した場合です。レコードに最終刊行日を残します。'],
  ['収録の取り消し', '停止の理由が解決されない場合、または重大な公正性違反が確認された場合に、コアコレクションから恒久的に除外します。レコードに理由を明記します。'],
  ['復帰', '停止または収録を取り消された学術誌が問題を解決した場合、新規申請と同じ評価を経て復帰できます。'],
]

const CONTENTS: [string, string][] = [
  ['tiers', '収録の 2 つの区分'],
  ['certification', 'コアコレクションの認証'],
  ['evidence', '根拠の基準'],
  ['review', '継続審査と収録状況の変更'],
  ['principles', '原則'],
  ['appeals', '訂正と異議申し立て'],
]

export function Page() {
  return (
    <div>
      <PageHeader locale="ja" title="編集方針" crumbs={[{ label: 'POSI', href: L('/') }, { label: '概要', href: L('/about/') }, { label: '編集方針' }]}>
        <p className="max-w-[68ch]">
          学術誌を POSI に収録する方法、コアコレクションを認証する方法、および収録状況を審査し変更する方法を定めます。
        </p>
      </PageHeader>

      <OnThisPage items={CONTENTS} locale="ja" />

      <div className="doc">
        <section aria-labelledby="tiers">
          <h2 id="tiers">1. 収録の 2 つの区分</h2>
          <h3>収録済み</h3>
          <p>
            ISSN を持ち、Crossref に登録されているか OpenAlex に記載されているすべての学術誌を収録します。収録誌は<Link href={L('/journals/')}>学術誌ディレクトリ</Link>に掲載され、プロフィールページを持ち、<Link href={L('/rankings/')}>ランキング</Link>の対象となり、その文献は<Link href={L('/certificate/')}>収録証明書</Link>の対象となります。ISSN のない学術誌は収録しません。レコードの照合には ISSN のみを用い、誌名は用いません。
          </p>
          <h3>コアコレクション</h3>
          <p>
            <Link href={L('/core-collection/')}>コアコレクション</Link>は、認証を申請し、POSI Quality Framework（PQF）に基づく編集評価に合格した学術誌で構成されます。収録は申請によってのみ認められます。コア収録誌は、POSI 全体および証明書にその旨を表示します。
          </p>
        </section>

        <section aria-labelledby="certification">
          <h2 id="certification">2. コアコレクションの認証</h2>
          <p>
            出版社は<Link href={L('/certification/')}>認証申請書</Link>により申請します。学術誌は、あらかじめ収録されている必要があります。POSI が評価するのは、学術誌のウェブサイト、登録機関のメタデータおよび登録された論文メタデータという、公開された根拠のみです。決定は 10～20 営業日以内に通知します。
          </p>
          <h3>評価基準</h3>
          <p>PQF は 6 つの要素を 100 点満点で採点します。各要素に含まれる基準ごとに充足の有無を判定し、充足した基準の割合に応じて配点します。</p>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>要素</th><th>評価の内容</th><th className="num">配点</th></tr></thead>
              <tbody>
                {PQF.map((f, i) => (
                  <tr key={f.code}>
                    <td className="whitespace-nowrap"><span className="font-mono text-[14px] mr-2" style={{ color: 'var(--muted)' }}>{f.code}</span>{PQF_FACTORS[i]}</td>
                    <td className="text-[15px]">{FACTOR_BODY[f.code]}</td>
                    <td className="num">{f.pts}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h3>判定</h3>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>ステータス</th><th>PQF スコア</th><th>結果</th></tr></thead>
              <tbody>
                {OUTCOMES.map(([s, r, d]) => (
                  <tr key={s}><td className="whitespace-nowrap font-medium">{s}</td><td className="whitespace-nowrap font-mono text-[14px]">{r}</td><td className="text-[15px]">{d}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            PQF は資格と品質の枠組みに関する評価です。引用ランキングの指標ではなく、引用四分位や POSI Zone を決定しません。PQF が決定するのは収録の可否のみで、学術誌を順位付けすることはありません。以前の PQF レコードに残る文字による等級は公開しません。引用ランキングは、<Link href={L('/methodology/#ranking')}>評価方法</Link>に記載のとおり PNCI から算出します。
          </p>
        </section>

        <section aria-labelledby="evidence">
          <h2 id="evidence">3. 根拠の基準</h2>
          <ul>
            <li>識別子（ISSN、ISSN-L、DOI プレフィックス、OpenAlex ID）は、発行元の登録機関と照合したうえで、レコードを検証済みとします。</li>
            <li>登録機関のメタデータは、取得元の登録機関とともに記録します。</li>
            <li>査読方式や刊行頻度など、学術誌による記載は、観察された事実ではなく申告として記録します。</li>
            <li>算出値には、算出に用いた評価方法のバージョンを表示します。</li>
          </ul>
          <p>各状態の付与方法は<Link href={L('/docs/provenance/')}>来歴と検証</Link>をご覧ください。</p>
        </section>

        <section aria-labelledby="review">
          <h2 id="review">4. 継続審査と収録状況の変更</h2>
          <div className="ledger-scroll">
            <table className="ledger">
              <tbody>
                {STATES.map(([s, d]) => (
                  <tr key={s}><td className="whitespace-nowrap font-medium align-top">{s}</td><td className="text-[15px]">{d}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>収録状況の変更は<Link href={L('/announcements/')}>お知らせ</Link>で告知します。</p>
        </section>

        <section aria-labelledby="principles">
          <h2 id="principles">5. 原則</h2>
          <ul>
            <li>学術誌のアクセス方式や他のデータベースへの収録状況のみを理由として、収録、警告または除外を行うことはありません。</li>
            <li>すべての警告、停止および収録の取り消しに、その根拠を明記します。</li>
            <li>レコードを告知なく削除することはありません。レコードの履歴は公開を維持します。</li>
            <li>スコア、順位または四分位を手動で設定または変更することはありません。</li>
            <li>Panorama Scholarly Group が発行する学術誌も同じ基準で評価します。<Link href={L('/coi/')}>利益相反の開示</Link>をご覧ください。</li>
          </ul>
        </section>

        <section aria-labelledby="appeals">
          <h2 id="appeals">6. 訂正と異議申し立て</h2>
          <p>
            出版社は、レコードの訂正、または認証の決定、警告、停止もしくは収録の取り消しに対する異議を、根拠資料を添えて <a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a> に申し立てることができます。異議申し立ては、公開された基準に照らして改めて確認します。独立した審査者が任命されるまでは POSI が自ら決定し、回答にその旨を記載します。審査中はその状況をレコードに表示します。
          </p>
        </section>
      </div>
    </div>
  )
}
