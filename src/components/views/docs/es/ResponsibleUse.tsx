import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'

export const meta = {
  title: 'Uso responsable',
  description: 'Cómo deben y no deben utilizarse las clasificaciones de revistas, la certificación y los datos de POSI.',
}

const L = (p: string) => localizedHref('es', p)

export function Page() {
  return (
    <div>
      <PageHeader locale="es" title="Uso responsable" crumbs={[{ label: 'POSI', href: L('/') }, { label: 'Acerca de', href: L('/about/') }, { label: 'Uso responsable' }]}>
        <p className="max-w-[68ch]">
          POSI sigue los principios de la Declaración de San Francisco sobre la Evaluación de la Investigación (DORA) y del Manifiesto de Leiden: los indicadores de revistas describen revistas y no deben sustituir al juicio sobre artículos o investigadores concretos.
        </p>
      </PageHeader>

      <div className="doc">
        <section aria-labelledby="appropriate">
          <h2 id="appropriate">Usos adecuados</h2>
          <ul>
            <li>Encontrar e identificar revistas y comprobar sus ISSN, editorial, estado de acceso abierto y registros.</li>
            <li>Comparar el rendimiento en citas de revistas de una misma categoría temática mediante la posición por PNCI en la categoría, el percentil, el cuartil de citas y la POSI Zone.</li>
            <li>Confirmar que una revista está indexada o certificada para la Colección Principal.</li>
            <li>Acreditar, mediante un certificado de indexación, que una publicación figura en una revista indexada.</li>
            <li>Investigar sobre la edición académica con los datos, bajo CC BY 4.0.</li>
          </ul>
        </section>

        <section aria-labelledby="inappropriate">
          <h2 id="inappropriate">Usos que deben evitarse</h2>
          <ul>
            <li>Juzgar un artículo o a un investigador concreto por la posición de la revista en la que se publicó.</li>
            <li>Utilizar las clasificaciones de POSI como única base de decisiones de contratación, promoción, plaza permanente o financiación.</li>
            <li>Comparar cuartiles de citas, Zones o puntuaciones de citas entre categorías temáticas, cuyas prácticas de citación difieren.</li>
            <li>Considerar los cuartiles de citas de POSI (C-Q1 a C-Q4) equivalentes a los publicados por otros servicios.</li>
            <li>Interpretar una puntuación PQF como una clasificación, o una calificación AJR (de A+ a D) como un cuartil.</li>
            <li>Considerar la indexación un respaldo a cada artículo que publica una revista.</li>
          </ul>
        </section>

        <section aria-labelledby="limits">
          <h2 id="limits">Limitaciones conocidas</h2>
          <ul>
            <li>El número de citas procede de Crossref y depende de lo que depositan las editoriales, por lo que la cobertura varía entre editoriales y campos.</li>
            <li>La clasificación temática se calcula a partir de los temas de OpenAlex. Las revistas sin una materia clara no se clasifican por categoría.</li>
            <li>Las estimaciones de citas de revistas nuevas o pequeñas pueden ser inestables. POSI aplica requisitos mínimos de muestra, cobertura y tamaño de la categoría, y marca como provisionales las clasificaciones que no los cumplen por completo.</li>
            <li>El PNCI reduce las diferencias entre disciplinas y de cobertura de las bases de datos, pero no puede eliminarlas; los indicadores de citas miden el rendimiento en citas, no todas las dimensiones de la calidad académica.</li>
            <li>Panorama Scholarly Group publica tanto POSI como algunas de las revistas que este incluye. Consulte la <Link href={L('/coi/')}>declaración de conflicto de intereses</Link>.</li>
          </ul>
          <p>La forma de obtener cada cifra se expone en la <Link href={L('/methodology/')}>metodología</Link>.</p>
        </section>

        <section aria-labelledby="cite">
          <h2 id="cite">Cómo citar POSI</h2>
          <p className="formula" lang="en">Panorama Open Scholarly Index (POSI). Panorama Scholarly Group Ltd. https://posi.panorama-sg.com. Accessed [date].</p>
          <p>
            Al reutilizar los datos, deben citarse también las fuentes originales indicadas en cada registro, como Crossref y OpenAlex. Las licencias se describen en <Link href={L('/docs/data/#license')}>fuentes de datos y acceso</Link>.
          </p>
        </section>
      </div>
    </div>
  )
}
