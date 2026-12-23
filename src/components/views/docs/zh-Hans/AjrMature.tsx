import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { AjrCommon } from '@/components/AjrPage'
import { localizedHref } from '@/i18n/alternates'

export const meta = {
  title: 'AJR-M：成熟期刊评级',
  description: 'AJR-M 适用于首次出版 60 个月及以上的期刊，结果为 AJR 得分（0–100）与 AJR 评级（A+ 至 D），从不采用早期期刊评分细则计算。',
}

const L = (p: string) => localizedHref('zh-Hans', p)

export function Page() {
  return (
    <div>
      <PageHeader locale="zh-Hans" title="AJR-M：成熟期刊评级" crumbs={[{ label: 'POSI', href: L('/') }, { label: 'AJR', href: L('/ratings/') }, { label: 'AJR-M' }]}>
        <p className="max-w-[68ch]">适用于首次出版 60 个月及以上的期刊（自 2026 年 10 月重新评级起为 <code>AJR-M-1.2</code>）。</p>
      </PageHeader>
      <div className="doc">
        <p>
          AJR-M 综合考量引文表现以及产出、治理、基础设施、影响范围与透明度。成熟期刊从不按 <Link href={L('/ratings/early-stage/')}>AJR-E</Link> 细则评分。在对某期刊运行 AJR-M 之前，其页面显示“AJR-M：尚未评级”；缺失的证据只会缩小评分范围，从不计为零分。
        </p>
        <AjrCommon locale="zh-Hans" />
      </div>
    </div>
  )
}
