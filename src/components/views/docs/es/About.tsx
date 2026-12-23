import Link from 'next/link'
import { localizedHref } from '@/i18n/alternates'
import type { Data } from '../en/About'

const L = (p: string) => localizedHref('es', p)

export function Page({ core, psg }: Data) {
  return (
    <div className="doc mt-12">
      <section aria-labelledby="provides">
        <h2 id="provides">Servicios</h2>
        <p>POSI ofrece los servicios siguientes, todos ellos gratuitos y sin necesidad de registro:</p>
        <ul>
          <li><Link href={L('/publications/')}>Búsqueda de publicaciones</Link> en más de 300 millones de obras, con exportación de citas y enlaces a las versiones de acceso abierto.</li>
          <li>Un <Link href={L('/journals/')}>directorio de revistas</Link> que comprende todas las revistas indexadas. Cada revista dispone de un registro propio con sus identificadores, producción y citas anuales, clasificación temática, temas de investigación y posición en la clasificación.</li>
          <li>La <Link href={L('/core-collection/')}>Colección Principal</Link>, formada por las revistas que han solicitado la certificación y han superado la evaluación editorial.</li>
          <li>La <Link href={L('/rankings/')}>Clasificación de revistas por citas</Link>, según el PNCI dentro de cada categoría temática, con posición por citas, percentil, cuartil de citas (C-Q1 a C-Q4) y POSI Zone.</li>
          <li><Link href={L('/certificate/')}>Certificados de indexación</Link> expedidos a los autores, que cualquier persona puede verificar.</li>
          <li><Link href={L('/datasets/')}>Descarga de datos</Link> del directorio de revistas, las clasificaciones y los registros de revistas.</li>
        </ul>
      </section>

      <section aria-labelledby="coverage">
        <h2 id="coverage">Alcance de la cobertura</h2>
        <p>
          POSI indexa revistas, no envíos individuales. Una revista se incluye cuando tiene ISSN y está registrada en Crossref o descrita en OpenAlex. Todas las revistas indexadas figuran en el directorio de revistas; aquellas cuyos datos de citas cumplen los requisitos mínimos se incluyen también en la Clasificación por citas. La Colección Principal es un nivel distinto, en el que una revista solo se admite previa solicitud de certificación. Las normas aplicables se establecen en la <Link href={L('/editorial-policy/')}>política editorial</Link>.
        </p>
      </section>

      <section aria-labelledby="data">
        <h2 id="data">Fuentes de datos y calendario de actualización</h2>
        <p>
          Los metadatos de las revistas se obtienen de Crossref y OpenAlex y se actualizan a diario. La búsqueda de publicaciones utiliza además DataCite y Zenodo. La Clasificación por citas se publica cada año en diciembre, y las calificaciones AJR de las revistas de la Colección Principal se revisan mensualmente. Ambas se elaboran con arreglo a un método sujeto a control de versiones y documentado en la <Link href={L('/methodology/')}>metodología</Link>.
        </p>
      </section>

      <section aria-labelledby="independence">
        <h2 id="independence">Independencia e integridad</h2>
        <p>
          POSI es independiente de Web of Science, Scopus y DOAJ. La inclusión en esos u otros servicios no influye en la inclusión en POSI, en la admisión en la Colección Principal ni en ninguna puntuación o clasificación. Las clasificaciones se generan mediante código de cálculo sujeto a control de versiones, y ninguna editorial, editor, patrocinador ni miembro del personal puede modificar manualmente un resultado publicado.
        </p>
      </section>

      <section aria-labelledby="coi">
        <h2 id="coi">Conflicto de intereses</h2>
        <p>
          Panorama Scholarly Group Ltd. publica POSI y es a la vez editorial de revistas académicas. De las {core} revistas de la Colección Principal, {psg} son publicadas por Panorama Scholarly Group. Estas revistas se evalúan con los mismos criterios que todas las demás. Se recomienda a los usuarios que tengan en cuenta esta relación. Las revistas afectadas se enumeran en la <Link href={L('/coi/')}>declaración de conflicto de intereses</Link>.
        </p>
      </section>

      <section aria-labelledby="licensing">
        <h2 id="licensing">Licencias</h2>
        <p>
          POSI es de código abierto. Los datos de POSI se publican bajo la licencia CC BY 4.0 y su software, bajo la licencia MIT. Los metadatos de terceros siguen sujetos a su licencia original: los datos de OpenAlex se publican bajo CC0 y los metadatos de Crossref se ofrecen sin restricciones.
        </p>
      </section>

      <section aria-labelledby="publisher">
        <h2 id="publisher">Entidad editora y contacto</h2>
        <address className="not-italic mt-3" lang="en">
          <strong style={{ color: 'var(--ink)' }}>Panorama Scholarly Group Ltd.</strong><br />
          Room 1508, 15/F., Office Tower Two, Grand Plaza<br />
          625 Nathan Road, Kowloon, Hong Kong SAR<br />
          <a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a>
        </address>
        <p>
          Las consultas reciben acuse de recibo en un plazo de dos a tres días hábiles. Las evaluaciones de certificación se completan en un plazo de diez a veinte días hábiles. El asunto que debe indicarse para cada tipo de solicitud se especifica en la página de <Link href={L('/contact/')}>contacto</Link>.
        </p>
      </section>

      <section aria-labelledby="use">
        <h2 id="use">Uso adecuado</h2>
        <p>
          Las clasificaciones de revistas evalúan revistas; no miden la calidad de artículos ni de investigadores concretos y no deben ser la única base de decisiones sobre contratación, promoción o financiación. Pueden consultarse más orientaciones en <Link href={L('/responsible-use/')}>uso responsable</Link>.
        </p>
      </section>
    </div>
  )
}
