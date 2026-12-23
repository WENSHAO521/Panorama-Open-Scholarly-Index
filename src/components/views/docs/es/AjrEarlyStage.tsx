import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { AjrCommon } from '@/components/AjrPage'
import { DIMENSIONS } from '../shared/AjrEarlyStage'

export const meta = {
  title: 'AJR-E: calificación de revistas en etapa inicial',
  description: 'AJR-E califica las revistas entre 12 y 59 meses después de su primera publicación en siete dimensiones basadas en pruebas, con una puntuación AJR (0–100) y una calificación AJR (de A+ a D).',
}

const L = (p: string) => localizedHref('es', p)

const DIMENSION_NAMES = ['Gobernanza editorial y revisión por pares', 'Integridad de la investigación y ética de la publicación', 'Metadatos e infraestructura digital de publicación', 'Estabilidad de la publicación y trayectoria operativa', 'Indicadores de calidad de la producción académica', 'Alcance académico y concentración', 'Apertura, datos y transparencia']

export function Page() {
  return (
    <div>
      <PageHeader locale="es" title="AJR-E: calificación de revistas en etapa inicial" crumbs={[{ label: 'POSI', href: L('/') }, { label: 'AJR', href: L('/ratings/') }, { label: 'AJR-E' }]}>
        <p className="max-w-[68ch]">
          Para revistas entre 12 y 59 meses después de su primera publicación (<code>AJR-E-1.2</code> desde la recalificación de octubre de 2026; <code>AJR-E-1.1</code> anteriormente).
        </p>
      </PageHeader>

      <div className="doc">
        <h2 id="dimensions">Dimensiones</h2>
        <div className="ledger-scroll max-w-[560px]">
          <table className="ledger">
            <thead><tr><th>Dimensión</th><th className="num">Puntos</th></tr></thead>
            <tbody>{DIMENSIONS.map(([d, p], i) => <tr key={d}><td>{DIMENSION_NAMES[i]}</td><td className="text-right font-mono">{p}</td></tr>)}</tbody>
          </table>
        </div>
        <p>
          La puntuación se publica cuando la cobertura de pruebas es suficiente: a partir del 80 % es oficial y a partir del 60 %, provisional (se muestra y se indica como tal). Por debajo de ese nivel, o con una muestra de artículos demasiado pequeña, la revista no se califica y se muestra el motivo. Las puntuaciones se calculan únicamente a partir de pruebas; ninguna se fija manualmente.
        </p>
        <AjrCommon locale="es" />
        <p>A partir de los 60 meses se aplica <Link href={L('/ratings/mature/')}>AJR-M</Link>.</p>
      </div>
    </div>
  )
}
