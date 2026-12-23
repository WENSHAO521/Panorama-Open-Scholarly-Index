import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { AjrCommon } from '@/components/AjrPage'
import { localizedHref } from '@/i18n/alternates'

export const meta = {
  title: 'AJR：期刊发展评级',
  description: 'AJR 对核心合集期刊的生命周期与出版发展进行评级：创刊 12–59 个月的期刊适用 AJR-E，60 个月起适用 AJR-M。结果为 AJR 得分（0–100）与 A+ 至 D 的 AJR 评级，并非分区。仅对核心合集期刊发布。',
}

const L = (p: string) => localizedHref('zh-Hans', p)

export function Page() {
  return (
    <div>
      <PageHeader locale="zh-Hans" title="AJR：期刊发展评级" crumbs={[{ label: 'POSI', href: L('/') }, { label: '评价方法', href: L('/methodology/') }, { label: 'AJR' }]}>
        <p className="max-w-[68ch]">
          期刊的生命周期与出版发展状况如何？AJR 以 AJR 得分与 AJR 评级作答。模型：<Link href={L('/ratings/early-stage/')} className="tlink">AJR-E</Link> 与{' '}
          <Link href={L('/ratings/mature/')} className="tlink">AJR-M</Link>。AJR 仅对核心合集期刊发布。
        </p>
      </PageHeader>
      <div className="doc"><AjrCommon locale="zh-Hans" /></div>
    </div>
  )
}
