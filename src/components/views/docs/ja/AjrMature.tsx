import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { AjrCommon } from '@/components/AjrPage'

export const meta = {
  title: 'AJR-M：成熟段階学術誌評価',
  description: 'AJR-M は、創刊後 60 か月以上の学術誌を AJR スコア（0～100）と AJR 評価（A+～D）で評価します。初期段階の評価基準で算出することはありません。',
}

const L = (p: string) => localizedHref('ja', p)

export function Page() {
  return (
    <div>
      <PageHeader locale="ja" title="AJR-M：成熟段階学術誌評価" crumbs={[{ label: 'POSI', href: L('/') }, { label: 'AJR', href: L('/ratings/') }, { label: 'AJR-M' }]}>
        <p className="max-w-[68ch]">
          創刊後 60 か月以上の学術誌に適用します（2026 年 10 月の再評価から <code>AJR-M-1.2</code>）。
        </p>
      </PageHeader>

      <div className="doc">
        <p>
          AJR-M は、引用実績を、出版実績、ガバナンス、基盤、到達範囲および透明性とあわせて評価します。成熟した学術誌を <Link href={L('/ratings/early-stage/')}>AJR-E</Link> の評価基準で採点することはありません。AJR-M の評価が行われるまで、学術誌のページには「AJR-M：未評価」と表示します。不足している根拠は採点範囲を狭めるだけで、0 点として扱うことはありません。
        </p>
        <AjrCommon locale="ja" />
      </div>
    </div>
  )
}
