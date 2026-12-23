import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'

export const meta = {
  title: 'Fuentes de datos y acceso',
  description: 'Procedencia de los datos de POSI, frecuencia de actualización y forma de descargarlos y reutilizarlos.',
}

const L = (p: string) => localizedHref('es', p)

const SOURCES = [
  ['Crossref', 'Lista de revistas, ISSN, número de DOI, metadatos de artículos, citas por documento para el PNCI y el PCS, comprobación de certificados', 'A diario'],
  ['OpenAlex', 'Perfiles de revistas, temas, producción y citas por año, índice h, estado de acceso abierto y de DOAJ, búsqueda de publicaciones', 'A diario; la búsqueda, en tiempo real'],
  ['DataCite', 'Registros integrados en la búsqueda de publicaciones; artículos de revistas cuyos DOI están registrados en DataCite (incluido Zenodo), en sus listas de publicaciones y, cuando Crossref no contiene ninguna de sus obras, para los datos de artículos del AJR y el PCS; páginas de publicaciones cuando OpenAlex no puede responder', 'Búsqueda y listas, en tiempo real; AJR y PCS, en cada ejecución'],
  ['Zenodo', 'Registros integrados en la búsqueda de publicaciones; registros de Zenodo, con archivos y licencias, en las páginas de publicaciones cuando las fuentes anteriores no pueden responder', 'En tiempo real'],
  ['Sitios web de las revistas', 'Pruebas para el AJR: políticas de gobernanza editorial, revisión por pares, integridad de la investigación y transparencia', 'Mensual, Colección Principal'],
  ['Equipo editorial de POSI', 'Registros de la Colección Principal, evaluaciones PQF, clasificaciones temáticas confirmadas, decisiones de certificación', 'Con cada decisión'],
]

const FORMATS = [
  ['Directorio de revistas', 'CSV por categoría temática', <Link key="j" href={L('/journals/')}>Revistas</Link>],
  ['Clasificación por citas', 'CSV y JSON por categoría PSC', <Link key="r" href={L('/rankings/')}>Clasificaciones</Link>],
  ['Registros de revistas', 'JSON por registro', <Link key="d" href={L('/datasets/')}>Descarga de datos</Link>],
  ['Resultados de la búsqueda de publicaciones', 'CSV, BibTeX y RIS', <Link key="p" href={L('/publications/')}>Publicaciones</Link>],
  ['Instantáneas completas de los datos', 'JSON, con control de versiones', <Link key="s" href={L('/datasets/')}>Descarga de datos</Link>],
]

export function Page() {
  return (
    <div>
      <PageHeader locale="es" title="Fuentes de datos y acceso" crumbs={[{ label: 'Documentación', href: L('/docs/') }, { label: 'Fuentes de datos y acceso' }]}>
        <p className="max-w-[68ch]">
          Procedencia de los datos de POSI, frecuencia con que cambian y forma de descargarlos y reutilizarlos.
        </p>
      </PageHeader>

      <div className="doc">
        <section aria-labelledby="sources">
          <h2 id="sources">Fuentes</h2>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>Fuente</th><th>Uso</th><th>Actualización</th></tr></thead>
              <tbody>
                {SOURCES.map(([s, u, f]) => (
                  <tr key={s}><td className="font-medium whitespace-nowrap">{s}</td><td className="text-[15px]">{u}</td><td className="text-[15px] min-w-[130px]">{f}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Cada valor de un registro indica su fuente. Los valores de los registros externos se muestran tal como estos los ofrecen; las declaraciones de las editoriales se señalan como declaradas. Consulte <Link href={L('/docs/provenance/')}>procedencia y verificación</Link>.
          </p>
        </section>

        <section aria-labelledby="formats">
          <h2 id="formats">Descargas</h2>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>Datos</th><th>Formato</th><th>Ubicación</th></tr></thead>
              <tbody>
                {FORMATS.map(([d, f, w]) => (
                  <tr key={d as string}><td className="font-medium whitespace-nowrap">{d}</td><td className="text-[15px]">{f}</td><td className="text-[15px]">{w}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            La definición de los campos figura en el <Link href={L('/docs/schema/')}>esquema de los registros</Link>. Cada descarga indica la versión de la metodología y la fecha con que se elaboró.
          </p>
        </section>

        <section aria-labelledby="license">
          <h2 id="license">Licencia y atribución</h2>
          <p>
            Los datos de POSI se publican bajo CC BY 4.0. Deben citarse así: <em lang="en">Panorama Open Scholarly Index (POSI), Panorama Scholarly Group Ltd., accessed [date]</em>. Los metadatos de terceros conservan su licencia original: los datos de OpenAlex son CC0 y los metadatos de Crossref están disponibles sin restricciones.
          </p>
        </section>

        <section aria-labelledby="api">
          <h2 id="api">API para desarrolladores</h2>
          <p>
            No hay servidor de consultas ni clave de API. La interfaz para desarrolladores es la capa de datos estática y con control de versiones disponible en <span className="font-mono text-[14px]">data.posi.panorama-sg.com</span>, descrita en un <a href="/openapi.json">documento OpenAPI 3.1</a>: comience en <span className="font-mono text-[14px]">/current.json</span>, consulte en el manifiesto de la instantánea o de la versión la procedencia y las versiones de la metodología, verifique los archivos con <span className="font-mono text-[14px]">SHA256SUMS</span> y descargue colecciones completas. No hay filtrado, búsqueda ni paginación en el servidor; el filtrado debe hacerse en el cliente. Una instantánea fechada no es una versión formal: en trabajos reproducibles debe citarse el identificador de la versión (por ejemplo, POSI-R-2026.1). Los valores ausentes se omiten o son null; nunca se sustituyen por ceros.
          </p>
        </section>

        <section aria-labelledby="corrections">
          <h2 id="corrections">Correcciones</h2>
          <p>
            Los datos de los registros se corrigen en su origen: las editoriales actualizan Crossref desde su cuenta de miembro, y OpenAlex acepta correcciones mediante su formulario de asistencia. POSI incorpora el cambio en la siguiente actualización diaria. Para los registros y las clasificaciones de POSI, escriba a <a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a>.
          </p>
        </section>
      </div>
    </div>
  )
}
