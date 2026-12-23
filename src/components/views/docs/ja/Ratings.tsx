import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { AjrCommon } from '@/components/AjrPage'

export const meta = {
  title: 'AJR：学術誌発展評価',
  description: 'AJR は、コア収録誌のライフサイクルと出版の発展度を評価します。創刊後 12～59 か月の学術誌には AJR-E、60 か月以上には AJR-M を適用します。結果は AJR スコア（0～100）と A+～D の AJR 評価であり、四分位ではありません。コア収録誌についてのみ公開します。',
}

const L = (p: string) => localizedHref('ja', p)

export function Page() {
  return (
    <div>
      <PageHeader locale="ja" title="AJR：学術誌発展評価" crumbs={[{ label: 'POSI', href: L('/') }, { label: '評価方法', href: L('/methodology/') }, { label: 'AJR' }]}>
        <p className="max-w-[68ch]">
          AJR は、学術誌のライフサイクルと出版の発展度がどの水準にあるかを、AJR スコアと AJR 評価で示します。モデル：<Link href={L('/ratings/early-stage/')} className="tlink">AJR-E</Link> および <Link href={L('/ratings/mature/')} className="tlink">AJR-M</Link>。AJR はコア収録誌についてのみ公開します。
        </p>
      </PageHeader>

      <div className="doc">
        <AjrCommon locale="ja" />
      </div>
    </div>
  )
}
