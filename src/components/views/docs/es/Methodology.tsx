import Link from 'next/link'
import { PageHeader, OnThisPage } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { formatMonth } from '@/i18n/format'
import { PQF_STATUS, ZONE_SHARE } from '@/i18n/pages/es/terms'
import { AJR_RATING_SCALE, PQF_STATUS_BANDS, RANKING_THRESHOLDS, ajrRatingRange } from '@/lib/evaluation/rules'
import { RANKING_SNAPSHOT, RANKING_VERSION, PNCI_VERSION, ZONES_EDITION_VERSION, EVALUATION_EDITION_VERSION, getRankings } from '@/lib/rankings'

export const meta = {
  title: 'Metodología',
  description: 'Arquitectura de evaluación de revistas de POSI: admisibilidad en la Colección Principal según el PQF, calificaciones AJR del ciclo de vida, indicadores de citas PCI, PNCI y PCS, y Clasificación por citas basada en el PNCI, con cuartiles de citas y POSI Zones.',
}

const L = (p: string) => localizedHref('es', p)

const CONTENTS: [string, string][] = [
  ['architecture', 'Arquitectura de evaluación de POSI'],
  ['pqf', 'Admisibilidad en la Colección Principal — PQF'],
  ['ajr', 'Evaluación del ciclo de vida de las revistas — AJR'],
  ['indicators', 'Indicadores de citas'],
  ['ranking', 'Método de la Clasificación por citas'],
  ['percentiles', 'Percentiles de citas'],
  ['quartiles', 'Cuartiles de citas'],
  ['zones', 'POSI Zone'],
  ['minimum', 'Requisitos mínimos de datos'],
  ['ties', 'Empates'],
  ['provisional', 'Clasificaciones provisionales'],
  ['subjects', 'Asignación de categorías'],
  ['snapshots', 'Instantáneas de la clasificación'],
  ['versions', 'Control de versiones'],
  ['limitations', 'Limitaciones'],
]

const ZONE_METHOD: Record<number, string> = { 1: '5 % superior', 2: 'Percentiles 5–20 desde el primer puesto', 3: 'Percentiles 20–50 desde el primer puesto', 4: '50 % inferior' }

