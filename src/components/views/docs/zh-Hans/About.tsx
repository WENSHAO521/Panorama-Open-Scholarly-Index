import Link from 'next/link'
import { localizedHref } from '@/i18n/alternates'
import type { Data } from '../en/About'

export function Page({ core, psg }: Data) {
  const L = (p: string) => localizedHref('zh-Hans', p)
  return (
    <div className="doc mt-12">
      <section aria-labelledby="provides">
        <h2 id="provides">服务内容</h2>
        <p>POSI 提供以下服务，全部免费开放，无需注册：</p>
        <ul>
          <li><Link href={L('/publications/')}>文献检索</Link>：覆盖逾 3 亿篇文献，支持引文导出，并提供开放获取版本链接。</li>
          <li><Link href={L('/journals/')}>期刊目录</Link>：涵盖全部收录期刊。每种期刊均设有独立记录页，列明其标识符、逐年发文量与被引量、学科分类、研究主题及排名。</li>
          <li><Link href={L('/core-collection/')}>核心合集</Link>：由申请认证并通过编辑评审的期刊组成。</li>
          <li><Link href={L('/rankings/')}>期刊引文排名</Link>：在各学科类别内按 PNCI 排名，列出引文排名、百分位、引文分区（C-Q1 至 C-Q4）与 POSI Zone。</li>
          <li><Link href={L('/certificate/')}>收录证书</Link>：向作者出具，任何人均可核验。</li>
          <li><Link href={L('/datasets/')}>数据下载</Link>：期刊目录、排名与期刊记录。</li>
        </ul>
      </section>

      <section aria-labelledby="coverage">
        <h2 id="coverage">收录范围</h2>
        <p>
          POSI 以期刊为收录对象，不收录单篇投稿。期刊凡拥有 ISSN，并在 Crossref 注册或由 OpenAlex 描述，即予收录。全部收录期刊均列入期刊目录；其中引文数据达到最低要求者，同时列入引文排名。核心合集为独立层级，期刊须提出认证申请方可入选。相关规则详见<Link href={L('/editorial-policy/')}>编辑政策</Link>。
        </p>
      </section>

      <section aria-labelledby="data">
        <h2 id="data">数据来源与更新周期</h2>
        <p>
          期刊元数据取自 Crossref 与 OpenAlex，每日更新；文献检索另外查询 DataCite 与 Zenodo。引文排名每年 12 月发布一次；核心合集期刊的 AJR 评级每月复核一次。两者均依据有版本号的评价方法进行，详见<Link href={L('/methodology/')}>评价方法</Link>。
        </p>
      </section>

      <section aria-labelledby="independence">
        <h2 id="independence">独立性与公正性</h2>
        <p>
          POSI 独立于 Web of Science、Scopus 与 DOAJ。期刊是否被上述或其他任何服务收录，与其能否被 POSI 收录、能否入选核心合集以及任何评分或排名均无关联。排名由有版本号的计算代码生成，任何出版商、编辑、赞助方或工作人员均无法人工修改已发布的结果。
        </p>
      </section>

      <section aria-labelledby="coi">
        <h2 id="coi">利益冲突</h2>
        <p>
          Panorama Scholarly Group Ltd. 既是 POSI 的出版方，也是学术期刊的出版商。在 {core} 种核心合集期刊中，有 {psg} 种由 Panorama Scholarly Group 出版。上述期刊与其他所有期刊适用相同的评审标准。敬请使用者在使用时考虑这一关系。相关期刊列于<Link href={L('/coi/')}>利益冲突声明</Link>。
        </p>
      </section>

      <section aria-labelledby="licensing">
        <h2 id="licensing">许可协议</h2>
        <p>
          POSI 为开源项目。POSI 数据以 CC BY 4.0 许可协议发布，软件以 MIT 许可证发布。第三方元数据仍适用其原有许可：OpenAlex 数据以 CC0 发布，Crossref 元数据可无限制使用。
        </p>
      </section>

      <section aria-labelledby="publisher">
        <h2 id="publisher">出版方与联系方式</h2>
        <address className="not-italic mt-3">
          <strong style={{ color: 'var(--ink)' }}>Panorama Scholarly Group Ltd.</strong><br />
          Room 1508, 15/F., Office Tower Two, Grand Plaza<br />
          625 Nathan Road, Kowloon, Hong Kong SAR<br />
          <a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a>
        </address>
        <p>
          来函将于两至三个工作日内获确认回复；认证评审于十至二十个工作日内完成。各类请求所应使用的邮件主题，详见<Link href={L('/contact/')}>联系我们</Link>。
        </p>
      </section>

      <section aria-labelledby="use">
        <h2 id="use">合理使用</h2>
        <p>
          期刊排名的评价对象为期刊，不衡量单篇论文或研究人员个人的水平，不应作为聘任、晋升或资助决定的唯一依据。详见<Link href={L('/responsible-use/')}>负责任使用</Link>。
        </p>
      </section>
    </div>
  )
}
