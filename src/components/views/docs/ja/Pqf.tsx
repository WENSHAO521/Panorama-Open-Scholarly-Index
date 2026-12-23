import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { PQF_FACTORS, PQF_STATUS } from '@/i18n/pages/ja/terms'
import { PQF_STATUS_BANDS } from '@/lib/evaluation/rules'
import { FACTORS } from '../shared/Pqf'

export const meta = {
  title: 'PQF：コアコレクションの収録資格',
  description: 'POSI Quality Framework（PQF）は、0～100 のスコアと、適格、要審査、根拠不足、不適格のステータスにより、コアコレクションの収録資格を判定します。PQF はランキングではありません。',
}

const L = (p: string) => localizedHref('ja', p)

export function Page() {
  return (
    <div>
      <PageHeader locale="ja" title="PQF：コアコレクションの収録資格" crumbs={[{ label: 'POSI', href: L('/') }, { label: '評価方法', href: L('/methodology/') }, { label: 'PQF' }]}>
        <p className="max-w-[68ch]">
          POSI Quality Framework は、学術誌をコアコレクションに収録、または継続して収録できるかという 1 つの問いに答えます。
        </p>
      </PageHeader>

      <div className="doc">
        <p><strong>PQF は資格と品質の枠組みに関する評価です。引用ランキングの指標ではなく、引用四分位や POSI Zone を決定しません。</strong></p>
        <h2 id="score">スコア</h2>
        <p>6 つの要素、合計 100 点です。公開された根拠に基づき、基準ごとに充足の有無を判定します。</p>
        <div className="ledger-scroll max-w-[480px]">
          <table className="ledger">
            <thead><tr><th>要素</th><th className="num">配点</th></tr></thead>
            <tbody>{FACTORS.map(([c, , pts], i) => <tr key={c}><td><span className="font-mono text-[14px] mr-2">{c}</span>{PQF_FACTORS[i]}</td><td className="text-right font-mono">{pts}</td></tr>)}</tbody>
          </table>
        </div>
        <h2 id="status">ステータス</h2>
        <div className="ledger-scroll max-w-[480px]">
          <table className="ledger">
            <thead><tr><th>PQF スコア</th><th>ステータス</th></tr></thead>
            <tbody>
              {PQF_STATUS_BANDS.map(([s, min], i) => (
                <tr key={s}><td className="font-mono text-[14px]">{i === 0 ? `≥ ${min}` : min === 0 ? `< ${PQF_STATUS_BANDS[i - 1][1]}` : `${min}–${(PQF_STATUS_BANDS[i - 1][1] - 0.01).toFixed(2)}`}</td><td>{PQF_STATUS[s]}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <h2 id="use">用途</h2>
        <ul>
          <li>PQF を、学術誌の順位付け、引用四分位や POSI Zone の付与、または学術的影響力の主張に用いることはありません。</li>
          <li>絞り込み条件（例：PQF ≥ 70）として使用できますが、既定の並び順には用いません。</li>
          <li>以前の PQF レコードに残る文字による等級は公開しません。</li>
        </ul>
        <p>
          収録、審査および異議申し立て：<Link href={L('/editorial-policy/#certification')}>編集方針</Link>。PQF と AJR および引用ランキングとの関係：<Link href={L('/methodology/#architecture')}>評価方法</Link>。
        </p>
      </div>
    </div>
  )
}
