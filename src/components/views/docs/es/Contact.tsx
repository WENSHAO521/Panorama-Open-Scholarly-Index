import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'

export const meta = {
  title: 'Contacto',
  description: 'Contacto con el equipo editorial de POSI sobre certificación, correcciones de registros, certificados y datos.',
}

const L = (p: string) => localizedHref('es', p)

// Subject lines stay in English, as the editorial team sorts enquiries by them.
const TOPICS = [
  { topic: 'Certificación para la Colección Principal', subject: 'POSI Certification: [Journal title]', body: 'Solicítela mediante el formulario de certificación, que prepara el correo electrónico.', href: '/certification/', cta: 'Solicitar la certificación' },
  { topic: 'Corrección de un registro', subject: 'POSI Correction: [Journal title or ISSN]', body: 'Para un ISSN, una editorial, una categoría temática u otro dato erróneo en un registro de POSI. Los datos de los registros externos se corrigen en Crossref u OpenAlex; consulte «Fuentes de datos y acceso».', href: '/docs/data/#corrections', cta: 'Fuentes de datos y acceso' },
  { topic: 'Recurso', subject: 'POSI Appeal: [Journal title]', body: 'Para recurrir una decisión de certificación, advertencia, suspensión o exclusión. Adjunte las pruebas pertinentes.', href: '/editorial-policy/#appeals', cta: 'Procedimiento de recurso' },
  { topic: 'Certificado de indexación', subject: 'POSI Certificate: [Certificate number]', body: 'Para consultas sobre un certificado o su verificación.', href: '/docs/certificates/', cta: 'Cómo funcionan los certificados' },
  { topic: 'Datos y licencias', subject: 'POSI Data', body: 'Para datos masivos, reutilización y atribución.', href: '/datasets/', cta: 'Descarga de datos' },
]

export function Page() {
  return (
    <div>
      <PageHeader locale="es" title="Contacto" crumbs={[{ label: 'POSI', href: L('/') }, { label: 'Acerca de', href: L('/about/') }, { label: 'Contacto' }]}>
        <p className="max-w-[68ch]">
          Escriba a <a href="mailto:posi@panorama-sg.com" className="tlink">posi@panorama-sg.com</a> con el asunto correspondiente a su solicitud. Las consultas reciben acuse de recibo en un plazo de dos a tres días hábiles.
        </p>
      </PageHeader>

      <div className="grid gap-16 lg:grid-cols-[minmax(0,1fr)_280px]">
        <ul className="lines">
          {TOPICS.map(t => (
            <li key={t.topic}>
              <h2 className="h3">{t.topic}</h2>
              <p className="mt-2" style={{ color: 'var(--ink-2)' }}>{t.body}</p>
              <p className="mt-2 text-[14px]" style={{ color: 'var(--muted)' }}>
                Asunto: <span className="font-mono" lang="en" style={{ color: 'var(--ink-2)' }}>{t.subject}</span>
              </p>
              <Link href={L(t.href)} className="tlink mt-2 inline-block text-[15px]">{t.cta}</Link>
            </li>
          ))}
        </ul>

        <aside>
          <address className="not-italic text-[17px] leading-relaxed">
            <p className="font-medium" style={{ color: 'var(--ink)' }}>Panorama Scholarly Group Ltd.</p>
            <p className="mt-1" style={{ color: 'var(--ink-2)' }}>
              Room 1508, 15/F., Office Tower Two, Grand Plaza<br />
              625 Nathan Road, Kowloon<br />
              Hong Kong SAR
            </p>
            <p className="mt-3"><a href="mailto:posi@panorama-sg.com" className="tlink">posi@panorama-sg.com</a></p>
            <p className="mt-3 text-[14px]" style={{ color: 'var(--muted)' }}>Las evaluaciones de certificación requieren de diez a veinte días hábiles.</p>
          </address>
        </aside>
      </div>
    </div>
  )
}
