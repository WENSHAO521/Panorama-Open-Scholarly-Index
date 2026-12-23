import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { PosiGrades } from '@/components/PosiGrades'
import { AJR_RATING_SCALE } from '@/lib/evaluation/rules'
import { ZONE_SHARE } from '@/lib/evaluation/display'
import { RANKING_AVAILABLE } from '@/lib/rankings'
import { localizedHref } from '@/i18n/alternates'
import { keepWhole } from '../shared/Grades'

export const meta = {
  title: '如何解读 POSI 等级',
  description: 'POSI 等级徽章：核心合集层级、AJR 评级、引文分区与 POSI Zone 的含义及评定方式。',
}

const L = (p: string) => localizedHref('zh-Hans', p)

const ZONE_SHARE_ZH: Record<string, string> = { 1: '前 5%', 2: '前 5%–20%', 3: '前 20%–50%', 4: '后 50%' }

const PARTS_ZH: [string, string, string, React.ReactNode][] = [
  ['层级', 'Core · Indexed', 'Core（核心合集）期刊经申请认证并通过 PQF 编辑评估。其他所有在 Crossref 或 OpenAlex 登记的期刊均为 Indexed（收录），包括曾获认证、但在 PQF 复审中未达标的期刊。', <Link key="t" href={L('/editorial-policy/#certification')}>编辑政策</Link>],
  ['AJR', AJR_RATING_SCALE.map(([r]) => r).join(' · '), '依据公开证据给出的绝对生命周期评级，仅适用于核心合集期刊。它不是分区：多本期刊可以获得相同评级。', <Link key="a" href={L('/ratings/')}>AJR 评级</Link>],
  ['C-Q', 'C-Q1 · C-Q2 · C-Q3 · C-Q4', '引文分区：期刊在其 PSC 学科类别内的 PNCI 百分位，均分为四档。', <Link key="q" href={L('/methodology/#quartiles')}>引文分区</Link>],
  ['Zone', `${Object.keys(ZONE_SHARE).join(' · ')}`, `POSI Zone：对同一百分位的分层解读。${Object.keys(ZONE_SHARE).map(z => `Zone ${z} 为${ZONE_SHARE_ZH[z]}`).join('；')}。`, <Link key="z" href={L('/methodology/#zones')}>POSI Zone</Link>],
]

export function Page() {
  return (
    <div>
      <PageHeader locale="zh-Hans" title="如何解读 POSI 等级" crumbs={[{ label: 'POSI', href: L('/') }, { label: '评价方法', href: L('/methodology/') }, { label: 'POSI 等级' }]}>
        <p className="max-w-[68ch]">
          POSI 中的每本期刊都带有一枚等级徽章，在所有页面上保持一致：依次为收录层级、AJR 评级（仅核心合集期刊），以及已评定的引文分区与 POSI Zone。
        </p>
      </PageHeader>

      <div className="doc">
        <h2 id="examples">示例</h2>
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <PosiGrades locale="zh-Hans" size="md" tier="core" ajr="A−" quartile="Q1" zone={1} />
            <span style={{ color: 'var(--muted)' }}>已认证期刊，已评级并已排名</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <PosiGrades locale="zh-Hans" size="md" tier="indexed" quartile="Q3" zone={3} />
            <span style={{ color: 'var(--muted)' }}>收录期刊，已排名，未评级</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <PosiGrades locale="zh-Hans" size="md" tier="indexed" showEmpty />
            <span style={{ color: 'var(--muted)' }}>收录期刊，尚未排名</span>
          </div>
        </div>

        <h2 id="parts">各部分含义</h2>
        <div className="ledger-scroll">
          <table className="ledger ledger--stack">
            <thead><tr><th>部分</th><th>取值</th><th>含义</th><th>方法</th></tr></thead>
            <tbody>
              {PARTS_ZH.map(([part, values, meaning, link]) => (
                <tr key={part}>
                  <td className="font-medium whitespace-nowrap">{part}</td>
                  <td data-full data-l="取值" className="text-[15px] font-medium xl:whitespace-nowrap">{keepWhole(values)}</td>
                  <td data-full data-l="含义" className="text-[15px] sm:min-w-[200px]">{meaning}</td>
                  <td data-full data-l="方法" className="xl:whitespace-nowrap text-[15px]">{link}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          某一部分在评定之前不显示或显示为短横线。{!RANKING_AVAILABLE && '基于 PNCI-1.0 的首期引文排名将在下一个数据周期计算，在此之前任何期刊都没有 C-Q 或 Zone。'}暂定值标有“暂定”字样。
        </p>

        <h2 id="not">POSI 等级不是什么</h2>
        <ul>
          <li>
            POSI 等级不是 Web of Science 或 Scopus 的标签，与两者均无关联。POSI 不记录期刊是否被 SCIE、SSCI、AHCI 或 ESCI 收录；每个期刊页面都提供 Clarivate Master Journal List 的链接以供查询。对于 Scopus，每个期刊页面会显示 Elsevier 公开的 Scopus 来源列表中所载的期刊状态及列表日期，并链接至该期刊的 Scopus 页面。对于 PubMed，页面会显示期刊是否在 NLM 的 PubMed 引用期刊列表中，并链接至其 NLM Catalog 记录（其中注明 MEDLINE 收录情况）。
          </li>
          <li>POSI 等级描述的是期刊，而非单篇文章或研究人员。详见<Link href={L('/responsible-use/')}>负责任使用</Link>。</li>
          <li>任何出版商、编辑或资助方都无法手工更改等级。详见<Link href={L('/editorial-policy/')}>编辑政策</Link>。</li>
        </ul>
      </div>
    </div>
  )
}
