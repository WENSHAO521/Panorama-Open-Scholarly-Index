import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { PQF_STATUS_BANDS } from '@/lib/evaluation/rules'
import { localizedHref } from '@/i18n/alternates'
import { FACTORS } from '../shared/Pqf'

export const meta = {
  title: 'PQF：核心合集准入資格',
  description: 'POSI 品質框架（PQF）決定核心合集准入資格：0–100 分的得分，以及「符合條件」「需複核」「證據不足」或「不符合條件」四種狀態。PQF 不是排名。',
}

const L = (p: string) => localizedHref('zh-Hant', p)

const FACTOR_ZH_HANT: Record<string, string> = {
  JTF: '期刊透明度', MQF: '後設資料品質', EGF: '編輯治理', TDF: '技術可發現性', CVF: '引文可見度', RIF: '研究誠信',
}

const STATUS_ZH_HANT: Record<string, string> = { eligible: '符合條件', review_required: '需複核', insufficient_evidence: '證據不足', not_eligible: '不符合條件' }

export function Page() {
  return (
    <div>
      <PageHeader locale="zh-Hant" title="PQF：核心合集准入資格" crumbs={[{ label: 'POSI', href: L('/') }, { label: '評價方法', href: L('/methodology/') }, { label: 'PQF' }]}>
        <p className="max-w-[68ch]">
          POSI 品質框架（POSI Quality Framework）只回答一個問題：期刊能否進入或繼續保留在核心合集中？
        </p>
      </PageHeader>
      <div className="doc">
        <p><strong>PQF 是資格與品質框架評估，並非引文排名指標，不決定引文分區或 POSI Zone。</strong></p>
        <h2 id="score">得分</h2>
        <p>共六個因子，總計 100 分。每項標準依據公開證據判定為滿足或不滿足。</p>
        <div className="ledger-scroll max-w-[480px]">
          <table className="ledger">
            <thead><tr><th>因子</th><th className="num">分值</th></tr></thead>
            <tbody>{FACTORS.map(([c, , pts]) => <tr key={c}><td><span className="font-mono text-[14px] mr-2">{c}</span>{FACTOR_ZH_HANT[c]}</td><td className="text-right font-mono">{pts}</td></tr>)}</tbody>
          </table>
        </div>
        <h2 id="status">狀態</h2>
        <div className="ledger-scroll max-w-[480px]">
          <table className="ledger">
            <thead><tr><th>PQF 得分</th><th>狀態</th></tr></thead>
            <tbody>
              {PQF_STATUS_BANDS.map(([s, min], i) => (
                <tr key={s}><td className="font-mono text-[14px]">{i === 0 ? `≥ ${min}` : min === 0 ? `< ${PQF_STATUS_BANDS[i - 1][1]}` : `${min}–${(PQF_STATUS_BANDS[i - 1][1] - 0.01).toFixed(2)}`}</td><td>{STATUS_ZH_HANT[s]}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <h2 id="use">用途</h2>
        <ul>
          <li>PQF 從不用於期刊排名、劃定引文分區或 POSI Zone，也不用於宣稱學術影響力。</li>
          <li>PQF 可用作篩選條件（例如 PQF ≥ 70），但從不作為預設排序。</li>
          <li>舊版 PQF 記錄中保留的字母等級不予發布。</li>
        </ul>
        <p>
          准入、複核與申訴：見<Link href={L('/editorial-policy/#certification')}>編輯政策</Link>。PQF 與 AJR 及引文排名的關係：見<Link href={L('/methodology/#architecture')}>評價方法</Link>。
        </p>
      </div>
    </div>
  )
}
