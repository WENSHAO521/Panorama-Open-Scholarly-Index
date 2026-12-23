import Link from 'next/link'
import { localizedHref } from '@/i18n/alternates'
import { AjrRatingScale } from '@/components/AjrRatingScale'

const L = (p: string) => localizedHref('es', p)

export function AjrCommon() {
  return (
    <>
      <p>
        <strong>Las calificaciones AJR son calificaciones absolutas del ciclo de vida. No son cuartiles de citas y no deben interpretarse como clasificaciones relativas dentro de una materia.</strong>
      </p>
      <h2 id="scope">Qué revistas se califican</h2>
      <p>
        El AJR se publica únicamente para las revistas de la <Link href={L('/core-collection/')}>Colección Principal</Link>. La calificación se basa en pruebas procedentes del propio sitio web de la revista, que POSI recopila y comprueba cada mes para las revistas de la Colección Principal. Las demás revistas, incluidas las que se encuentran mediante la búsqueda de revistas y el directorio, no muestran ningún dato AJR: ni puntuación, ni calificación, ni etapa del ciclo de vida. Su rendimiento en citas se muestra mediante el PNCI, el PCS y la Clasificación por citas.
      </p>
      <h2 id="evidence">De dónde proceden las pruebas</h2>
      <p>
        La gobernanza editorial, la integridad de la investigación y la transparencia se califican a partir de pruebas publicadas, en este orden:
      </p>
      <ul>
        <li><strong>El propio sitio web de la revista</strong>: sus páginas de políticas, recopiladas en cada ejecución mensual.</li>
        <li><strong>Políticas de toda la editorial</strong>: cuando una editorial declara que una política (ética de la publicación, correcciones, autoría, conflictos de intereses, uso de IA, datos, control de similitud, ética de la investigación, reclamaciones, derechos de autor, propiedad, publicidad) se aplica a todas sus revistas y POSI ha verificado esa página, la revista la hereda. Los elementos específicos de cada revista, como el comité editorial, el proceso de revisión por pares, el modelo de acceso y las tarifas, nunca se heredan.</li>
        <li><strong>Los registros de la propia revista en Crossref</strong>: entre sus artículos más recientes publicados en los últimos tres años (hasta 100 y al menos 20), cuando al menos la mitad incluye una licencia para el artículo publicado, ello constituye prueba de sus condiciones de derechos de autor y licencia; cuando al menos la mitad incluye una política de actualización de Crossmark, esta se considera su política de correcciones y retractaciones. Las declaraciones de artículos concretos (fechas de revisión, conflictos de intereses, disponibilidad de datos) no se consideran política de la revista.</li>
      </ul>
      <p>
        Una fuente posterior solo completa lo que una anterior no pudo resolver; nunca prevalece sobre lo que muestra el sitio web de la revista. Las pruebas a las que no se puede acceder no se computan en contra de la revista. Esta es la regla de cobertura de pruebas EC-1.1, utilizada por AJR-E-1.2 y AJR-M-1.2 desde la recalificación de octubre de 2026 (7 de octubre).
      </p>
      <h2 id="scale">Escala de calificación</h2>
      <p>Todas las calificaciones AJR se obtienen de la puntuación AJR mediante una única tabla:</p>
      <AjrRatingScale locale="es" />
      <p>
        Ejemplo: AJR-E 85.72 / 100 corresponde a la calificación A; AJR-M 82.64 / 100, a la calificación A−. La calificación no es un cuartil ni es relativa a otras revistas de la misma materia. Los cuartiles E-Q y M-Q publicados anteriormente se han retirado y no se convierten en calificaciones.
      </p>
      <h2 id="lifecycle">Ciclo de vida</h2>
      <ul>
        <li><strong>Observación</strong>: de 0 a 11 meses desde la primera publicación. Sin puntuación.</li>
        <li><strong>AJR-E</strong>, calificación de revistas en etapa inicial: de 12 a 59 meses.</li>
        <li><strong>AJR-M</strong>, calificación de revistas consolidadas: 60 meses o más.</li>
      </ul>
      <p>
        La etapa del ciclo de vida de una revista no determina su Clasificación por citas, que se calcula a partir del PNCI dentro de su categoría PSC (<Link href={L('/methodology/#ranking')}>metodología</Link>).
      </p>
      <h2 id="updates">Actualizaciones</h2>
      <p>
        Las revistas de la Colección Principal se recalifican cada mes, el día 7. En cada ejecución se recopilan de nuevo las pruebas del sitio web de la revista, de sus registros en Crossref y de OpenAlex, y se calcula la etapa del ciclo de vida a partir de la fecha de calificación, de modo que una revista pasa de Observación a AJR-E a los 12 meses y a AJR-M a los 60 meses sin esperar a una revisión. Las pruebas a las que no se pudo acceder en una ejecución no se computan en contra de la revista: se conservan las anteriores. Cada calificación indica su fecha y la versión del modelo.
      </p>
    </>
  )
}
