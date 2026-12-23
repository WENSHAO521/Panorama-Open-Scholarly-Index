import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'

export const meta = {
  title: '引用指標：PCI、PNCI および PCS',
  description: 'POSI の引用分析：PCI（掲載誌の引用影響度、コア収録誌のみ）、PNCI（分野、出版年および文献種別で正規化した、公式引用ランキングの指標）および PCS（Crossref に基づく補足的な指標）。',
}

const L = (p: string) => localizedHref('ja', p)

export function Page() {
  return (
    <div>
      <PageHeader locale="ja" title="引用指標：PCI、PNCI および PCS" crumbs={[{ label: 'POSI', href: L('/') }, { label: '評価方法', href: L('/methodology/') }, { label: '引用指標' }]}>
        <p className="max-w-[68ch]">
          PCI は POSI の引用分析を構成する指標の 1 つです。PNCI は、公式の主題別引用ランキングに用いる正規化された指標です。PCS は、独立した補足的な視点から引用を示します。
        </p>
      </PageHeader>

      <div className="doc">
        <h2 id="pci">PCI — POSI Citation Impact</h2>
        <p>
          2 年間の出版期間における学術誌の引用対象文献について、1 件当たりの被引用数を OpenAlex から算出します（<code>PCI-1.0</code>。5 年版の PCI-5 もあわせて算出します）。PCI は掲載誌の引用実績を示す指標です。分野による正規化を行わないため、分野間の比較には用いず、順位も決定しません。
        </p>
        <p>PCI はコアコレクションの指標であり、コア収録誌についてのみ示します。その他の収録誌に PCI はなく、引用実績は PNCI と PCS で示します。</p>
        <h2 id="pnci">PNCI — POSI Normalized Citation Indicator</h2>
        <p className="formula">PNCI = (1 / n) × Σ C<sub>i</sub> / E(field<sub>i</sub>, year<sub>i</sub>, type<sub>i</sub>)</p>
        <p>
          適格文献ごとに、被引用数を同じ PSC 分野、出版年および文献種別のすべての文献の平均被引用数で割り、その比を学術誌の文献全体で平均します。1.00 が比較対象群の平均です。すべての文献を同種の文献と比較するため、大規模な学術誌が規模によって上位になることはなく、古い文献が新しい文献より重視されることもありません（<code>PNCI-1.0</code>）。
        </p>
        <p>
          <strong>引用四分位と POSI Zone は、対象となる PSC 分野内の PNCI パーセンタイルに基づきます。</strong><Link href={L('/methodology/#ranking')}>ランキングの方法</Link>をご覧ください。
        </p>
        <h2 id="pcs">PCS — POSI Citation Score</h2>
        <p>指標の年に先立つ 4 つの暦年における学術誌の引用対象文献について、Crossref の平均被引用数を示します（<code>PCS-1.0</code>）。OpenAlex から独立した視点で引用実績を示す指標です。</p>
        <p><strong>PCS は補足的な引用指標であり、POSI の公式な引用順位、引用パーセンタイル、引用四分位または POSI Zone を決定しません。</strong></p>
        <h2 id="reading">3 つの指標の読み方</h2>
        <ul>
          <li>3 つの指標は並べて表示します。平均したり、互いの補正に用いたりすることはありません。</li>
          <li>総被引用数は学術誌を記述する情報として示すものであり、順位を決定することはありません。</li>
          <li>引用指標は引用実績を測るものであり、学術的な質のすべての側面を測るものではありません。</li>
        </ul>
      </div>
    </div>
  )
}
