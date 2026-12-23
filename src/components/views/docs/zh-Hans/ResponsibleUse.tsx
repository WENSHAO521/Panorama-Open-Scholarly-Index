import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'

export const meta = {
  title: '负责任使用',
  description: 'POSI 期刊排名、认证与数据的适当用途与应避免的用途。',
}

const L = (p: string) => localizedHref('zh-Hans', p)

export function Page() {
  return (
    <div>
      <PageHeader locale="zh-Hans" title="负责任使用" crumbs={[{ label: 'POSI', href: L('/') }, { label: '关于', href: L('/about/') }, { label: '负责任使用' }]}>
        <p className="max-w-[68ch]">
          POSI 遵循《旧金山科研评价宣言》（DORA）与《莱顿宣言》的原则：期刊层面的指标描述的是期刊，不应替代对单篇文章或研究人员的评判。
        </p>
      </PageHeader>

      <div className="doc">
        <section aria-labelledby="appropriate">
          <h2 id="appropriate">适当用途</h2>
          <ul>
            <li>查找和识别期刊，核查其 ISSN、出版商、开放获取状态与登记记录。</li>
            <li>在同一学科类别内按引文表现比较期刊，依据 PNCI 类别排名、百分位、引文分区与 POSI Zone。</li>
            <li>确认期刊已被收录，或已获核心合集认证。</li>
            <li>以收录证书证明某篇文献发表于被收录的期刊。</li>
            <li>在 CC BY 4.0 许可下使用数据开展学术出版研究。</li>
          </ul>
        </section>

        <section aria-labelledby="inappropriate">
          <h2 id="inappropriate">应避免的用途</h2>
          <ul>
            <li>以文章所载期刊的排名评判单篇文章或研究人员。</li>
            <li>将 POSI 排名作为招聘、晋升、终身教职或资助决定的唯一依据。</li>
            <li>跨学科类别比较引文分区、Zone 或原始引文得分，因为各学科的引用习惯不同。</li>
            <li>将 POSI 引文分区（C-Q1 至 C-Q4）等同于其他机构发布的分区。</li>
            <li>将 PQF 得分视为排名，或将 AJR 评级（A+ 至 D）视为分区。</li>
            <li>将收录视为对期刊所发表每篇文章的认可。</li>
          </ul>
        </section>

        <section aria-labelledby="limits">
          <h2 id="limits">已知局限</h2>
          <ul>
            <li>引文数据来自 Crossref，取决于出版商存缴的内容，因此不同出版商与领域的覆盖程度不一。</li>
            <li>学科分类依据 OpenAlex 主题计算。学科归属不明确的期刊不参与类别排名。</li>
            <li>新创办或规模较小的期刊，其引文估计可能不稳定。POSI 设有最低样本量、覆盖率与类别规模要求，未完全满足要求的排名标注为暂定。</li>
            <li>PNCI 能够减小但无法消除学科差异与数据库覆盖差异；引文指标衡量的是引文表现，并不涵盖学术质量的所有维度。</li>
            <li>Panorama Scholarly Group 既出版 POSI，也出版其收录的部分期刊。详见<Link href={L('/coi/')}>利益冲突声明</Link>。</li>
          </ul>
          <p>各项数据的生成方式详见<Link href={L('/methodology/')}>评价方法</Link>。</p>
        </section>

        <section aria-labelledby="cite">
          <h2 id="cite">引用 POSI</h2>
          <p className="formula">Panorama Open Scholarly Index (POSI). Panorama Scholarly Group Ltd. https://posi.panorama-sg.com. Accessed [date].</p>
          <p>
            再利用数据时，请同时注明各记录所示的原始来源，例如 Crossref 与 OpenAlex。许可说明见<Link href={L('/docs/data/#license')}>数据来源与获取</Link>。
          </p>
        </section>
      </div>
    </div>
  )
}
