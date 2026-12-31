import Link from 'next/link'
import { PageHeader, OnThisPage } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { PQF_FACTORS, PQF_STATUS } from '@/i18n/pages/es/terms'
import { PQF_STATUS_BANDS, type PqfStatus } from '@/lib/evaluation/rules'
import { PQF } from '../shared/EditorialPolicy'

export const meta = {
  title: 'Política editorial',
  description: 'Cómo se indexan las revistas en POSI, cómo se certifica la Colección Principal y cómo se revisa, modifica y recurre la cobertura.',
}

const L = (p: string) => localizedHref('es', p)

/** What each PQF factor assesses, by code. */
const FACTOR_BODY: Record<string, string> = {
  JTF: 'Gobernanza publicada, políticas editoriales, cargos a los autores y directrices para revisores.',
  MQF: 'Identificadores de artículos, resúmenes, palabras clave y listas de referencias depositados en Crossref.',
  EGF: 'Comité editorial verificable, su diversidad geográfica y la independencia de los revisores.',
  TDF: 'Metadatos de artículos legibles por máquina, enlaces DOI operativos y páginas de la revista accesibles.',
  CVF: 'Datos de citas visibles en Crossref, OpenAlex y OpenCitations, con listas de referencias abiertas.',
  RIF: 'Políticas sobre retractaciones, control de similitud, disponibilidad de datos, ética y autoría.',
}

// Status bands from the central evaluation module (POSI-EVAL-1.0 § 2).
const OUTCOME_RESULT: Record<PqfStatus, string> = {
  eligible: 'Admitida en la Colección Principal.',
  review_required: 'Revisada por el equipo editorial antes de la decisión.',
  insufficient_evidence: 'No admitida. La revista puede volver a presentar la solicitud cuando publique las pruebas que faltan.',
  not_eligible: 'No admitida.',
}

const OUTCOMES = PQF_STATUS_BANDS.map(([status, min], i) => [
  PQF_STATUS[status],
  i === 0 ? `${min.toFixed(2)} o más` : min === 0 ? `Menos de ${PQF_STATUS_BANDS[i - 1][1]}` : `${min.toFixed(2)}–${(PQF_STATUS_BANDS[i - 1][1] - 0.01).toFixed(2)}`,
  OUTCOME_RESULT[status],
])

const STATES = [
  ['Revisión continua', 'Todas las revistas de la Colección Principal se comprueban de nuevo con los mismos criterios al menos una vez al año, o antes si se plantea alguna inquietud.'],
  ['Advertencia', 'Un problema concreto sin resolver, como la eliminación de una página de políticas o un comité editorial que ya no puede verificarse. El problema se muestra en el registro de la revista mientras POSI solicita una respuesta a la editorial.'],
  ['Suspensión', 'Una advertencia no resuelta a tiempo o la constatación de un problema de integridad de las citas. Los indicadores afectados dejan de mostrarse, con indicación del motivo. El registro permanece visible.'],
  ['Retirada voluntaria', 'A petición de la editorial, por cualquier motivo. No se considera un problema de integridad.'],
  ['Cese', 'La revista ha dejado de publicarse. El registro conserva la fecha de su última publicación.'],
  ['Exclusión', 'Eliminación permanente de la Colección Principal tras una suspensión no resuelta o una infracción grave de integridad confirmada. El registro indica el motivo.'],
  ['Readmisión', 'Una revista suspendida o excluida que resuelva el problema puede volver mediante la misma evaluación que una solicitud nueva.'],
]

const CONTENTS: [string, string][] = [
  ['tiers', 'Dos niveles de cobertura'],
  ['certification', 'Certificación para la Colección Principal'],
  ['evidence', 'Criterios sobre las pruebas'],
  ['review', 'Revisión continua y cambios en la cobertura'],
  ['principles', 'Principios'],
  ['appeals', 'Correcciones y recursos'],
]

