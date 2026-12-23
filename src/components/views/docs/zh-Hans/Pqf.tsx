import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { PQF_STATUS_BANDS } from '@/lib/evaluation/rules'
import { localizedHref } from '@/i18n/alternates'
import { FACTORS } from '../shared/Pqf'

export const meta = {
  title: 'PQF：核心合集准入资格',
  description: 'POSI 质量框架（PQF）决定核心合集准入资格：0–100 分的得分，以及“符合条件”“需复核”“证据不足”或“不符合条件”四种状态。PQF 不是排名。',
}

const L = (p: string) => localizedHref('zh-Hans', p)

const FACTOR_ZH: Record<string, string> = {
  JTF: '期刊透明度', MQF: '元数据质量', EGF: '编辑治理', TDF: '技术可发现性', CVF: '引文可见度', RIF: '科研诚信',
}

const STATUS_ZH: Record<string, string> = { eligible: '符合条件', review_required: '需复核', insufficient_evidence: '证据不足', not_eligible: '不符合条件' }

export function Page() {
  return (
    <div>
      <PageHeader locale="zh-Hans" title="PQF：核心合集准入资格" crumbs={[{ label: 'POSI', href: L('/') }, { label: '评价方法', href: L('/methodology/') }, { label: 'PQF' }]}>
        <p className="max-w-[68ch]">
          POSI 质量框架（POSI Quality Framework）只回答一个问题：期刊能否进入或继续保留在核心合集中？
        </p>
      </PageHeader>
      <div className="doc">
        <p><strong>PQF 是资格与质量框架评估，并非引文排名指标，不决定引文分区或 POSI Zone。</strong></p>
        <h2 id="score">得分</h2>
        <p>共六个因子，总计 100 分。每项标准依据公开证据判定为满足或不满足。</p>
        <div className="ledger-scroll max-w-[480px]">
          <table className="ledger">
            <thead><tr><th>因子</th><th className="num">分值</th></tr></thead>
            <tbody>{FACTORS.map(([c, , pts]) => <tr key={c}><td><span className="font-mono text-[14px] mr-2">{c}</span>{FACTOR_ZH[c]}</td><td className="text-right font-mono">{pts}</td></tr>)}</tbody>
          </table>
        </div>
        <h2 id="status">状态</h2>
        <div className="ledger-scroll max-w-[480px]">
          <table className="ledger">
            <thead><tr><th>PQF 得分</th><th>状态</th></tr></thead>
            <tbody>
              {PQF_STATUS_BANDS.map(([s, min], i) => (
                <tr key={s}><td className="font-mono text-[14px]">{i === 0 ? `≥ ${min}` : min === 0 ? `< ${PQF_STATUS_BANDS[i - 1][1]}` : `${min}–${(PQF_STATUS_BANDS[i - 1][1] - 0.01).toFixed(2)}`}</td><td>{STATUS_ZH[s]}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <h2 id="use">用途</h2>
        <ul>
          <li>PQF 从不用于期刊排名、划定引文分区或 POSI Zone，也不用于宣称学术影响力。</li>
          <li>PQF 可用作筛选条件（例如 PQF ≥ 70），但从不作为默认排序。</li>
          <li>旧版 PQF 记录中保留的字母等级不予发布。</li>
        </ul>
        <p>
          准入、复核与申诉：见<Link href={L('/editorial-policy/#certification')}>编辑政策</Link>。PQF 与 AJR 及引文排名的关系：见<Link href={L('/methodology/#architecture')}>评价方法</Link>。
        </p>
      </div>
    </div>
  )
}
