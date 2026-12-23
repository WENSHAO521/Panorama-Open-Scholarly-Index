import Link from 'next/link'
import { localizedHref } from '@/i18n/alternates'
import type { Data } from '../en/About'

const L = (p: string) => localizedHref('ja', p)

export function Page({ core, psg }: Data) {
  return (
    <div className="doc mt-12">
      <section aria-labelledby="provides">
        <h2 id="provides">サービス</h2>
        <p>POSI は次のサービスを提供します。いずれも登録不要で、無料で利用できます。</p>
        <ul>
          <li><Link href={L('/publications/')}>文献検索</Link>：3 億件以上の著作物を検索し、引用の書き出しやオープンアクセス版への移動ができます。</li>
          <li><Link href={L('/journals/')}>学術誌ディレクトリ</Link>：すべての収録誌を掲載します。各学術誌の専用レコードに、識別子、年別の出版数と被引用数、主題分類、研究トピックおよび順位を示します。</li>
          <li><Link href={L('/core-collection/')}>コアコレクション</Link>：認証を申請し、編集評価に合格した学術誌で構成されます。</li>
          <li><Link href={L('/rankings/')}>学術誌引用ランキング</Link>：主題分野内で PNCI により順位付けし、引用順位、パーセンタイル、引用四分位（C-Q1～C-Q4）および POSI Zone を示します。</li>
          <li><Link href={L('/certificate/')}>収録証明書</Link>：著者に発行し、誰でも検証できます。</li>
          <li><Link href={L('/datasets/')}>データのダウンロード</Link>：学術誌ディレクトリ、ランキングおよび学術誌レコードを提供します。</li>
        </ul>
      </section>

      <section aria-labelledby="coverage">
        <h2 id="coverage">収録範囲</h2>
        <p>
          POSI は学術誌を収録するものであり、個別の投稿を収録するものではありません。ISSN を持ち、Crossref に登録されているか OpenAlex に記載されている学術誌が収録されます。すべての収録誌は学術誌ディレクトリに掲載され、引用データが最低要件を満たすものは引用ランキングにも掲載されます。コアコレクションは別の区分であり、認証の申請を経た場合に限り収録されます。適用される規則は<Link href={L('/editorial-policy/')}>編集方針</Link>に定めています。
        </p>
      </section>

      <section aria-labelledby="data">
        <h2 id="data">データの出典と更新日程</h2>
        <p>
          学術誌のメタデータは Crossref と OpenAlex から取得し、毎日更新します。文献検索ではこれらに加えて DataCite と Zenodo を利用します。引用ランキングは毎年 12 月に公開し、コア収録誌の AJR 評価は毎月見直します。いずれも、<Link href={L('/methodology/')}>評価方法</Link>に記載されたバージョン管理された方法に基づいて作成します。
        </p>
      </section>

      <section aria-labelledby="independence">
        <h2 id="independence">独立性と公正性</h2>
        <p>
          POSI は Web of Science、Scopus および DOAJ から独立しています。これらを含む他のサービスへの収録は、POSI への収録、コアコレクションへの採択、スコアおよび順位のいずれにも影響しません。ランキングはバージョン管理された計算コードによって生成され、出版社、編集者、出資者および職員のいずれも、公開された結果を手動で変更することはできません。
        </p>
      </section>

      <section aria-labelledby="coi">
        <h2 id="coi">利益相反</h2>
        <p>
          Panorama Scholarly Group Ltd. は POSI の発行者であると同時に、学術誌の発行者でもあります。コア収録誌 {core} 誌のうち {psg} 誌は Panorama Scholarly Group が発行しています。これらの学術誌は、他のすべての学術誌と同じ基準で評価されます。利用にあたっては、この関係を考慮してください。該当する学術誌は<Link href={L('/coi/')}>利益相反の開示</Link>に掲載しています。
        </p>
      </section>

      <section aria-labelledby="licensing">
        <h2 id="licensing">ライセンス</h2>
        <p>
          POSI はオープンソースです。POSI のデータは CC BY 4.0、ソフトウェアは MIT License で公開しています。第三者のメタデータには元のライセンスが適用されます。OpenAlex のデータは CC0 で公開され、Crossref のメタデータは制限なく提供されています。
        </p>
      </section>

      <section aria-labelledby="publisher">
        <h2 id="publisher">発行者と連絡先</h2>
        <address className="not-italic mt-3" lang="en">
          <strong style={{ color: 'var(--ink)' }}>Panorama Scholarly Group Ltd.</strong><br />
          Room 1508, 15/F., Office Tower Two, Grand Plaza<br />
          625 Nathan Road, Kowloon, Hong Kong SAR<br />
          <a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a>
        </address>
        <p>お問い合わせには 2～3 営業日以内に受領を通知します。認証審査は 10～20 営業日以内に完了します。用件ごとの件名は<Link href={L('/contact/')}>お問い合わせ</Link>に記載しています。</p>
      </section>

      <section aria-labelledby="use">
        <h2 id="use">適切な利用</h2>
        <p>
          学術誌ランキングは学術誌を評価するものであり、個々の論文や研究者の質を測るものではありません。採用、昇進または研究助成の決定における唯一の根拠として用いるべきではありません。詳しい指針は<Link href={L('/responsible-use/')}>責任ある利用</Link>に示しています。
        </p>
      </section>
    </div>
  )
}
