import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { AjrCommon } from '@/components/AjrPage'
import { localizedHref } from '@/i18n/alternates'

export const meta = {
  title: 'AJR-M：成熟期刊評級',
  description: 'AJR-M 適用於首次出版 60 個月及以上的期刊，結果為 AJR 得分（0–100）與 AJR 評級（A+ 至 D），從不採用早期期刊評分細則計算。',
}

const L = (p: string) => localizedHref('zh-Hant', p)

export function Page() {
  return (
    <div>
      <PageHeader locale="zh-Hant" title="AJR-M：成熟期刊評級" crumbs={[{ label: 'POSI', href: L('/') }, { label: 'AJR', href: L('/ratings/') }, { label: 'AJR-M' }]}>
        <p className="max-w-[68ch]">適用於首次出版 60 個月及以上的期刊（自 2026 年 10 月重新評級起為 <code>AJR-M-1.2</code>）。</p>
      </PageHeader>
      <div className="doc">
        <p>
          AJR-M 綜合考量引文表現以及產出、治理、基礎設施、影響範圍與透明度。成熟期刊從不按 <Link href={L('/ratings/early-stage/')}>AJR-E</Link> 細則評分。在對某期刊執行 AJR-M 之前，其頁面顯示「AJR-M：尚未評級」；缺失的證據只會縮小評分範圍，從不計為零分。
        </p>
        <AjrCommon locale="zh-Hant" />
      </div>
    </div>
  )
}
