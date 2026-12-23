import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { AjrCommon } from '@/components/AjrPage'

export const meta = {
  title: 'AJR-M: calificación de revistas consolidadas',
  description: 'AJR-M califica las revistas con 60 meses o más desde su primera publicación, con una puntuación AJR (0–100) y una calificación AJR (de A+ a D). Nunca se calcula con los criterios de la etapa inicial.',
}

const L = (p: string) => localizedHref('es', p)

export function Page() {
  return (
    <div>
      <PageHeader locale="es" title="AJR-M: calificación de revistas consolidadas" crumbs={[{ label: 'POSI', href: L('/') }, { label: 'AJR', href: L('/ratings/') }, { label: 'AJR-M' }]}>
        <p className="max-w-[68ch]">
          Para revistas con 60 meses o más desde su primera publicación (<code>AJR-M-1.2</code> desde la recalificación de octubre de 2026).
        </p>
      </PageHeader>

      <div className="doc">
        <p>
          AJR-M pondera el rendimiento en citas junto con la producción, la gobernanza, la infraestructura, el alcance y la transparencia. Una revista consolidada nunca se puntúa con los criterios de <Link href={L('/ratings/early-stage/')}>AJR-E</Link>. Hasta que se haya ejecutado AJR-M para una revista, su página muestra «AJR-M: aún sin calificar»; las pruebas ausentes reducen lo que se puntúa y nunca se computan como cero.
        </p>
        <AjrCommon locale="es" />
      </div>
    </div>
  )
}
