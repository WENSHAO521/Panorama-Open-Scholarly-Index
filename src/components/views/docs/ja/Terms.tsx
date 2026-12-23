import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'

export const meta = {
  title: '利用規約',
  description: 'posi.panorama-sg.com で提供する Panorama Open Scholarly Index の利用規約。',
}

const L = (p: string) => localizedHref('ja', p)

export function Page() {
  return (
    <div>
      <PageHeader locale="ja" title="利用規約" crumbs={[{ label: 'POSI', href: L('/') }, { label: '法的事項' }, { label: '利用規約' }]}>
        <p className="max-w-[68ch]">
          本規約は、香港特別行政区の Panorama Scholarly Group Ltd.（「当社」）が発行する posi.panorama-sg.com（「POSI」）の利用に適用されます。POSI を利用することにより、本規約に同意したものとみなします。
        </p>
      </PageHeader>

      <div className="doc">
        <p className="callout">
          この翻訳は参考用です。日本語訳と<Link href="/terms/">英語の原文</Link>が異なる場合は、英語の原文が優先します。
        </p>
        <section aria-labelledby="service">
          <h2 id="service">1. サービス</h2>
          <p>
            POSI は引用索引および学術誌ディレクトリです。その内容は、Crossref と OpenAlex のメタデータに、公開された<Link href={L('/methodology/')}>評価方法</Link>と<Link href={L('/editorial-policy/')}>編集方針</Link>に基づく POSI 独自の分類、評価およびランキングを組み合わせたものです。
          </p>
        </section>

        <section aria-labelledby="license">
          <h2 id="license">2. データとソフトウェアのライセンス</h2>
          <p>
            POSI のデータは CC BY 4.0 で提供し、POSI の出典を明記すれば再利用および再配布できます。第三者のメタデータには元のライセンスが適用されます。POSI のソフトウェアは MIT License で提供します。POSI の名称とロゴを、POSI による推奨を示唆する形で使用することは許諾していません。
          </p>
        </section>

        <section aria-labelledby="use">
          <h2 id="use">3. ランキングと証明書の利用</h2>
          <p>
            <Link href={L('/responsible-use/')}>責任ある利用</Link>の指針は、本規約の一部を構成します。収録証明書は、発行日時点で POSI に収録されている学術誌に文献が掲載されたことを証明するもので、<Link href={L('/certificate/verify/')}>証明書の検証</Link>ページで誰でも確認できます。証明書を改変すること、およびコアコレクションの認証を受けていないにもかかわらず、収録を認証として示すことは認められません。
          </p>
        </section>

        <section aria-labelledby="warranty">
          <h2 id="warranty">4. 無保証</h2>
          <p>POSI は「現状のまま」提供します。当社は、レコードを正確に保ち、誤りを速やかに訂正するよう努めますが、レコード、スコアまたはランキングが完全かつ最新であり、誤りがないことを保証しません。登録機関のデータは、提供されたとおりに表示します。</p>
        </section>

        <section aria-labelledby="liability">
          <h2 id="liability">5. 責任の制限</h2>
          <p>法令で認められる最大限の範囲において、Panorama Scholarly Group Ltd. は、POSI のデータ、ランキングまたは証明書への依拠により生じたいかなる損失についても責任を負いません。</p>
        </section>

        <section aria-labelledby="links">
          <h2 id="links">6. 外部サイト</h2>
          <p>POSI は、学術誌のウェブサイト、DOI リゾルバーその他のサービスにリンクしています。当社は、それらの内容および利用可能性について責任を負いません。</p>
        </section>

        <section aria-labelledby="law">
          <h2 id="law">7. 準拠法と変更</h2>
          <p>本規約は香港特別行政区の法律に準拠します。変更は本ページで公開します。ご質問は <a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a> にお送りください。</p>
        </section>
      </div>
    </div>
  )
}
