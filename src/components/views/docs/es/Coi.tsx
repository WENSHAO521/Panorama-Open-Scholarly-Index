import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { RelatedPartySections } from '@/components/RelatedParty'
import { localizedHref } from '@/i18n/alternates'
import { PSG_JOURNALS, getCoreCollection } from '@/lib/data'

export const meta = {
  title: 'Conflicto de intereses',
  description: 'Panorama Scholarly Group publica POSI y también publica revistas. Esta declaración enumera esas revistas y las garantías aplicables.',
}

const L = (p: string) => localizedHref('es', p)

export function Page() {
  const psg = PSG_JOURNALS.slice().sort((a, b) => a.title.localeCompare(b.title))
  const core = getCoreCollection().length
  
  return (
    <div>
      <PageHeader locale="es" title="Conflicto de intereses" crumbs={[{ label: 'POSI', href: L('/') }, { label: 'Acerca de', href: L('/about/') }, { label: 'Conflicto de intereses' }]}>
        <p className="max-w-[68ch]">
          Panorama Scholarly Group Ltd. publica POSI y también publica revistas académicas. De las {core} revistas de la Colección Principal, {psg.length} son publicadas por Panorama Scholarly Group.
        </p>
      </PageHeader>

      <div className="doc">
        <section aria-labelledby="safeguards">
          <h2 id="safeguards">Garantías</h2>
          <ul>
            <li>Las revistas publicadas por Panorama Scholarly Group se evalúan con los mismos criterios PQF que todas las demás, sin ajustes de ponderación.</li>
            <li>Las posiciones, los percentiles y los cuartiles se generan mediante código de cálculo sujeto a control de versiones a partir de datos de los registros. Todo cambio realizado fuera de un cálculo periódico debe constar, con sus pruebas, en un registro público.</li>
            <li>Todas las evaluaciones se basan en pruebas públicas que cualquier persona puede contrastar con el sitio web de la revista y con sus registros en Crossref y OpenAlex.</li>
            <li>Esta relación se declara en la página «Acerca de» y en la presente, y las revistas afectadas se enumeran a continuación.</li>
          </ul>
          <p>
            Los lectores deben tener en cuenta esta relación al interpretar los resultados de estas revistas y no deben basarse únicamente en los resultados de POSI al elegir dónde publicar.
          </p>
        </section>

        <section aria-labelledby="journals">
          <h2 id="journals">Revistas publicadas por Panorama Scholarly Group</h2>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>Revista</th><th>ISSN</th></tr></thead>
              <tbody>
                {psg.map(j => (
                  <tr key={j.id}>
                    <td><Link href={L(`/journal/${j.journal_code}/`)} className="name">{j.title}</Link></td>
                    <td className="font-mono text-[14px] whitespace-nowrap">{j.issn_online ?? j.issn_print ?? '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <RelatedPartySections locale="es" />

        <section aria-labelledby="concerns">
          <h2 id="concerns">Comunicación de inquietudes</h2>
          <p>
            Las inquietudes sobre la evaluación de cualquier revista pueden enviarse a <a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a>. Se tramitan conforme al procedimiento de recurso previsto en la <Link href={L('/editorial-policy/#appeals')}>política editorial</Link>.
          </p>
        </section>
      </div>
    </div>
  )
}
