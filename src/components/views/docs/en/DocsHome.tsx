import Link from 'next/link'
import { docsNav } from '@/lib/docs-nav'
import { getMessages } from '@/i18n'
import { PageHeader } from '@/components/db'

export const meta = {
  title: 'Documentation',
  description: 'Official documentation of POSI: policies, methodology, data sources, record schema and provenance.',
}

export function Page() {
  const sections = docsNav(getMessages('en').docs)
  return (
    <div>
      <PageHeader title="Documentation">
        <p className="max-w-[62ch]">
          Policies, methodology and data documentation for the Panorama Open Scholarly Index.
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
                <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
