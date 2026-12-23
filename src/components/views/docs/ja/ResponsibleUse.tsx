import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'

export const meta = {
  title: '責任ある利用',
  description: 'POSI の学術誌ランキング、認証およびデータの適切な利用方法と、避けるべき利用方法。',
}

const L = (p: string) => localizedHref('ja', p)

export function Page() {
  return (
    <div>
      <PageHeader locale="ja" title="責任ある利用" crumbs={[{ label: 'POSI', href: L('/') }, { label: '概要', href: L('/about/') }, { label: '責任ある利用' }]}>
        <p className="max-w-[68ch]">
          POSI は、研究評価に関するサンフランシスコ宣言（DORA）およびライデン声明の原則に従います。学術誌単位の指標は学術誌を示すものであり、個々の論文や研究者に関する判断の代わりとすべきではありません。
        </p>
      </PageHeader>

      <div className="doc">
        <section aria-labelledby="appropriate">
          <h2 id="appropriate">適切な利用</h2>
          <ul>
            <li>学術誌を検索、特定し、ISSN、出版社、オープンアクセスの状況および登録機関のレコードを確認すること。</li>
            <li>PNCI による分野内順位、パーセンタイル、引用四分位および POSI Zone を用いて、同じ主題分野内の学術誌の引用実績を比較すること。</li>
            <li>学術誌が収録されていること、またはコアコレクションの認証を受けていることを確認すること。</li>
            <li>文献が収録誌に掲載されていることを、収録証明書により示すこと。</li>
            <li>CC BY 4.0 に基づきデータを利用して、学術出版を研究すること。</li>
          </ul>
        </section>

        <section aria-labelledby="inappropriate">
          <h2 id="inappropriate">避けるべき利用</h2>
          <ul>
            <li>掲載誌の順位により、個々の論文や研究者を評価すること。</li>
            <li>POSI のランキングを、採用、昇進、終身在職権または研究助成の決定における唯一の根拠とすること。</li>
            <li>引用の慣行が異なる主題分野の間で、引用四分位、Zone または引用スコアの値を比較すること。</li>
            <li>POSI の引用四分位（C-Q1～C-Q4）を、他のサービスが公開する四分位と同等とみなすこと。</li>
            <li>PQF スコアを順位として、または AJR 評価（A+～D）を四分位として解釈すること。</li>
            <li>収録を、学術誌が掲載するすべての論文に対する保証とみなすこと。</li>
          </ul>
        </section>

        <section aria-labelledby="limits">
          <h2 id="limits">既知の限界</h2>
          <ul>
            <li>被引用数は Crossref のデータであり、出版社の登録内容に依存するため、網羅性は出版社や分野によって異なります。</li>
            <li>主題分類は OpenAlex のトピックから算出します。主題が明確でない学術誌は、分野別に順位付けしません。</li>
            <li>新しい学術誌や小規模な学術誌では、引用の推定値が不安定になることがあります。POSI は標本数、網羅率および分野の規模に最低要件を設け、これを完全には満たさない順位を暫定と表示します。</li>
            <li>PNCI は、分野間の差やデータベースの網羅性の差を縮小しますが、取り除くことはできません。引用指標は引用実績を測るものであり、学術的な質のすべての側面を測るものではありません。</li>
            <li>Panorama Scholarly Group は、POSI と、POSI が収録する学術誌の一部の両方を発行しています。<Link href={L('/coi/')}>利益相反の開示</Link>をご覧ください。</li>
          </ul>
          <p>各数値の算出方法は<Link href={L('/methodology/')}>評価方法</Link>に定めています。</p>
        </section>

        <section aria-labelledby="cite">
          <h2 id="cite">POSI の引用</h2>
          <p className="formula" lang="en">Panorama Open Scholarly Index (POSI). Panorama Scholarly Group Ltd. https://posi.panorama-sg.com. Accessed [date].</p>
          <p>
            データを再利用する際は、Crossref や OpenAlex など、各レコードに示された元の出典もあわせて明記してください。ライセンスについては<Link href={L('/docs/data/#license')}>データの出典と利用</Link>に記載しています。
          </p>
        </section>
      </div>
    </div>
  )
}
