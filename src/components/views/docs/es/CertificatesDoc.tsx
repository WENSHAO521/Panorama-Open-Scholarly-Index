import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { MAX_DOIS } from '@/lib/certificate'
import { ZONES_VERSION } from '@/lib/zones'

export const meta = {
  title: 'Cómo funcionan los certificados',
  description: 'Qué acredita un certificado de indexación de POSI, cómo se obtienen sus números y cómo se verifica sin necesidad de un servidor.',
}

const L = (p: string) => localizedHref('es', p)

export function Page() {
  return (
    <div className="max-w-[820px]">
      <PageHeader locale="es" title="Cómo funcionan los certificados" crumbs={[{ label: 'Documentación', href: L('/docs/') }, { label: 'Certificados' }]}>
        <p>
          Un certificado de indexación acredita que determinadas publicaciones están indexadas en Panorama Open Scholarly Index y si cada una apareció en una revista de la Colección Principal. Puede expedirse en la <Link href={L('/certificate/')} className="tlink">página de certificados</Link>, de forma gratuita e inmediata.
        </p>
      </PageHeader>

      <div className="doc">
        <h2 style={{ marginTop: 0 }}>Qué indexa POSI</h2>
        <p>
          POSI indexa todas las revistas con DOI registrados en Crossref o DataCite, o con un registro de fuente en OpenAlex. Cada DOI se comprueba en la agencia que lo registró, según indica doi.org. Una publicación está indexada cuando Crossref conserva su DOI como artículo de revista bajo el ISSN de una revista; cuando DataCite, o Zenodo si se trata de un DOI de Zenodo, lo conserva como artículo de una revista con ISSN; o, en su defecto, cuando OpenAlex lo registra con una revista como fuente. Los libros, capítulos, conjuntos de datos y preprints no son publicaciones de revista y no se certifican, como tampoco los artículos de revista cuyo registro no indica el ISSN de una revista.
        </p>
        <p>
          Google Scholar no dispone de API pública ni permite consultas automatizadas, por lo que no puede formar parte de la comprobación. Los resultados enlazan cada publicación a una búsqueda en Google Scholar, de modo que su presencia pueda confirmarse manualmente.
        </p>
        <p>
          Dentro del índice, las revistas que solicitaron la certificación y superaron la evaluación editorial PQF forman la <Link href={L('/core-collection/')}>Colección Principal</Link>. El certificado indica el estado de la revista de cada publicación: <strong>Core Collection</strong> o <strong>Indexed</strong>.
        </p>
        <h2>Qué contiene el certificado</h2>
        <ul>
          <li>El número de certificado, la fecha de expedición y la instantánea de datos con la que se realizó la comprobación.</li>
          <li>El solicitante, la afiliación y la finalidad, tal como los introdujo la persona que lo expide. Estos datos no se verifican.</li>
          <li>De cada publicación indexada: título, autores, revista, volumen, número, páginas, año, DOI, ISSN, el registro a través del cual se indexó, un número de registro, el estado de la revista y el número de citas en el registro en la fecha de expedición.</li>
          <li>Un código QR y una dirección para la verificación.</li>
        </ul>
        <p>
          Pueden comprobarse hasta {MAX_DOIS} DOI a la vez. Los DOI no indexados se cuentan, pero no se enumeran. Los certificados se expiden en inglés.
        </p>
        <h2>Cómo se generan los números</h2>
        <p>
          El <strong>número de certificado</strong> (<code>PC-XXXX-XXXX-XXXX</code>) son las 12 primeras cifras hexadecimales del SHA-256 de <code>POSI-CERT-2|date of issue|snapshot|DOIs</code>, con los DOI en minúsculas y ordenados. El <strong>número de registro</strong> (<code>POSI-A-XXXXX-XXXXX</code>) son las 10 primeras cifras hexadecimales del SHA-256 del DOI en minúsculas, de modo que una publicación conserva el mismo número de registro con independencia de lo que ocurra con su revista. Ambos son deterministas y cualquier persona puede volver a calcularlos; el código se encuentra en <code>src/lib/certificate.ts</code>.
        </p>
        <h2>Cómo funciona la verificación</h2>
        <p>
          La verificación no depende de un registro de certificados expedidos. Cada certificado se vuelve a derivar a partir de su contenido:
        </p>
        <ul>
          <li>El número de certificado se vuelve a calcular a partir de la fecha, la instantánea y la lista de DOI del enlace. Si no coincide, el certificado ha sido alterado.</li>
          <li>Cada DOI se comprueba de nuevo en Crossref, DataCite, Zenodo, OpenAlex y el índice actual de POSI. Se comunican los cambios posteriores a la expedición, como la salida de una revista de la Colección Principal.</li>
        </ul>
        <p>
          Como los hechos se comprueban de nuevo cada vez, un certificado que afirme que una publicación está indexada cuando no lo está no supera la verificación, sea quien sea su autor. Los nombres y las finalidades impresos no forman parte del enlace y no se verifican; quienes reciban un certificado deben confirmar la identidad por separado.
        </p>
        <h2 id="zone-certificates">Certificados de Zone</h2>
        <p>
          Un <Link href={L('/certificate/zone/')}>certificado de Zone</Link> acredita la <Link href={L('/methodology/#zones')}>POSI Zone</Link> de una revista en la Clasificación por citas vigente, es decir, la zona de su percentil de PNCI dentro de su categoría temática PSC (Zone 1: 5 % superior; Zone 2: 5–20 % superior; Zone 3: 20–50 % superior; Zone 4: 50 % inferior). Está disponible para todas las revistas con una Zone <strong>oficial</strong> (posición oficial en una categoría de al menos 50 revistas clasificadas), desde la página de perfil de la revista y sin necesidad de solicitud.
        </p>
        <ul>
          <li>La categoría, la Zone, la posición por citas, el tamaño de la categoría, el percentil y el cuartil de citas.</li>
          <li>El título, la editorial, los ISSN y el POSI ID de la revista, su PNCI, y la instantánea de la clasificación, la instantánea de datos y la regla de Zones (<code>{ZONES_VERSION}</code>) de las que proceden.</li>
        </ul>
        <p>
          El <strong>número de certificado</strong> (<code>PZ-XXXX-XXXX-XXXX</code>) son las 12 primeras cifras hexadecimales del SHA-256 de <code>POSI-ZONE-CERT-2|zone rule|date of issue|POSI ID|edition year|category|zone</code>. La verificación lo vuelve a calcular a partir del registro de clasificación vigente de la revista. Las posiciones se omiten deliberadamente, de modo que un certificado sigue siendo válido mientras se mantenga su Zone y deja de verificarse cuando la Zone cambia o cuando cambia el año de la edición, con la nueva edición anual de cada diciembre. El código se encuentra en <code>src/lib/zone-certificate.ts</code>.
        </p>
        <p>
          Los certificados expedidos antes del 28 de septiembre de 2026 indicaban Zones de la prueba retirada basada en el PCS (<code>POSI-ZONES-1.0</code>, <code>POSI-ZONE-CERT-1</code>). Esa clasificación se ha retirado, por lo que ya no se verifican.
        </p>
        <h2>Uso adecuado</h2>
        <p>
          Un certificado deja constancia del estado de indexación o de la posición en la clasificación. No constituye una evaluación de la calidad de una publicación ni de una revista. Consulte <Link href={L('/responsible-use/')}>uso responsable</Link>.
        </p>
      </div>
    </div>
  )
}
