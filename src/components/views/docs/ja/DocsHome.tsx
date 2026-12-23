import Link from 'next/link'
import { docsNav } from '@/lib/docs-nav'
import { getMessages } from '@/i18n'
import { localizedHref } from '@/i18n/alternates'
import { PageHeader } from '@/components/db'

export const meta = {
  title: 'ドキュメント',
  description: 'POSI の公式ドキュメント：方針、評価方法、データの出典、レコードスキーマおよび来歴。',
}

export function Page() {
  const sections = docsNav(getMessages('ja').docs)
  return (
    <div>
      <PageHeader locale="ja" title="ドキュメント">
        <p className="max-w-[62ch]">
          Panorama Open Scholarly Index の方針、評価方法およびデータに関するドキュメントです。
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
                <li key={l.href}><Link href={localizedHref('ja', l.href)}>{l.label}</Link></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
