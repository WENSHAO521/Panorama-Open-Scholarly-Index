import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'

export const meta = {
  title: '負責任使用',
  description: 'POSI 期刊排名、認證與資料的適當用途與應避免的用途。',
}

const L = (p: string) => localizedHref('zh-Hant', p)

export function Page() {
  return (
    <div>
      <PageHeader locale="zh-Hant" title="負責任使用" crumbs={[{ label: 'POSI', href: L('/') }, { label: '關於', href: L('/about/') }, { label: '負責任使用' }]}>
        <p className="max-w-[68ch]">
          POSI 遵循《舊金山科研評價宣言》（DORA）與《萊頓宣言》的原則：期刊層面的指標描述的是期刊，不應替代對單篇文章或研究人員的評判。
        </p>
      </PageHeader>

      <div className="doc">
        <section aria-labelledby="appropriate">
          <h2 id="appropriate">適當用途</h2>
          <ul>
            <li>尋找和識別期刊，查核其 ISSN、出版商、開放取用狀態與登記記錄。</li>
            <li>在同一學科類別內按引文表現比較期刊，依據 PNCI 類別排名、百分位、引文分區與 POSI Zone。</li>
            <li>確認期刊已被收錄，或已獲核心合集認證。</li>
            <li>以收錄證書證明某篇文獻發表於被收錄的期刊。</li>
            <li>在 CC BY 4.0 授權下使用資料開展學術出版研究。</li>
          </ul>
        </section>

        <section aria-labelledby="inappropriate">
          <h2 id="inappropriate">應避免的用途</h2>
          <ul>
            <li>以文章所載期刊的排名評判單篇文章或研究人員。</li>
            <li>將 POSI 排名作為招聘、晉升、終身教職或資助決定的唯一依據。</li>
            <li>跨學科類別比較引文分區、Zone 或原始引文得分，因為各學科的引用習慣不同。</li>
            <li>將 POSI 引文分區（C-Q1 至 C-Q4）等同於其他機構發布的分區。</li>
            <li>將 PQF 得分視為排名，或將 AJR 評級（A+ 至 D）視為分區。</li>
            <li>將收錄視為對期刊所發表每篇文章的認可。</li>
          </ul>
        </section>

        <section aria-labelledby="limits">
          <h2 id="limits">已知侷限</h2>
          <ul>
            <li>引文資料來自 Crossref，取決於出版商存繳的內容，因此不同出版商與領域的覆蓋程度不一。</li>
            <li>學科分類依據 OpenAlex 主題計算。學科歸屬不明確的期刊不參與類別排名。</li>
            <li>新創辦或規模較小的期刊，其引文估計可能不穩定。POSI 設有最低樣本量、覆蓋率與類別規模要求，未完全滿足要求的排名標註為暫定。</li>
            <li>PNCI 能夠減小但無法消除學科差異與資料庫覆蓋差異；引文指標衡量的是引文表現，並不涵蓋學術品質的所有維度。</li>
            <li>Panorama Scholarly Group 既出版 POSI，也出版其收錄的部分期刊。詳見<Link href={L('/coi/')}>利益衝突聲明</Link>。</li>
          </ul>
          <p>各項資料的生成方式詳見<Link href={L('/methodology/')}>評價方法</Link>。</p>
        </section>

        <section aria-labelledby="cite">
          <h2 id="cite">引用 POSI</h2>
          <p className="formula">Panorama Open Scholarly Index (POSI). Panorama Scholarly Group Ltd. https://posi.panorama-sg.com. Accessed [date].</p>
          <p>
            再利用資料時，請同時註明各記錄所示的原始來源，例如 Crossref 與 OpenAlex。授權說明見<Link href={L('/docs/data/#license')}>資料來源與取得</Link>。
          </p>
        </section>
      </div>
    </div>
  )
}
