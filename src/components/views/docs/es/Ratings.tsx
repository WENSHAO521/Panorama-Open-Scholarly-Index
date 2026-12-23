import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { AjrCommon } from '@/components/AjrPage'

export const meta = {
  title: 'AJR: calificaciones del desarrollo de las revistas',
  description: 'El AJR califica el ciclo de vida y el desarrollo editorial de las revistas de la Colección Principal: AJR-E para revistas de 12 a 59 meses y AJR-M a partir de 60 meses. El resultado es una puntuación AJR (0–100) y una calificación AJR de A+ a D, no un cuartil. Se publica únicamente para las revistas de la Colección Principal.',
}

const L = (p: string) => localizedHref('es', p)

export function Page() {
  return (
    <div>
      <PageHeader locale="es" title="AJR: calificaciones del desarrollo de las revistas" crumbs={[{ label: 'POSI', href: L('/') }, { label: 'Metodología', href: L('/methodology/') }, { label: 'AJR' }]}>
        <p className="max-w-[68ch]">
          ¿Qué solidez tienen el ciclo de vida y el desarrollo editorial de una revista? El AJR responde con una puntuación AJR y una calificación AJR. Modelos: <Link href={L('/ratings/early-stage/')} className="tlink">AJR-E</Link> y <Link href={L('/ratings/mature/')} className="tlink">AJR-M</Link>. El AJR se publica únicamente para las revistas de la Colección Principal.
        </p>
      </PageHeader>

      <div className="doc">
        <AjrCommon locale="es" />
      </div>
    </div>
  )
}
