import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { PosiGrades } from '@/components/PosiGrades'
import { ZONE_SHARE } from '@/i18n/pages/es/terms'
import { AJR_RATING_SCALE } from '@/lib/evaluation/rules'
import { RANKING_AVAILABLE } from '@/lib/rankings'
import { keepWhole } from '../shared/Grades'

export const meta = {
  title: 'Cómo leer las evaluaciones de POSI',
  description: 'El distintivo de evaluaciones de POSI: nivel de la Colección Principal, calificación AJR, cuartil de citas y POSI Zone; qué significa cada parte y cómo se asigna.',
}

const L = (p: string) => localizedHref('es', p)

const PARTS: [string, string, string, React.ReactNode][] = [
  ['Nivel', 'Principal · Indexada', 'Las revistas de la Colección Principal solicitaron la certificación y superaron la evaluación editorial PQF. Todas las demás revistas registradas en Crossref u OpenAlex son «Indexadas», incluida una revista anteriormente certificada que no alcanzó el nivel exigido en una nueva revisión PQF.', <Link key="t" href={L('/editorial-policy/#certification')}>Política editorial</Link>],
  ['AJR', AJR_RATING_SCALE.map(([r]) => r).join(' · '), 'Calificación absoluta del ciclo de vida a partir de pruebas publicadas, solo para revistas de la Colección Principal. No es un cuartil: muchas revistas pueden compartir una misma calificación.', <Link key="a" href={L('/ratings/')}>Calificaciones AJR</Link>],
  ['C-Q', 'C-Q1 · C-Q2 · C-Q3 · C-Q4', 'Cuartil de citas: el percentil de PNCI de la revista dentro de su categoría temática PSC, en cuatro tramos iguales.', <Link key="q" href={L('/methodology/#quartiles')}>Cuartiles de citas</Link>],
  ['Zone', Object.keys(ZONE_SHARE).join(' · '), `POSI Zone: lectura escalonada del mismo percentil. ${Object.entries(ZONE_SHARE).map(([z, s]) => `Zone ${z}: ${s}`).join('; ')}.`, <Link key="z" href={L('/methodology/#zones')}>POSI Zones</Link>],
]

export function Page() {
  return (
    <div>
      <PageHeader locale="es" title="Cómo leer las evaluaciones de POSI" crumbs={[{ label: 'POSI', href: L('/') }, { label: 'Metodología', href: L('/methodology/') }, { label: 'Evaluaciones de POSI' }]}>
        <p className="max-w-[68ch]">
          Todas las revistas de POSI llevan un mismo distintivo de evaluaciones en todas las páginas: el nivel de colección y, cuando se han asignado, la calificación AJR (solo revistas de la Colección Principal), el cuartil de citas y la POSI Zone.
        </p>
      </PageHeader>

      <div className="doc">
        <h2 id="examples">Ejemplos</h2>
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <PosiGrades size="md" tier="core" ajr="A−" quartile="Q1" zone={1} locale="es" />
            <span style={{ color: 'var(--muted)' }}>Revista certificada, con calificación y posición</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <PosiGrades size="md" tier="indexed" quartile="Q3" zone={3} locale="es" />
            <span style={{ color: 'var(--muted)' }}>Indexada, clasificada, sin calificación</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <PosiGrades size="md" tier="indexed" showEmpty locale="es" />
            <span style={{ color: 'var(--muted)' }}>Indexada, aún sin clasificar</span>
          </div>
        </div>
        <h2 id="parts">Qué significa cada parte</h2>
        <div className="ledger-scroll">
          <table className="ledger ledger--stack">
            <thead><tr><th>Parte</th><th>Valores</th><th>Significado</th><th>Método</th></tr></thead>
            <tbody>
              {PARTS.map(([part, values, meaning, link]) => (
                <tr key={part}>
                  <td className="font-medium whitespace-nowrap">{part}</td>
                  <td data-full data-l="Valores" className="text-[15px] font-medium xl:whitespace-nowrap">{keepWhole(values)}</td>
                  <td data-full data-l="Significado" className="text-[15px] sm:min-w-[200px]">{meaning}</td>
                  <td data-full data-l="Método" className="xl:whitespace-nowrap text-[15px]">{link}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Las partes que aún no se han asignado se omiten o se muestran con un guion. {!RANKING_AVAILABLE && 'La primera edición de la Clasificación por citas conforme a PNCI-1.0 se calculará en el próximo ciclo de datos; hasta entonces, ninguna revista tiene C-Q ni Zone. '}Los valores provisionales llevan la palabra «Provisional».
        </p>
        <h2 id="not">Qué no son las evaluaciones de POSI</h2>
        <ul>
          <li>No son etiquetas de Web of Science ni de Scopus, y son independientes de ambos. POSI no registra si una revista figura en SCIE, SSCI, AHCI o ESCI; la página de cada revista enlaza a la Master Journal List de Clarivate para comprobarlo. En el caso de Scopus, se muestra el estado de la revista según la lista de fuentes de Scopus publicada por Elsevier, con la fecha de la lista, y un enlace a la página de la revista en Scopus. En el caso de PubMed, se indica si la revista figura en la lista de la NLM de revistas citadas en PubMed y se enlaza a su registro en el NLM Catalog, donde consta la indexación en MEDLINE.</li>
          <li>Describen revistas, no artículos ni investigadores concretos. Consulte <Link href={L('/responsible-use/')}>uso responsable</Link>.</li>
          <li>Ninguna editorial, editor ni patrocinador puede modificar manualmente una evaluación. Consulte la <Link href={L('/editorial-policy/')}>política editorial</Link>.</li>
        </ul>
      </div>
    </div>
  )
}
