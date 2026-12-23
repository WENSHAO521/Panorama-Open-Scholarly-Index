import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { AjrCommon } from '@/components/AjrPage'
import { localizedHref } from '@/i18n/alternates'
import { DIMENSIONS } from '../shared/AjrEarlyStage'

export const meta = {
  title: 'AJR-E：早期期刊評級',
  description: 'AJR-E 依據七個基於證據的維度，對首次出版 12–59 個月的期刊進行評級，結果為 AJR 得分（0–100）與 AJR 評級（A+ 至 D）。',
}

const L = (p: string) => localizedHref('zh-Hant', p)

const DIMENSIONS_ZH_HANT = ['編輯治理與同行評議', '研究誠信與出版倫理', '後設資料與數字出版基礎設施', '出版穩定性與營運表現', '學術產出品質訊號', '學術影響範圍與集中度', '開放性、資料與透明度']

export function Page() {
  return (
    <div>
      <PageHeader locale="zh-Hant" title="AJR-E：早期期刊評級" crumbs={[{ label: 'POSI', href: L('/') }, { label: 'AJR', href: L('/ratings/') }, { label: 'AJR-E' }]}>
        <p className="max-w-[68ch]">適用於首次出版後 12–59 個月的期刊（自 2026 年 10 月重新評級起為 <code>AJR-E-1.2</code>，此前為 <code>AJR-E-1.1</code>）。</p>
      </PageHeader>
      <div className="doc">
        <h2 id="dimensions">評價維度</h2>
        <div className="ledger-scroll max-w-[560px]">
          <table className="ledger">
            <thead><tr><th>維度</th><th className="num">分值</th></tr></thead>
            <tbody>{DIMENSIONS.map(([d, p], i) => <tr key={d}><td>{DIMENSIONS_ZH_HANT[i]}</td><td className="text-right font-mono">{p}</td></tr>)}</tbody>
          </table>
        </div>
        <p>
          證據覆蓋率足夠時才發布得分：達到 80% 為正式得分，達到 60% 為暫定得分（顯示並加以標註）。低於此標準，或文章樣本過少時，期刊不予評級，並顯示原因。得分完全依據證據計算，不存在人工設定的得分。
        </p>
        <AjrCommon locale="zh-Hant" />
        <p>自 60 個月起適用 <Link href={L('/ratings/mature/')}>AJR-M</Link>。</p>
      </div>
    </div>
  )
}
