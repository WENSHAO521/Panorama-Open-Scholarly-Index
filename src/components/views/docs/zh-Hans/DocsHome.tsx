import Link from 'next/link'
import { docsNav } from '@/lib/docs-nav'
import { getMessages } from '@/i18n'
import { localizedHref } from '@/i18n/alternates'
import { PageHeader } from '@/components/db'

export const meta = {
  title: '文档',
  description: 'POSI 官方文档：政策、评价方法、数据来源、记录结构与数据溯源。',
}

export function Page() {
  const sections = docsNav(getMessages('zh-Hans').docs)
  return (
    <div>
      <PageHeader locale="zh-Hans" title="文档">
        <p className="max-w-[62ch]">
          Panorama Open Scholarly Index 的政策、评价方法与数据文档。
        </p>
      </PageHeader>
      <div className="docs-index">
        {sections.map(section => (
          <section key={section.title}>
            <div>
              <h2 className="h2">{section.title}</h2>
              <p>{section.blurb}</p>
            </div>
            <ul>
              {section.links.filter(l => l.href !== '/docs/').map(l => (
                <li key={l.href}><Link href={localizedHref('zh-Hans', l.href)}>{l.label}</Link></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
