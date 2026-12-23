import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'

export const meta = {
  title: 'Indicadores de citas: PCI, PNCI y PCS',
  description: 'Análisis de citas de POSI: PCI (impacto de citas de la fuente, solo revistas de la Colección Principal), PNCI (normalizado por campo, año y tipo de documento; indicador de la Clasificación por citas oficial) y PCS (indicador complementario basado en Crossref).',
}

const L = (p: string) => localizedHref('es', p)

export function Page() {
  return (
    <div>
      <PageHeader locale="es" title="Indicadores de citas: PCI, PNCI y PCS" crumbs={[{ label: 'POSI', href: L('/') }, { label: 'Metodología', href: L('/methodology/') }, { label: 'Indicadores de citas' }]}>
        <p className="max-w-[68ch]">
          El PCI es uno de los componentes del análisis de citas de POSI. El PNCI es el indicador normalizado que se utiliza en la Clasificación por citas oficial de cada categoría temática. El PCS ofrece una perspectiva complementaria e independiente de las citas.
        </p>
      </PageHeader>

      <div className="doc">
        <h2 id="pci">PCI — POSI Citation Impact</h2>
        <p>
          Citas por documento recibidas por los documentos citables de una revista en una ventana de publicación de dos años, según OpenAlex (<code>PCI-1.0</code>; se calcula además una variante de cinco años, PCI-5). El PCI es el indicador del rendimiento en citas de la fuente. No se normaliza por campo, por lo que no se compara entre campos ni determina una posición.
        </p>
        <p>
          El PCI es un indicador de la Colección Principal: se ofrece únicamente para las revistas de esa colección. Las revistas indexadas no tienen PCI; su rendimiento en citas se muestra mediante el PNCI y el PCS.
        </p>
        <h2 id="pnci">PNCI — POSI Normalized Citation Indicator</h2>
        <p className="formula">PNCI = (1 / n) × Σ C<sub>i</sub> / E(field<sub>i</sub>, year<sub>i</sub>, type<sub>i</sub>)</p>
        <p>
          Las citas de cada documento admisible se dividen entre la media de citas de todos los documentos del mismo campo PSC, año de publicación y tipo, y los cocientes se promedian para el conjunto de documentos de la revista. 1.00 es la media del grupo de comparación. Como cada documento se compara con otros similares, una revista grande no obtiene mejor posición por su tamaño, y los documentos antiguos no pesan más que los recientes (<code>PNCI-1.0</code>).
        </p>
        <p>
          <strong>Los cuartiles de citas y las POSI Zones se basan en los percentiles de PNCI dentro de las categorías PSC admisibles.</strong> Consulte el <Link href={L('/methodology/#ranking')}>método de clasificación</Link>.
        </p>
        <h2 id="pcs">PCS — POSI Citation Score</h2>
        <p>
          Media de citas en Crossref de los documentos citables de una revista de los cuatro años completos anteriores al año del indicador (<code>PCS-1.0</code>): una perspectiva del rendimiento en citas independiente de OpenAlex.
        </p>
        <p>
          <strong>El PCS es un indicador de citas complementario y no determina la posición por citas, el percentil de citas, el cuartil de citas ni la POSI Zone oficiales de POSI.</strong>
        </p>
        <h2 id="reading">Lectura conjunta de los tres indicadores</h2>
        <ul>
          <li>Los tres indicadores se muestran en paralelo; nunca se promedian ni se utilizan para corregirse entre sí.</li>
          <li>El total de citas se muestra como descripción de la revista y nunca determina una posición.</li>
          <li>Los indicadores de citas miden el rendimiento en citas, no todas las dimensiones de la calidad académica.</li>
        </ul>
      </div>
    </div>
  )
}
