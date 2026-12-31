import Link from 'next/link'
import { PSG_JOURNALS, getCoreCollection } from '@/lib/data'
import { PageHeader } from '@/components/db'
import { RelatedPartySections } from '@/components/RelatedParty'
import { localizedHref } from '@/i18n/alternates'

export const meta = {
  title: '利益冲突声明',
  description: 'Panorama Scholarly Group 既出版 POSI，也出版学术期刊。本声明列出这些期刊及所适用的保障措施。',
}

const L = (p: string) => localizedHref('zh-Hans', p)

export function Page() {
  const psg = PSG_JOURNALS.slice().sort((a, b) => a.title.localeCompare(b.title))
  const core = getCoreCollection().length

  return (
    <div>
      <PageHeader locale="zh-Hans" title="利益冲突声明" crumbs={[{ label: 'POSI', href: L('/') }, { label: '关于', href: L('/about/') }, { label: '利益冲突声明' }]}>
        <p className="max-w-[68ch]">
          Panorama Scholarly Group Ltd. 既出版 POSI，也出版学术期刊。在 {core} 本核心合集期刊中，有 {psg.length} 本由 Panorama Scholarly Group 出版。
        </p>
      </PageHeader>

      <div className="doc">
        <section aria-labelledby="safeguards">
          <h2 id="safeguards">保障措施</h2>
          <ul>
            <li>Panorama Scholarly Group 出版的期刊与其他所有期刊一样，按相同的 PQF 标准评估，不作任何权重调整。</li>
            <li>排名、百分位与分区均由带版本号的计算代码依据登记机构数据生成。例行计算以外的任何更改，都必须连同证据记入公开登记册。</li>
            <li>每项评估都基于公开证据，任何人都可以对照期刊网站及其 Crossref 与 OpenAlex 记录进行核查。</li>
            <li>此关系已在“关于”页面及本页披露，相关期刊列于下表。</li>
          </ul>
          <p>
            读者在解读这些期刊的结果时应考虑这一关系，选择投稿期刊时也不应仅依赖 POSI 的结果。
          </p>
        </section>

        <section aria-labelledby="journals">
          <h2 id="journals">Panorama Scholarly Group 出版的期刊</h2>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>期刊</th><th>ISSN</th></tr></thead>
              <tbody>
                {psg.map(j => (
                  <tr key={j.id}>
                    <td><Link href={L(`/journal/${j.journal_code}/`)} className="name">{j.title}</Link></td>
                    <td className="font-mono text-[14px] whitespace-nowrap">{j.issn_online ?? j.issn_print ?? '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <RelatedPartySections locale="zh-Hans" />

        <section aria-labelledby="concerns">
          <h2 id="concerns">提出疑虑</h2>
          <p>
            对任何期刊评估的疑虑，可发送至 <a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a>，并按
            <Link href={L('/editorial-policy/#appeals')}>编辑政策</Link>中的申诉程序处理。
          </p>
        </section>
      </div>
    </div>
  )
}
