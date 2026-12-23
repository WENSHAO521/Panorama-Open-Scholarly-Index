// Spanish names of the record states and fields shown on journal records. English comes from lib/records and
// lib/schema; the keys here mirror theirs.
import type { Basis } from '@/lib/schema'
import type { RecordTerms } from './records'

export const RECORDS_ES: RecordTerms = {
  collections: {
    core: {
      label: 'Colección Principal',
      description: 'Certificada. La revista solicitó la certificación y superó la evaluación editorial PQF. Las revistas de la Colección Principal pueden mostrar el distintivo correspondiente de POSI; se clasifican con las mismas reglas de citas que todas las demás.',
    },
    curated: { label: 'Indexada, registro revisado', description: 'Indexada. POSI mantiene un registro revisado con un identificador POSI-J permanente. No está certificada ni pertenece a la Colección Principal.' },
    benchmark: { label: 'Indexada, conjunto Benchmark', description: 'Indexada. Forma parte además del conjunto de referencia Global Benchmark, que POSI utiliza para validar su metodología.' },
    discovered: { label: 'Indexada, registro revisado', description: 'Indexada. POSI mantiene un registro revisado con un identificador POSI-J permanente, elaborado a partir de DOAJ, Crossref y OpenAlex.' },
  },
  verification: {
    VERIFIED: { label: 'Verificado', rule: 'Identificadores persistentes (ISSN, prefijo DOI) comprobados y pruebas de la editorial revisadas conforme al PQF.' },
    PARTIALLY_VERIFIED: { label: 'Verificado parcialmente', rule: 'El ISSN corresponde a un registro de fuente de OpenAlex; POSI no ha revisado las pruebas relativas a la revista.' },
    NEEDS_CHECK: { label: 'Pendiente de comprobar', rule: 'Obtenido de un registro abierto y verosímil, pero sin confirmación independiente. No debe utilizarse para afirmaciones que exijan un alto grado de certeza.' },
    REJECTED: { label: 'Rechazado', rule: 'No pudo confirmarse, o las pruebas contradicen el registro. Se conserva únicamente como constancia de auditoría.' },
  },
  freshness: {
    CURRENT: { label: 'Actual', rule: 'Registro actualizado en los 6 meses anteriores a la fecha de corte de los datos.' },
    AGING: { label: 'Menos reciente', rule: 'Registro actualizado por última vez entre 6 y 12 meses antes de la fecha de corte de los datos.' },
    STALE: { label: 'Desactualizado', rule: 'Registro actualizado por última vez más de 12 meses antes de la fecha de corte de los datos. Requiere actualización.' },
    UNKNOWN: { label: 'Desconocida', rule: 'El registro no contiene una fecha de actualización fiable.' },
  },
  basis: {
    identifier: { label: 'Identificador', description: 'Identificador persistente, comprobado en el registro emisor cuando es posible.' },
    declared: { label: 'Declarado', description: 'Lo que la editorial indica sobre sí misma (sitio web, directrices para autores). No se mide de forma independiente.' },
    registry: { label: 'Registro', description: 'Tomado tal cual de un registro académico abierto (Crossref, OpenAlex, DOAJ, ISSN Portal).' },
    computed: { label: 'Calculado', description: 'Calculado por posi-engine a partir de datos de los registros conforme a una especificación publicada y con versión.' },
    curated: { label: 'Asignado', description: 'Asignado por una regla de colección de POSI (por ejemplo, la admisión o la selección de Benchmark).' },
  } satisfies Record<Basis, unknown>,
  fields: {
    posi_id: 'POSI ID', title: 'Título', alternate_titles: 'También conocida como', issn_online: 'eISSN', issn_print: 'pISSN',
    openalex_source_id: 'Fuente de OpenAlex', publisher: 'Editorial', registration_country: 'País del ISSN',
    country: 'País declarado', language: 'Idioma', frequency: 'Frecuencia', open_access: 'Acceso abierto', license: 'Licencia',
    peer_review_type: 'Revisión por pares', doaj_status: 'Estado en DOAJ', website_url: 'Sitio web', apc: 'Cargo por procesamiento de artículos (APC)', article_count: 'Artículos',
  },
  source: s => s.replace(/\bPublisher\b/g, 'Editorial').replace(/\bJournal website\b/g, 'Sitio web de la revista'),
}

