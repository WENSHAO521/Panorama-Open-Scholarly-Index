import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { td } from '../shared/Privacy'

export const meta = {
  title: 'プライバシーポリシー',
  description: 'posi.panorama-sg.com における個人データの取り扱い：Cookie を使用しないアクセス統計、ホスティング、ブラウザーから登録機関への要求、メール、利用者の権利および連絡先。',
}

const L = (p: string) => localizedHref('ja', p)

export function Page() {
  return (
    <div>
      <PageHeader locale="ja" title="プライバシーポリシー" crumbs={[{ label: 'POSI', href: L('/') }, { label: '法的事項' }, { label: 'プライバシーポリシー' }]}>
        <p className="max-w-[68ch]">
          本ポリシーは、posi.panorama-sg.com（「POSI」）の利用時に処理される個人データの種類、目的、保存期間、提供先および利用者の権利を説明します。最終更新日：2026 年 12 月 23 日。
        </p>
      </PageHeader>

      <div className="doc">
        <p className="callout">
          この翻訳は参考用です。日本語訳と<Link href="/privacy/">英語の原文</Link>が異なる場合は、英語の原文が優先します。
        </p>
        <section aria-labelledby="controller">
          <h2 id="controller">1. 責任者</h2>
          <p>
            POSI は、香港特別行政区の Panorama Scholarly Group Ltd.（「当社」）が発行しています。当社は、香港の個人データ（プライバシー）条例（第 486 章）における data user であり、EU および英国の一般データ保護規則（GDPR）における管理者です。プライバシーに関するお問い合わせ：<a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a>
          </p>
        </section>

        <section aria-labelledby="summary">
          <h2 id="summary">2. 概要</h2>
          <ul>
            <li>POSI のすべての機能はアカウントなしで利用でき、当社が利用者の身元を尋ねることはありません。</li>
            <li>POSI は独自の Cookie を設定せず、広告、サイト横断的な追跡および訪問者のプロファイリングを行いません。</li>
            <li>アクセス数の計測には Cloudflare Web Analytics を使用します。Cookie を使用せず、検索語を記録しません。</li>
            <li>文献検索は、POSI を経由せず、ブラウザーから公開の学術登録機関に直接送信されます。</li>
            <li>当社は個人データを販売、貸与または取引しません。</li>
          </ul>
        </section>

        <section aria-labelledby="data">
          <h2 id="data">3. 処理するデータと目的</h2>
          <h3>3.1 アクセス統計</h3>
          <p>
            POSI は、どのページが利用され、どの程度の速さで読み込まれるかを把握するために、Cloudflare Web Analytics を使用します。ページを開くと、小さなスクリプトが、ページのパス、参照元のページ、ブラウザーと OS の種類、画面サイズ、接続から判定した国、およびページの読み込み時間を送信します。このスクリプトは Cookie を設定せず、ローカルストレージを使用せず、端末のフィンガープリントを取得せず、他のサイトで利用者を追跡しません。ページアドレスのうち検索語が含まれるクエリ部分は送信されません。当社が閲覧できるのは集計された数値のみで、個人の特定には使用しません。
          </p>
          <h3>3.2 ホスティングとセキュリティ</h3>
          <p>
            POSI は Cloudflare により配信されます。Cloudflare は、ページを配信し、サイトを不正利用から保護するために、IP アドレス、要求されたアドレス、時刻、ブラウザーの種類などの標準的な接続データを処理します。人と自動化されたアクセスを区別する必要がある場合、Cloudflare は必要不可欠なセキュリティ Cookie を設定することがあります。POSI 自体はサーバーログを保存しません。
          </p>
          <h3>3.3 ブラウザーに保存される情報</h3>
          <p>
            次の情報は利用者の端末にのみ保存され、当社に送信されることはありません。ライトまたはダークの配色の設定（ローカルストレージ、消去するまで）、および同じ要求の繰り返しを避けるための最近の文献検索結果（セッションストレージ、タブを閉じると削除）です。保存した文献、タグ、メモ、保存した検索条件および検索履歴からなる研究ワークスペースは、ブラウザー（IndexedDB）内にのみ保存され、POSI にアップロードされることはありません。
          </p>
          <h3>3.4 ブラウザーから学術登録機関への要求</h3>
          <p>文献検索、文献ページ、引用の書き出しおよび証明書の確認では、POSI を経由せず、ブラウザーから公開サービスに検索語を直接送信します。各サービスは検索語と IP アドレスを受け取り、それぞれのプライバシーポリシーに従って取り扱います。</p>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>サービス</th><th>用途</th></tr></thead>
              <tbody>
                <tr><td className={td}>OpenAlex (api.openalex.org)</td><td className={td}>文献の検索と詳細、証明書の確認</td></tr>
                <tr><td className={td}>Crossref (api.crossref.org)</td><td className={td}>DOI メタデータと検索、出版後の更新告知（訂正、撤回）、および OpenAlex から応答がない場合の代替</td></tr>
                <tr><td className={td}>DataCite (api.datacite.org), Zenodo (zenodo.org)</td><td className={td}>Crossref 以外で登録された DOI</td></tr>
                <tr><td className={td}>Europe PMC (www.ebi.ac.uk), Semantic Scholar (api.semanticscholar.org)</td><td className={td}>OpenAlex と同時に行う文献検索</td></tr>
                <tr><td className={td}>ROR (api.ror.org)</td><td className={td}>研究機関の検索。出版社の識別子の候補は上記の OpenAlex から取得</td></tr>
                <tr><td className={td}>上記のサービスおよび POSI データ層</td><td className={td}>稼働状況ページが、接続の可否を確認するために、ブラウザーから各サービスに最小限の読み取り要求を 1 件送信。利用者に関する情報は含まない</td></tr>
                <tr><td className={td}>doi.org</td><td className={td}>DOI の登録機関の確認</td></tr>
                <tr><td className={td}>Open Library (openlibrary.org), Google Books (googleapis.com)</td><td className={td}>ISBN で引用する場合の図書の詳細</td></tr>
              </tbody>
            </table>
          </div>
          <p>学術誌検索、学術誌プロフィール、ランキングおよび評価方法の各ページは POSI が提供し、これらのサービスには接続しません。</p>
          <h3>3.5 利用者が当社に送信する情報</h3>
          <p>
            認証の申請、訂正その他のお問い合わせは、posi@panorama-sg.com 宛てのメールで受け付けます。POSI には、入力内容を保存するウェブフォームはありません。氏名、メールアドレス、所属およびメッセージは、ご依頼への対応、および編集上の事項について決定の記録を残す目的にのみ使用します。
          </p>
          <p>証明書の発行時に入力した氏名、所属および用途は、ブラウザー内で証明書に記載され、当社には送信されません。</p>
          <h3>3.6 書誌メタデータ</h3>
          <p>
            文献とともに表示される著者名、ORCID iD および所属は、出版社が Crossref と OpenAlex を通じて公開したメタデータによるものです。POSI は学術記録を示すためにこれを表示します。訂正するには、出版社または登録機関にご連絡ください。<Link href={L('/docs/data/#corrections')}>データの出典と利用</Link>もご覧ください。当社にご連絡いただければ、適切な提供元をご案内します。
          </p>

          <h3 id="ai-assistant">3.7 AI 検索アシスタント</h3>
          <p>
            AI 検索アシスタントは任意の機能であり、質問するまで動作しません。1 日の上限内で無料で利用するか、自身の AI サービスの API キーで利用できます。
          </p>
          <p>
            無料利用：質問、それまでの会話および見つかった書誌レコード（抄録を含む）は、Cloudflare 上の POSI のサーバーを経由し、Cloudflare が運用する AI モデル（Workers AI）に送信されます。POSI はこれらを保存せず、<a href="https://developers.cloudflare.com/workers-ai/platform/data-usage/" target="_blank" rel="noopener noreferrer">Cloudflare が AI モデルの学習に使用することもありません</a>。1 日の上限を適用するため、質問回数は IP アドレスと日付から生成した符号のもとで、協定世界時 0 時まで Cloudflare に保存されます。
          </p>
          <p>
            自身のキーを使用する場合：キーは利用者のブラウザー内にのみ保存されます。通常はセッションストレージに保存され、タブを閉じると削除されます。保存を選択した場合は、削除するまでローカルストレージに保存されます。キーが POSI に送信されることはありません。
          </p>
          <p>
            自身のキーを使用する場合、質問または検索結果の送信時に、ブラウザーはキー、質問、それまでの会話および見つかった書誌レコード（抄録を含む）を、選択されたサービスに直接送信します。そのサービスは IP アドレスも受け取り、独立した提供者として自らのプライバシーポリシーに従って取り扱います。
          </p>
          <ul>
            <li><a href="https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html" target="_blank" rel="noopener noreferrer">DeepSeek</a>：データを中華人民共和国で保存</li>
            <li><a href="https://www.anthropic.com/legal/privacy" target="_blank" rel="noopener noreferrer">Claude (Anthropic)</a>：米国に所在</li>
            <li><a href="https://openrouter.ai/privacy" target="_blank" rel="noopener noreferrer">OpenRouter</a>：米国に所在。ChatGPT、Gemini、Qwen、GLM への要求を OpenAI、Google または当該モデルを運用する企業に転送</li>
            <li><a href="https://platform.kimi.ai/docs/agreement/userprivacy" target="_blank" rel="noopener noreferrer">Kimi (kimi.ai, Moonshot AI)</a>：利用者の居住国以外でデータを保存する場合あり</li>
            <li><a href="https://platform.kimi.com/docs/agreement/userprivacy" target="_blank" rel="noopener noreferrer">Kimi (kimi.com, Moonshot AI)</a>：データを中華人民共和国で保存</li>
          </ul>
          <p>
            POSI が上記の会話を保存することはなく、再読み込みまたはサイトを離れると会話は消去されます。機密情報や個人情報は入力しないでください。
          </p>
        </section>

        <section aria-labelledby="basis">
          <h2 id="basis">4. 法的根拠</h2>
          <p>
            GDPR が適用される場合、当社は、公開の学術索引を運営し、保護し、改善するという正当な利益（3.1、3.2、3.6 および 3.7）、ならびに利用者からの連絡に応じて求められた措置を講じること（3.5）を根拠とします。端末への保存（3.3）は、利用する機能に厳に必要なものに限ります。個人データはこれらの目的のためにのみ収集し、他の目的には使用しません。
          </p>
        </section>

        <section aria-labelledby="retention">
          <h2 id="retention">5. 保存期間</h2>
          <ul>
            <li>アクセス統計：Cloudflare が、その保存規則に従い、集計された形で一定期間保存します。</li>
            <li>接続およびセキュリティのデータ：Cloudflare が、サービスの提供と保護に必要な期間に限り保存します。</li>
            <li>メール：ご依頼への対応中、およびその後は編集上の決定を記録する場合に限り保存します。</li>
            <li>ブラウザーのストレージ：利用者の管理下にあり、ブラウザーのデータを消去すると削除されます。</li>
          </ul>
        </section>

        <section aria-labelledby="recipients">
          <h2 id="recipients">6. 提供先</h2>
          <p>
            Cloudflare, Inc. は、そのデータ処理条件に基づき、ホスティング、セキュリティおよびアクセス統計のサービス提供者として業務を行います。利用者が送信したメールは、当社のメールサービス提供者が保存します。これら以外に当社が個人データを開示するのは、法令により求められる場合に限ります。3.4 に記載した登録機関は、独立した提供者として、ブラウザーから直接要求を受け取ります。AI 検索アシスタントを利用する場合は、選択されたサービス（3.7）も同様です。
          </p>
        </section>

        <section aria-labelledby="transfers">
          <h2 id="transfers">7. 国際的な移転</h2>
          <p>
            Cloudflare は世界規模のネットワークを運営しているため、データが香港および利用者の国の外で処理されることがあります。GDPR が適用される場合、この移転は、EU・米国データプライバシーフレームワークに基づく Cloudflare の認証、または欧州委員会の標準契約条項に依拠します。
          </p>
        </section>

        <section aria-labelledby="rights">
          <h2 id="rights">8. 利用者の権利</h2>
          <p>
            利用者は、当社が自身の個人データを保有しているかどうかを確認し、その写しおよび訂正を求めることができます。GDPR が適用される場合は、削除または処理の制限を求め、正当な利益に基づく処理に異議を唱え、自ら提供したデータを移行可能な形式で受け取ることもできます。<a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a> にご連絡ください。香港の条例が定める 40 日以内に、GDPR により 1 か月以内の回答が求められる場合はその期間内に回答します。POSI は訪問者を特定しないため、通常、メールで送信された情報以外に利用者のデータを保有していません。
          </p>
          <p>利用者は、香港の個人データプライバシー専員公署（Office of the Privacy Commissioner for Personal Data）、または居住地もしくは勤務地のデータ保護機関に苦情を申し立てることもできます。</p>
        </section>

        <section aria-labelledby="security">
          <h2 id="security">9. セキュリティ</h2>
          <p>POSI は HTTPS のみで配信される静的サイトであり、コンテンツセキュリティポリシーにより、ページが接続できる外部サービスを制限しています。侵害の対象となる利用者データベースはありません。</p>
        </section>

        <section aria-labelledby="children">
          <h2 id="children">10. 児童</h2>
          <p>POSI は成人向けの研究ツールであり、児童を対象としていません。当社が児童の個人データを意図的に収集することはありません。</p>
        </section>

        <section aria-labelledby="changes">
          <h2 id="changes">11. 本ポリシーの変更</h2>
          <p>変更はすべて本ページで公開し、冒頭の日付を更新します。データの利用方法に影響する変更は、<Link href={L('/announcements/')}>お知らせ</Link>でも告知します。</p>
        </section>

        <section aria-labelledby="contact">
          <h2 id="contact">12. 連絡先</h2>
          <p>Panorama Scholarly Group Ltd.、香港特別行政区 &middot; <a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a></p>
        </section>
      </div>
    </div>
  )
}