export function Page() {
  const { year } = getRankings()
  const t = RANKING_THRESHOLDS
  return (
    <div>
      <PageHeader locale="es" title="Metodología" crumbs={[{ label: 'POSI', href: L('/') }, { label: 'Acerca de', href: L('/about/') }, { label: 'Metodología' }]}>
        <p className="max-w-[68ch]">
          Cómo evalúa POSI las revistas: admisibilidad en la Colección Principal, calificaciones del ciclo de vida, indicadores de citas y Clasificación por citas dentro de cada categoría temática, con sus cuartiles y Zones. Las fórmulas, los umbrales y las versiones se publican aquí; las páginas de las revistas muestran únicamente los resultados.
        </p>
      </PageHeader>

      <OnThisPage items={CONTENTS} locale="es" />

      <div className="doc">
        <section aria-labelledby="architecture">
          <h2 id="architecture">1. Arquitectura de evaluación de POSI</h2>
          <p>
            POSI evalúa las revistas en cinco capas independientes (<code>{EVALUATION_EDITION_VERSION}</code>). Cada una responde a una pregunta y tiene su propio vocabulario; ninguna alimenta ni renombra a otra.
          </p>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>Capa</th><th>Pregunta</th><th>Se publica como</th></tr></thead>
              <tbody>
                <tr><td className="font-medium whitespace-nowrap">PQF</td><td className="text-[15px]">¿Puede la revista entrar o permanecer en la Colección Principal?</td><td className="text-[15px]">Puntuación de 0 a 100 y estado de admisibilidad</td></tr>
                <tr><td className="font-medium whitespace-nowrap">AJR</td><td className="text-[15px]">¿Qué solidez tienen el ciclo de vida y el desarrollo editorial de la revista?</td><td className="text-[15px]">Puntuación AJR de 0 a 100 y calificación AJR de A+ a D</td></tr>
                <tr><td className="font-medium whitespace-nowrap">PCI, PNCI, PCS</td><td className="text-[15px]">¿Qué muestran los datos de citas?</td><td className="text-[15px]">Indicadores de citas</td></tr>
                <tr><td className="font-medium whitespace-nowrap">Clasificación por citas</td><td className="text-[15px]">¿Qué lugar ocupa la revista dentro de su categoría PSC?</td><td className="text-[15px]">Posición por citas, percentil de citas y cuartil de citas de C-Q1 a C-Q4, a partir del PNCI</td></tr>
                <tr><td className="font-medium whitespace-nowrap">POSI Zone</td><td className="text-[15px]">Agrupación selectiva de POSI de la misma clasificación</td><td className="text-[15px]">De Zone 1 a Zone 4, a partir del mismo percentil</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            El PQF no es una clasificación. El AJR no es un cuartil. El PCS no determina ninguna posición. El PNCI es el indicador de las clasificaciones temáticas oficiales; el cuartil de citas es la agrupación habitual de su percentil en tramos de 25 puntos, y la POSI Zone, una agrupación selectiva del mismo percentil. Q1–Q4 se utilizan únicamente para el cuartil de citas, que se muestra como C-Q1 a C-Q4.
          </p>
        </section>

        <section aria-labelledby="pqf">
          <h2 id="pqf">2. Admisibilidad en la Colección Principal — PQF</h2>
          <p>
            El POSI Quality Framework puntúa seis factores sobre 100 puntos (transparencia, calidad de los metadatos, gobernanza editorial, visibilidad técnica, visibilidad de las citas e integridad de la investigación; véanse la <Link href={L('/pqf/')}>página del PQF</Link> y la <Link href={L('/editorial-policy/#certification')}>política editorial</Link>). Su resultado es un estado de admisibilidad:
          </p>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>Puntuación PQF</th><th>Estado</th></tr></thead>
              <tbody>
                {PQF_STATUS_BANDS.map(([s, min], i) => (
                  <tr key={s}><td className="font-mono text-[14px] whitespace-nowrap">{i === 0 ? `≥ ${min}` : min === 0 ? `< ${PQF_STATUS_BANDS[i - 1][1]}` : `${min}–${(PQF_STATUS_BANDS[i - 1][1] - 0.01).toFixed(2)}`}</td><td>{PQF_STATUS[s]}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <strong>El PQF es una evaluación de admisibilidad y calidad. No es un indicador de clasificación por citas y no determina el cuartil de citas ni la POSI Zone.</strong> El PQF puede utilizarse como filtro (por ejemplo, PQF ≥ 70), pero nunca como criterio de ordenación de revistas.
          </p>
        </section>

        <section aria-labelledby="ajr">
          <h2 id="ajr">3. Evaluación del ciclo de vida de las revistas — AJR</h2>
          <p>
            El AJR evalúa una revista según la etapa de su ciclo de vida, contada en meses desde su primera publicación. Se publica únicamente para las revistas de la Colección Principal; las demás no muestran AJR.
          </p>
          <ul>
            <li><strong>Observación</strong>, de 0 a 11 meses: demasiado pronto para calificar; sin puntuación.</li>
            <li><strong>AJR-E</strong> (calificación de revistas en etapa inicial), de 12 a 59 meses.</li>
            <li><strong>AJR-M</strong> (calificación de revistas consolidadas), 60 meses o más.</li>
          </ul>
          <p>Cada modelo ofrece una puntuación AJR de 0 a 100 y una calificación AJR:</p>
          <div className="ledger-scroll max-w-[420px]">
            <table className="ledger">
              <thead><tr><th>Puntuación AJR</th><th>Calificación AJR</th></tr></thead>
              <tbody>{AJR_RATING_SCALE.map(([r]) => <tr key={r}><td className="font-mono text-[14px]">{ajrRatingRange(r)}</td><td className="font-medium">{r}</td></tr>)}</tbody>
            </table>
          </div>
          <p>
            <strong>Las calificaciones AJR son calificaciones absolutas del ciclo de vida. No son cuartiles de citas y no deben interpretarse como clasificaciones relativas dentro de una materia.</strong> La calificación se obtiene únicamente de la puntuación. Los anteriores cuartiles E-Q y M-Q se han retirado y nunca se convierten en calificaciones. Consulte las <Link href={L('/ratings/')}>calificaciones AJR</Link>.
          </p>
        </section>

        <section aria-labelledby="indicators">
          <h2 id="indicators">4. Indicadores de citas</h2>
          <h3 id="pci">PCI — POSI Citation Impact</h3>
          <p>
            Indicador del rendimiento en citas de la fuente: citas por documento recibidas por los documentos citables de una revista en una ventana de publicación de dos años, según OpenAlex (<code>PCI-1.0</code>). El PCI no se normaliza por campo y no se compara entre campos. Es un indicador de la Colección Principal: se ofrece únicamente para las revistas de esa colección, y las revistas indexadas no lo tienen.
          </p>
          <h3 id="pnci">PNCI — POSI Normalized Citation Indicator</h3>
          <p>
            Indicador principal de clasificación. Las citas de cada documento admisible se dividen entre las citas esperadas de documentos similares:
          </p>
          <p className="formula">PNCI = (1 / n) × Σ C<sub>i</sub> / E(field<sub>i</sub>, year<sub>i</sub>, type<sub>i</sub>)</p>
          <ul>
            <li><em>C<sub>i</sub></em>: citas del documento <em>i</em>; <em>n</em>: documentos admisibles de la revista.</li>
            <li><em>E</em>: media de citas de todos los documentos admisibles del mismo campo PSC, año de publicación y tipo de documento. Cuando ese grupo tiene menos de 50 documentos, se utilizan el campo y el año de publicación.</li>
            <li>1.00 es la media del grupo de comparación; un valor superior a 1 está por encima de ella y uno inferior a 1, por debajo.</li>
            <li>Documentos: los documentos citables de los cuatro años completos anteriores al año del indicador, con el número de citas de Crossref (<code>{PNCI_VERSION}</code>).</li>
          </ul>
          <h3 id="pcs">PCS — POSI Citation Score</h3>
          <p>
            Indicador de citas complementario e independiente: media de citas en Crossref de los documentos citables de una revista de los cuatro años completos anteriores al año del indicador (para {year}: de {year - 4} a {year - 1}), <code>PCS-1.0</code>. Para una revista sin obras en Crossref (sus DOI están registrados en DataCite, como los de las revistas alojadas en Zenodo) se calcula a partir de los registros y las citas de DataCite; su PCS indica esa fuente y no es directamente comparable con uno basado en Crossref. Si una revista registra parte de sus artículos en Crossref y parte en DataCite, se cuentan ambos, cada artículo una sola vez. <strong>El PCS es un indicador de citas complementario y no determina la posición por citas, el percentil de citas, el cuartil de citas ni la POSI Zone oficiales de POSI.</strong>
          </p>
          <p>
            El PCI, el PNCI y el PCS se muestran en paralelo y nunca se promedian. El total de citas es descriptivo y nunca determina una posición. Más información sobre cada indicador en la página de <Link href={L('/pci/')}>indicadores de citas</Link>.
          </p>
        </section>

        <section aria-labelledby="ranking">
          <h2 id="ranking">5. Método de la Clasificación por citas</h2>
          <p>
            <strong>Los cuartiles de citas y las POSI Zones se basan en los percentiles de PNCI dentro de las categorías PSC admisibles.</strong>
          </p>
          <ol>
            <li>El grupo comprende las revistas de una categoría PSC que cumplen los requisitos mínimos de datos (§ 9). Las categorías nunca se combinan.</li>
            <li>Las revistas se ordenan por PNCI, de mayor a menor, con valores sin redondear.</li>
            <li>La posición por citas es el lugar en ese orden; las revistas empatadas la comparten (§ 10).</li>
          </ol>
        </section>

        <section aria-labelledby="percentiles">
          <h2 id="percentiles">6. Percentiles de citas</h2>
          <p>
            Para un grupo de revistas empatadas que ocupan las posiciones de <em>r</em><sub>start</sub> a <em>r</em><sub>end</sub> en un conjunto de <em>N</em>:
          </p>
          <p className="formula">r<sub>mid</sub> = (r<sub>start</sub> + r<sub>end</sub>) / 2 &nbsp;&nbsp; percentile = 100 × (N − r<sub>mid</sub> + 0.5) / N</p>
          <p>Los percentiles se almacenan con toda su precisión, se limitan al intervalo 0–100 y se muestran con un decimal.</p>
        </section>

        <section aria-labelledby="quartiles">
          <h2 id="quartiles">7. Cuartiles de citas</h2>
          <div className="ledger-scroll max-w-[420px]">
            <table className="ledger">
              <thead><tr><th>Percentil</th><th>Cuartil de citas</th></tr></thead>
              <tbody>
                <tr><td className="font-mono text-[14px]">≥ 75</td><td>C-Q1</td></tr>
                <tr><td className="font-mono text-[14px]">≥ 50, &lt; 75</td><td>C-Q2</td></tr>
                <tr><td className="font-mono text-[14px]">≥ 25, &lt; 50</td><td>C-Q3</td></tr>
                <tr><td className="font-mono text-[14px]">&lt; 25</td><td>C-Q4</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            La C significa «citas», para que los cuartiles de POSI no se confundan con los de otros servicios. Los cuartiles siguen el percentil, por lo que no siempre contienen exactamente el 25 % de una categoría.
          </p>
        </section>

        <section aria-labelledby="zones">
          <h2 id="zones">8. POSI Zone</h2>
          <p>Las POSI Zones utilizan el mismo percentil, contado desde el primer puesto de la clasificación:</p>
          <div className="ledger-scroll max-w-[560px]">
            <table className="ledger">
              <thead><tr><th>Percentil</th><th>Zone</th><th>Parte de la clasificación</th></tr></thead>
              <tbody>
                {([[1, '≥ 95'], [2, '≥ 80, < 95'], [3, '≥ 50, < 80'], [4, '< 50']] as const).map(([z, p]) => (
                  <tr key={z}><td className="font-mono text-[14px]">{p}</td><td className="font-medium">Zone {z} · {ZONE_SHARE[z]}</td><td className="text-[15px]">{ZONE_METHOD[z]}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Las Zones son independientes del cuartil: una revista C-Q1 puede estar en Zone 1, 2 o 3. Las Zones oficiales requieren una categoría de al menos {t.categoryOfficialZone} revistas clasificadas (§ 9). Regla <code>{ZONES_EDITION_VERSION}</code>; la prueba anterior basada en el PCS (<code>POSI-ZONES-1.0</code>) se ha retirado.
          </p>
        </section>

        <section aria-labelledby="minimum">
          <h2 id="minimum">9. Requisitos mínimos de datos</h2>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>Requisito</th><th>Oficial</th><th>En caso contrario</th></tr></thead>
              <tbody>
                <tr><td>Documentos citables admisibles</td><td className="text-[15px]">{t.officialItems} o más, de al menos {t.officialPublicationYears} años de publicación</td><td className="text-[15px]">{t.provisionalItems}–{t.officialItems - 1} documentos o un solo año: provisional. Menos de {t.provisionalItems}: datos insuficientes (periodo de observación para revistas de menos de 12 meses)</td></tr>
                <tr><td>Cobertura de citas</td><td className="text-[15px]">Datos de citas obtenidos para al menos el {t.minCoverage * 100} % de los documentos admisibles</td><td className="text-[15px]">Cobertura de citas incompleta: no se clasifica</td></tr>
                <tr><td>Categoría PSC</td><td className="text-[15px]">De confianza alta o confirmada por un editor, no multidisciplinar</td><td className="text-[15px]">Se muestra el PNCI, pero no se clasifica</td></tr>
              </tbody>
            </table>
          </div>
          <p>Lo que publica una categoría depende de su número de revistas clasificadas, <em>N</em>:</p>
          <div className="ledger-scroll max-w-[620px]">
            <table className="ledger">
              <thead><tr><th>N</th><th>Posición, percentil, cuartil de citas</th><th>POSI Zone</th></tr></thead>
              <tbody>
                <tr><td className="font-mono text-[14px]">≥ {t.categoryOfficialZone}</td><td>Sí</td><td>Oficial</td></tr>
                <tr><td className="font-mono text-[14px]">{t.categoryProvisionalZone}–{t.categoryOfficialZone - 1}</td><td>Sí</td><td>Provisional</td></tr>
                <tr><td className="font-mono text-[14px]">{t.categoryQuartile}–{t.categoryProvisionalZone - 1}</td><td>Sí</td><td>Ninguna</td></tr>
                <tr><td className="font-mono text-[14px]">&lt; {t.categoryQuartile}</td><td>No (solo PNCI): categoría demasiado pequeña</td><td>Ninguna</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            La antigüedad de una revista no determina su Clasificación por citas: una revista joven se clasifica en cuanto cumple estos requisitos, y la etapa de su ciclo de vida se muestra junto a ella.
          </p>
        </section>

        <section aria-labelledby="ties">
          <h2 id="ties">10. Empates</h2>
          <p>
            Las revistas con el mismo PNCI comparten la misma posición (1, 2, 2, 4) y el mismo percentil de rango medio y, por tanto, el mismo cuartil y la misma Zone. Los empates nunca se deshacen por título, ISSN, fecha ni identificador del registro.
          </p>
        </section>

        <section aria-labelledby="provisional">
          <h2 id="provisional">11. Clasificaciones provisionales</h2>
          <p>
            Una clasificación provisional ({t.provisionalItems}–{t.officialItems - 1} documentos admisibles, o documentos de un solo año de publicación) tiene posición, percentil y cuartil marcados como «Provisional» (por ejemplo, Provisional C-Q2) y no tiene Zone. Las revistas provisionales conservan su lugar en la categoría, por lo que los percentiles de las revistas oficiales no dependen de que aquellas se muestren.
          </p>
        </section>

        <section aria-labelledby="subjects">
          <h2 id="subjects">12. Asignación de categorías</h2>
          <p>
            A cada revista se le asigna una categoría principal de la <Link href={L('/subjects/')}>Clasificación temática de POSI</Link> (PSC), que comprende 42 categorías en seis áreas. La asignación se calcula a partir de los temas de OpenAlex de la revista mediante una correspondencia fija.
          </p>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>Asignación</th><th>Regla</th><th>Se clasifica</th></tr></thead>
              <tbody>
                <tr><td className="font-medium whitespace-nowrap">Confianza alta</td><td className="text-[15px]">La categoría principal reúne al menos el 35 % del peso temático de la revista y al menos 1,5 veces el de la siguiente, y la revista tiene al menos 50 obras.</td><td>Sí</td></tr>
                <tr><td className="font-medium whitespace-nowrap">Provisional</td><td className="text-[15px]">Una categoría destaca, pero con menos de 50 obras o sin un margen claro.</td><td>No</td></tr>
                <tr><td className="font-medium whitespace-nowrap">Multidisciplinar</td><td className="text-[15px]">No predomina ninguna categoría ni ningún área.</td><td>No</td></tr>
                <tr><td className="font-medium whitespace-nowrap">Sin clasificar</td><td className="text-[15px]">Sin datos temáticos.</td><td>No</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            La categoría principal confirmada por un editor tiene prioridad. La confirmación hace constar si la clasificación temática es correcta; nunca traslada una revista a la categoría en la que su cuartil sería mejor.
          </p>
        </section>

        <section aria-labelledby="snapshots">
          <h2 id="snapshots">13. Instantáneas de la clasificación</h2>
          <p>
            El índice de revistas se elabora a partir de Crossref y OpenAlex, fusionados por ISSN, y se actualiza a diario. Las citas se recopilan por ciclos; en cada ciclo se calculan el PCS y el PNCI de todas las revistas indexadas y se publica una edición de la Clasificación por citas con la fecha de su instantánea. Cada posición indica la instantánea y el modelo con que se obtuvo; una edición publicada nunca se vuelve a calcular ni se sustituye. {RANKING_SNAPSHOT ? <>Instantánea vigente: {formatMonth('es', RANKING_SNAPSHOT)} ({RANKING_SNAPSHOT}).</> : <>Aún no se ha publicado la primera edición de PNCI-1.0.</>}
          </p>
        </section>

        <section aria-labelledby="versions">
          <h2 id="versions">14. Control de versiones</h2>
          <div className="ledger-scroll max-w-[560px]">
            <table className="ledger">
              <tbody>
                {[
                  ['Arquitectura de evaluación', EVALUATION_EDITION_VERSION],
                  ['Clasificación por citas', RANKING_VERSION],
                  ['PNCI', PNCI_VERSION],
                  ['POSI Zone', ZONES_EDITION_VERSION],
                  ['AJR', 'AJR-E-1.2, AJR-M-1.2 y cobertura de pruebas EC-1.1 desde la recalificación de octubre de 2026 (calificaciones anteriores: AJR-E-1.1; antes no se publicó ninguna calificación AJR-M), escala de calificación AJR-RATING-1.0'],
                  ['PQF', 'PQF v1.0'],
                  ['PCI, PCS', 'PCI-1.0, PCS-1.0'],
                  ['Correspondencia temática', 'PSC-CROSSWALK-0.3'],
                ].map(([k, v]) => <tr key={k}><td>{k}</td><td className="font-mono text-[14px]">{v}</td></tr>)}
              </tbody>
            </table>
          </div>
          <p>
            Todo cambio en una fórmula o un umbral constituye una versión nueva, que se anuncia en <Link href={L('/announcements/')}>noticias</Link>. Retirados: los cuartiles basados en el PCS (PCS-Q), los cuartiles del ciclo de vida (E-Q, M-Q) y el Citation Q basado en el PCI. Sobre las fuentes y la verificación, consulte <Link href={L('/docs/provenance/')}>procedencia</Link>.
          </p>
        </section>

        <section aria-labelledby="limitations">
          <h2 id="limitations">15. Limitaciones</h2>
          <ul>
            <li>Los indicadores de citas miden el rendimiento en citas, no todas las dimensiones de la calidad académica.</li>
            <li>Las prácticas de citación varían entre campos.</li>
            <li>El PNCI reduce las diferencias entre disciplinas y de cobertura de las bases de datos, pero no puede eliminarlas por completo.</li>
            <li>Las estimaciones de revistas nuevas o pequeñas pueden ser inestables. Por ello, POSI aplica requisitos mínimos de muestra, cobertura y tamaño de la categoría.</li>
            <li>Una clasificación describe una revista en una instantánea. No evalúa artículos ni investigadores concretos; consulte <Link href={L('/responsible-use/')}>uso responsable</Link>.</li>
          </ul>
        </section>
      </div>
    </div>
  )
}
