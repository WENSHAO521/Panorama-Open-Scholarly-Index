import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { AjrCommon } from '@/components/AjrPage'
import { DIMENSIONS } from '../shared/AjrEarlyStage'

export const meta = {
  title: 'AJR-E：初期段階学術誌評価',
  description: 'AJR-E は、創刊後 12～59 か月の学術誌を、根拠に基づく 7 つの領域で評価し、AJR スコア（0～100）と AJR 評価（A+～D）で示します。',
}

const L = (p: string) => localizedHref('ja', p)

const DIMENSION_NAMES = ['編集ガバナンスと査読', '研究公正と出版倫理', 'メタデータとデジタル出版基盤', '刊行の安定性と運営実績', '学術成果の質に関する指標', '学術的な到達範囲と集中度', 'オープン性、データおよび透明性']

export function Page() {
  return (
    <div>
      <PageHeader locale="ja" title="AJR-E：初期段階学術誌評価" crumbs={[{ label: 'POSI', href: L('/') }, { label: 'AJR', href: L('/ratings/') }, { label: 'AJR-E' }]}>
        <p className="max-w-[68ch]">
          創刊後 12～59 か月の学術誌に適用します（2026 年 10 月の再評価から <code>AJR-E-1.2</code>、それ以前は <code>AJR-E-1.1</code>）。
        </p>
      </PageHeader>

      <div className="doc">
        <h2 id="dimensions">評価領域</h2>
        <div className="ledger-scroll max-w-[560px]">
          <table className="ledger">
            <thead><tr><th>領域</th><th className="num">配点</th></tr></thead>
            <tbody>{DIMENSIONS.map(([d, p], i) => <tr key={d}><td>{DIMENSION_NAMES[i]}</td><td className="text-right font-mono">{p}</td></tr>)}</tbody>
          </table>
        </div>
        <p>スコアは、根拠の充足率が十分な場合に公開します。80% 以上で公式、60% 以上で暫定（その旨を表示）とします。これを下回る場合や論文標本が小さすぎる場合は評価せず、理由を表示します。スコアは根拠のみから算出し、手動で設定することはありません。</p>
        <AjrCommon locale="ja" />
        <p>60 か月以降は <Link href={L('/ratings/mature/')}>AJR-M</Link> を適用します。</p>
      </div>
    </div>
  )
}
