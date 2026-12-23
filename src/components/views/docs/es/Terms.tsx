import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'

export const meta = {
  title: 'Condiciones de uso',
  description: 'Condiciones que rigen el uso de Panorama Open Scholarly Index en posi.panorama-sg.com.',
}

const L = (p: string) => localizedHref('es', p)

export function Page() {
  return (
    <div>
      <PageHeader locale="es" title="Condiciones de uso" crumbs={[{ label: 'POSI', href: L('/') }, { label: 'Información legal' }, { label: 'Condiciones de uso' }]}>
        <p className="max-w-[68ch]">
          Estas condiciones rigen el uso de posi.panorama-sg.com («POSI»), publicado por Panorama Scholarly Group Ltd., RAE de Hong Kong («nosotros»). El uso de POSI implica su aceptación.
        </p>
      </PageHeader>

      <div className="doc">
        <p className="callout">
          Esta traducción se ofrece a título informativo. En caso de discrepancia entre la versión española y el <Link href="/terms/">original en inglés</Link>, prevalecerá este último.
        </p>
        <section aria-labelledby="service">
          <h2 id="service">1. El servicio</h2>
          <p>
            POSI es un índice de citas y directorio de revistas. Su contenido combina metadatos de Crossref y OpenAlex con la clasificación temática, la evaluación y las clasificaciones propias de POSI, elaboradas conforme a la <Link href={L('/methodology/')}>metodología</Link> y la <Link href={L('/editorial-policy/')}>política editorial</Link> publicadas.
          </p>
        </section>

        <section aria-labelledby="license">
          <h2 id="license">2. Licencias de los datos y del software</h2>
          <p>
            Los datos de POSI se ofrecen bajo la licencia CC BY 4.0: pueden reutilizarse y redistribuirse con atribución a POSI. Los metadatos de terceros conservan su licencia original. El software de POSI se ofrece bajo la licencia MIT. No se autoriza el uso del nombre y el logotipo de POSI de manera que sugiera su respaldo.
          </p>
        </section>

        <section aria-labelledby="use">
          <h2 id="use">3. Uso de las clasificaciones y los certificados</h2>
          <p>
            Las orientaciones sobre <Link href={L('/responsible-use/')}>uso responsable</Link> forman parte de estas condiciones. Un certificado de indexación acredita que una publicación apareció en una revista indexada por POSI en la fecha de expedición; cualquier persona puede comprobarlo en la página de <Link href={L('/certificate/verify/')}>verificación de certificados</Link>. No está permitido alterar un certificado ni presentar la indexación como certificación de la Colección Principal cuando no lo es.
          </p>
        </section>

        <section aria-labelledby="warranty">
          <h2 id="warranty">4. Ausencia de garantía</h2>
          <p>
            POSI se ofrece «tal cual». Procuramos mantener la exactitud de los registros y corregir los errores con prontitud, pero no garantizamos que ningún registro, puntuación o clasificación sea completo, esté actualizado o carezca de errores. Los datos de los registros externos se muestran tal como estos los facilitan.
          </p>
        </section>

        <section aria-labelledby="liability">
          <h2 id="liability">5. Limitación de responsabilidad</h2>
          <p>
            En la máxima medida permitida por la ley, Panorama Scholarly Group Ltd. no responde de ninguna pérdida derivada de la confianza depositada en los datos, las clasificaciones o los certificados de POSI.
          </p>
        </section>

        <section aria-labelledby="links">
          <h2 id="links">6. Sitios externos</h2>
          <p>
            POSI enlaza a sitios web de revistas, servicios de resolución de DOI y otros servicios. No somos responsables de su contenido ni de su disponibilidad.
          </p>
        </section>

        <section aria-labelledby="law">
          <h2 id="law">7. Ley aplicable y cambios</h2>
          <p>
            Estas condiciones se rigen por las leyes de la RAE de Hong Kong. Los cambios se publican en esta página. Las consultas pueden enviarse a <a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a>.
          </p>
        </section>
      </div>
    </div>
  )
}
