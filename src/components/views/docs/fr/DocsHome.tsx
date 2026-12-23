import Link from 'next/link'
import { docsNav } from '@/lib/docs-nav'
import { getMessages } from '@/i18n'
import { localizedHref } from '@/i18n/alternates'
import { PageHeader } from '@/components/db'

export const meta = {
  title: 'Documentation',
  description: 'Documentation officielle de POSI : politiques, méthodologie, sources de données, schéma des notices et provenance.',
}

export function Page() {
  const sections = docsNav(getMessages('fr').docs)
  return (
    <div>
      <PageHeader locale="fr" title="Documentation">
        <p className="max-w-[62ch]">
          Documentation relative aux politiques, à la méthodologie et aux données de Panorama Open Scholarly Index.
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
                <li key={l.href}><Link href={localizedHref('fr', l.href)}>{l.label}</Link></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