export function Page() {
  return (
    <div>
      <PageHeader locale="es" title="Política editorial" crumbs={[{ label: 'POSI', href: L('/') }, { label: 'Acerca de', href: L('/about/') }, { label: 'Política editorial' }]}>
        <p className="max-w-[68ch]">
          Cómo se incorporan las revistas a POSI, cómo se certifica la Colección Principal y cómo se revisa y modifica la cobertura.
        </p>
      </PageHeader>

      <OnThisPage items={CONTENTS} locale="es" />

      <div className="doc">
        <section aria-labelledby="tiers">
          <h2 id="tiers">1. Dos niveles de cobertura</h2>
          <h3>Indexada</h3>
          <p>
            Se indexa toda revista académica con ISSN que esté registrada en Crossref o descrita por OpenAlex. Las revistas indexadas figuran en el <Link href={L('/journals/')}>directorio de revistas</Link>, disponen de una página de perfil, pueden entrar en las <Link href={L('/rankings/')}>clasificaciones</Link> y sus publicaciones pueden obtener <Link href={L('/certificate/')}>certificados de indexación</Link>. Las revistas sin ISSN no se indexan; los registros se cotejan únicamente por ISSN, nunca por título.
          </p>
          <h3>Colección Principal</h3>
          <p>
            La <Link href={L('/core-collection/')}>Colección Principal</Link> comprende las revistas que solicitaron la certificación y superaron la evaluación editorial conforme al POSI Quality Framework (PQF). La admisión se realiza únicamente mediante solicitud. Las revistas de la Colección Principal se identifican como tales en todo POSI y en los certificados.
          </p>
        </section>

        <section aria-labelledby="certification">
          <h2 id="certification">2. Certificación para la Colección Principal</h2>
          <p>
            La editorial presenta la solicitud mediante el <Link href={L('/certification/')}>formulario de certificación</Link>. La revista debe estar ya indexada. POSI evalúa únicamente pruebas públicas: el sitio web de la revista, sus metadatos en los registros y los metadatos de artículos depositados. La decisión se comunica en un plazo de diez a veinte días hábiles.
          </p>
          <h3>Criterios de evaluación</h3>
          <p>
            El PQF puntúa seis factores sobre un total de 100 puntos. Cada criterio de un factor se cumple o no se cumple, y los puntos se asignan en proporción a los criterios cumplidos.
          </p>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>Factor</th><th>Qué evalúa</th><th className="num">Puntos</th></tr></thead>
              <tbody>
                {PQF.map((f, i) => (
                  <tr key={f.code}>
                    <td className="whitespace-nowrap"><span className="font-mono text-[14px] mr-2" style={{ color: 'var(--muted)' }}>{f.code}</span>{PQF_FACTORS[i]}</td>
                    <td className="text-[15px]">{FACTOR_BODY[f.code]}</td>
                    <td className="num">{f.pts}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h3>Resultados</h3>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>Estado</th><th>Puntuación PQF</th><th>Resultado</th></tr></thead>
              <tbody>
                {OUTCOMES.map(([s, r, d]) => (
                  <tr key={s}><td className="whitespace-nowrap font-medium">{s}</td><td className="whitespace-nowrap font-mono text-[14px]">{r}</td><td className="text-[15px]">{d}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            El PQF es una evaluación de admisibilidad y calidad. No es un indicador de clasificación por citas y no determina el cuartil de citas ni la POSI Zone. El PQF decide únicamente la admisión: nunca clasifica revistas, y la calificación por letras que conservan los registros PQF antiguos no se publica. La Clasificación por citas se calcula a partir del PNCI, como se describe en la <Link href={L('/methodology/#ranking')}>metodología</Link>.
          </p>
        </section>

        <section aria-labelledby="evidence">
          <h2 id="evidence">3. Criterios sobre las pruebas</h2>
          <ul>
            <li>Los identificadores (ISSN, ISSN-L, prefijo DOI, identificador de OpenAlex) se confirman en el registro emisor antes de marcar un registro como verificado.</li>
            <li>Los metadatos de los registros externos se conservan con indicación del registro del que proceden.</li>
            <li>Las declaraciones de una revista, como el modelo de revisión por pares o la frecuencia de publicación, se registran como declaradas, no como observadas.</li>
            <li>Los valores calculados indican la versión de la metodología con que se obtuvieron.</li>
          </ul>
          <p>Consulte en <Link href={L('/docs/provenance/')}>procedencia y verificación</Link> cómo se asigna cada estado.</p>
        </section>

        <section aria-labelledby="review">
          <h2 id="review">4. Revisión continua y cambios en la cobertura</h2>
          <div className="ledger-scroll">
            <table className="ledger">
              <tbody>
                {STATES.map(([s, d]) => (
                  <tr key={s}><td className="whitespace-nowrap font-medium align-top">{s}</td><td className="text-[15px]">{d}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>Los cambios en la cobertura se anuncian en <Link href={L('/announcements/')}>noticias</Link>.</p>
        </section>

        <section aria-labelledby="principles">
          <h2 id="principles">5. Principios</h2>
          <ul>
            <li>El modelo de acceso de una revista y su presencia en otras bases de datos nunca son, por sí mismos, motivo de inclusión, advertencia o eliminación.</li>
            <li>Toda advertencia, suspensión o exclusión indica las pruebas en que se basa.</li>
            <li>Los registros nunca se eliminan sin aviso. El historial de un registro sigue siendo público.</li>
            <li>Ninguna puntuación, posición ni cuartil se fija o modifica manualmente.</li>
            <li>Las revistas publicadas por Panorama Scholarly Group se evalúan con los mismos criterios. Consulte la <Link href={L('/coi/')}>declaración de conflicto de intereses</Link>.</li>
          </ul>
        </section>

        <section aria-labelledby="appeals">
          <h2 id="appeals">6. Correcciones y recursos</h2>
          <p>
            Las editoriales pueden solicitar la corrección de un registro o recurrir una decisión de certificación, advertencia, suspensión o exclusión escribiendo a <a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a> y adjuntando las pruebas pertinentes. Los recursos se comprueban de nuevo con arreglo a los criterios publicados. Mientras no se haya designado a un revisor independiente, POSI los resuelve por sí mismo y así lo indica en su respuesta. El estado del recurso se muestra en el registro mientras se tramita.
          </p>
        </section>
      </div>
    </div>
  )
}