/** What each schema field means (record schema page), by schema key. */
export const FIELD_DESCRIPTION_ES: Record<string, string> = {
  posi_id: 'Identificador permanente de POSI. Nunca se reutiliza ni se reasigna.',
  journal_code: 'Clave apta para URL que se utiliza en las rutas de los registros (/journal/<code>/).',
  title: 'Título de la revista tal como consta en el ISSN Portal.',
  alternate_titles: 'Otros títulos por los que se conoce la revista: títulos anteriores, traducciones, abreviaturas y variantes, como un título de Crossref u OpenAlex que aún no refleja un cambio de nombre. Se pueden buscar, pero nunca son el título mostrado.',
  issn_online: 'ISSN electrónico. Es null cuando no hay ninguno registrado; nunca se supone.',
  issn_print: 'ISSN impreso. Es null cuando no hay ninguno registrado.',
  openalex_source_id: 'Registro de fuente de OpenAlex al que corresponde el ISSN.',
  publisher: 'Nombre de la editorial tal como está registrado.',
  registration_country: 'País de registro del ISSN; no es necesariamente el país en que opera la revista.',
  country: 'País desde el que la editorial declara operar.',
  language: 'Idioma principal de publicación.',
  frequency: 'Frecuencia de publicación declarada. El ritmo observado puede ser distinto.',
  open_access: 'Indica si la revista consta como de acceso abierto completo. Es null cuando no se sabe, por ejemplo, si la revista no figura en DOAJ y ninguna otra fuente la describe.',
  license: 'Licencia predeterminada de los artículos.',
  peer_review_type: 'Modelo de revisión por pares declarado. POSI no observa directamente la revisión.',
  doaj_status: 'listed · application_submitted · not_listed · null (sin comprobar).',
  website_url: 'Página principal de la revista.',
  apc: 'APC que la revista indica en su propio sitio web, con la página en que consta y la fecha en que POSI la comprobó. Un importe de 0 significa que la revista declara no cobrar APC. El campo se omite cuando POSI no encontró ningún APC declarado.',
  article_count: 'Obras publicadas por la revista: el número de obras de OpenAlex, actualizado a diario, o los DOI registrados en Crossref con el ISSN de la revista cuando esta no figura en OpenAlex. El directorio de revistas y la página de la revista muestran la misma cifra.',
  psc_category: 'Categoría de la Clasificación temática de POSI derivada de la distribución de temas de OpenAlex de la revista.',
  psc_confidence: 'high · low. Low significa que no predomina ningún tema, algo habitual en las revistas multidisciplinares.',
  pqf: 'Puntuación de las pruebas para la selección editorial, con seis subfactores. Solo se utiliza como criterio de admisión en la Colección Principal.',
  early_stage_rating: 'Etapa del ciclo de vida y, para las revistas de 12 a 59 meses que pueden calificarse, puntuación y calificación AJR-E. Solo revistas de la Colección Principal. Los campos vacíos nunca se completan con estimaciones.',
  mature_rating: 'Para las revistas de 60 meses o más: estado de la calificación AJR-M, puntuación y calificación cuando procede, versión del modelo y fecha de calificación. Solo revistas de la Colección Principal; se publica a partir de AJR-M-1.2.',
  collection: 'core · curated · benchmark · discovered. Solo core está certificada; curated es un registro revisado de POSI ajeno a la Colección Principal.',
  verification: 'VERIFIED · PARTIALLY_VERIFIED · NEEDS_CHECK · REJECTED.',
  updated_at: 'Última vez que cambió algún campo del registro.',
}

/** Notes on the one-letter keys of the index files, by key. */
export const INDEX_NOTE_ES: Record<string, string> = {
  i: 'matriz, con el ISSN electrónico primero y sin duplicados', co: 'normalizado al nombre en inglés', u: 'solo la fecha',
}
