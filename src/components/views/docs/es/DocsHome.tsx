import Link from 'next/link'
import { docsNav } from '@/lib/docs-nav'
import { getMessages } from '@/i18n'
import { localizedHref } from '@/i18n/alternates'
import { PageHeader } from '@/components/db'

export const meta = {
  title: 'Documentación',
  description: 'Documentación oficial de POSI: políticas, metodología, fuentes de datos, esquema de los registros y procedencia.',
}

export function Page() {
  const sections = docsNav(getMessages('es').docs)
  return (
    <div>
      <PageHeader locale="es" title="Documentación">
        <p className="max-w-[62ch]">
          Documentación sobre las políticas, la metodología y los datos de Panorama Open Scholarly Index.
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
                <li key={l.href}><Link href={localizedHref('es', l.href)}>{l.label}</Link></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
