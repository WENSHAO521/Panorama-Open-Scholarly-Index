import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { PQF_FACTORS, PQF_STATUS } from '@/i18n/pages/es/terms'
import { PQF_STATUS_BANDS } from '@/lib/evaluation/rules'
import { FACTORS } from '../shared/Pqf'

export const meta = {
  title: 'PQF: admisibilidad en la Colección Principal',
  description: 'El POSI Quality Framework (PQF) decide la admisibilidad en la Colección Principal: una puntuación de 0 a 100 y un estado (Admisible, Requiere revisión, Pruebas insuficientes o No admisible). El PQF no es una clasificación.',
}

const L = (p: string) => localizedHref('es', p)

export function Page() {
  return (
    <div>
      <PageHeader locale="es" title="PQF: admisibilidad en la Colección Principal" crumbs={[{ label: 'POSI', href: L('/') }, { label: 'Metodología', href: L('/methodology/') }, { label: 'PQF' }]}>
        <p className="max-w-[68ch]">
          El POSI Quality Framework responde a una sola pregunta: ¿puede la revista entrar o permanecer en la Colección Principal?
        </p>
      </PageHeader>

      <div className="doc">
        <p>
          <strong>El PQF es una evaluación de admisibilidad y calidad. No es un indicador de clasificación por citas y no determina el cuartil de citas ni la POSI Zone.</strong>
        </p>
        <h2 id="score">Puntuación</h2>
        <p>Seis factores, 100 puntos en total. Cada criterio se cumple o no se cumple, a partir de pruebas publicadas.</p>
        <div className="ledger-scroll max-w-[480px]">
          <table className="ledger">
            <thead><tr><th>Factor</th><th className="num">Puntos</th></tr></thead>
            <tbody>{FACTORS.map(([c, , pts], i) => <tr key={c}><td><span className="font-mono text-[14px] mr-2">{c}</span>{PQF_FACTORS[i]}</td><td className="text-right font-mono">{pts}</td></tr>)}</tbody>
          </table>
        </div>
        <h2 id="status">Estado</h2>
        <div className="ledger-scroll max-w-[480px]">
          <table className="ledger">
            <thead><tr><th>Puntuación PQF</th><th>Estado</th></tr></thead>
            <tbody>
              {PQF_STATUS_BANDS.map(([s, min], i) => (
                <tr key={s}><td className="font-mono text-[14px]">{i === 0 ? `≥ ${min}` : min === 0 ? `< ${PQF_STATUS_BANDS[i - 1][1]}` : `${min}–${(PQF_STATUS_BANDS[i - 1][1] - 0.01).toFixed(2)}`}</td><td>{PQF_STATUS[s]}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <h2 id="use">Uso</h2>
        <ul>
          <li>El PQF nunca se utiliza para clasificar revistas, asignar cuartiles de citas o POSI Zones, ni para atribuir influencia académica.</li>
          <li>Puede utilizarse como filtro, por ejemplo PQF ≥ 70, pero nunca como orden predeterminado.</li>
          <li>Las calificaciones por letras que conservan los registros PQF antiguos no se publican.</li>
        </ul>
        <p>
          Admisión, revisión y recursos: <Link href={L('/editorial-policy/#certification')}>política editorial</Link>. Relación del PQF con el AJR y la Clasificación por citas: <Link href={L('/methodology/#architecture')}>metodología</Link>.
        </p>
      </div>
    </div>
  )
}
