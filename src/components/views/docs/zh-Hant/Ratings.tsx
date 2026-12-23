import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { AjrCommon } from '@/components/AjrPage'
import { localizedHref } from '@/i18n/alternates'

export const meta = {
  title: 'AJR：期刊發展評級',
  description: 'AJR 對核心合集期刊的生命週期與出版發展進行評級：創刊 12–59 個月的期刊適用 AJR-E，60 個月起適用 AJR-M。結果為 AJR 得分（0–100）與 A+ 至 D 的 AJR 評級，並非分區。僅對核心合集期刊發布。',
}

const L = (p: string) => localizedHref('zh-Hant', p)

export function Page() {
  return (
    <div>
      <PageHeader locale="zh-Hant" title="AJR：期刊發展評級" crumbs={[{ label: 'POSI', href: L('/') }, { label: '評價方法', href: L('/methodology/') }, { label: 'AJR' }]}>
        <p className="max-w-[68ch]">
          期刊的生命週期與出版發展狀況如何？AJR 以 AJR 得分與 AJR 評級作答。模型：<Link href={L('/ratings/early-stage/')} className="tlink">AJR-E</Link> 與{' '}
          <Link href={L('/ratings/mature/')} className="tlink">AJR-M</Link>。AJR 僅對核心合集期刊發布。
        </p>
      </PageHeader>
      <div className="doc"><AjrCommon locale="zh-Hant" /></div>
    </div>
  )
}
