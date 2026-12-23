import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'

export const meta = {
  title: '引文指標：PCI、PNCI 與 PCS',
  description: 'POSI 引文分析：PCI（來源引文影響力，僅適用於核心合集期刊）、PNCI（按領域、年份與文獻類型標準化，是官方引文排名所用指標）以及 PCS（基於 Crossref 的補充指標）。',
}

const L = (p: string) => localizedHref('zh-Hant', p)

export function Page() {
  return (
    <div>
      <PageHeader locale="zh-Hant" title="引文指標：PCI、PNCI 與 PCS" crumbs={[{ label: 'POSI', href: L('/') }, { label: '評價方法', href: L('/methodology/') }, { label: '引文指標' }]}>
        <p className="max-w-[68ch]">
          PCI 是 POSI 引文分析的組成部分之一。PNCI 是官方學科引文排名所用的標準化指標。PCS 提供獨立的補充性引文視角。
        </p>
      </PageHeader>
      <div className="doc">
        <h2 id="pci">PCI：POSI 引文影響力（POSI Citation Impact）</h2>
        <p>
          期刊在兩年出版視窗內可引文獻的篇均被引次數，資料來自 OpenAlex（<code>PCI-1.0</code>；同時計算五年版本 PCI-5）。PCI 是來源引文表現指標，未按領域標準化，因此不作跨領域比較，也不決定排名。
        </p>
        <p>
          PCI 是核心合集指標，僅對核心合集期刊報告。收錄期刊沒有 PCI，其引文表現由 PNCI 與 PCS 體現。
        </p>
        <h2 id="pnci">PNCI：POSI 標準化引文指標（POSI Normalized Citation Indicator）</h2>
        <p className="formula">PNCI = (1 / n) × Σ C<sub>i</sub> / E(field<sub>i</sub>, year<sub>i</sub>, type<sub>i</sub>)</p>
        <p>
          每篇合格文獻的被引次數除以同一 PSC 領域、同一出版年份、同一文獻類型全部文獻的平均被引次數，再對期刊所有文獻的比值取平均。1.00 即對照組的平均水準。由於每篇文獻都與同類文獻比較，大型期刊不會因規模而排名靠前，較早的文獻也不會壓過近期文獻（<code>PNCI-1.0</code>）。
        </p>
        <p><strong>引文分區與 POSI Zone 依據期刊在合格 PSC 類別內的 PNCI 百分位劃定。</strong>詳見<Link href={L('/methodology/#ranking')}>排名方法</Link>。</p>
        <h2 id="pcs">PCS：POSI 引文得分（POSI Citation Score）</h2>
        <p>
          期刊在指標年份之前四個完整年度內可引文獻的 Crossref 平均被引次數（<code>PCS-1.0</code>），提供獨立於 OpenAlex 的引文表現視角。
        </p>
        <p><strong>PCS 是補充性引文指標，不決定 POSI 官方引文排名、引文百分位、引文分區或 POSI Zone。</strong></p>
        <h2 id="reading">三項指標的解讀</h2>
        <ul>
          <li>三項指標並列展示，從不取平均，也不相互校正。</li>
          <li>總被引次數僅用於描述期刊，從不決定排名。</li>
          <li>引文指標衡量的是引文表現，並不涵蓋學術品質的所有維度。</li>
        </ul>
      </div>
    </div>
  )
}
