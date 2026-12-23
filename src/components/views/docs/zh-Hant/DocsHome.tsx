import Link from 'next/link'
import { docsNav } from '@/lib/docs-nav'
import { getMessages } from '@/i18n'
import { localizedHref } from '@/i18n/alternates'
import { PageHeader } from '@/components/db'

export const meta = {
  title: '文件',
  description: 'POSI 官方文件：政策、評價方法、資料來源、記錄結構與資料溯源。',
}

export function Page() {
  const sections = docsNav(getMessages('zh-Hant').docs)
  return (
    <div>
      <PageHeader locale="zh-Hant" title="文件">
        <p className="max-w-[62ch]">
          Panorama Open Scholarly Index 的政策、評價方法與資料文件。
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
                <li key={l.href}><Link href={localizedHref('zh-Hant', l.href)}>{l.label}</Link></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
