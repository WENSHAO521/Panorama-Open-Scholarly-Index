// Spanish words that several page files share: evaluation states and factors, and what a DOI check found.
import type { ItemStatus } from '@/lib/certificate'
import type { PosiZone, PqfStatus } from '@/lib/evaluation/rules'

export const PQF_STATUS: Record<PqfStatus, string> = { eligible: 'Admisible', review_required: 'Requiere revisión', insufficient_evidence: 'Pruebas insuficientes', not_eligible: 'No admisible' }

/** The six PQF factors, in the order of the framework. */
export const PQF_FACTORS = ['Transparencia de la revista', 'Calidad de los metadatos', 'Gobernanza editorial', 'Visibilidad técnica', 'Visibilidad de las citas', 'Integridad de la investigación']

export const ZONE_SHARE: Record<PosiZone, string> = { 1: '5 % superior', 2: '5–20 % superior', 3: '20–50 % superior', 4: '50 % inferior' }

export const QUARTILE_TITLE = 'Cuartil de citas de POSI, basado en el percentil del PNCI dentro de la categoría PSC de la revista.'

export const STATUS: Record<ItemStatus, string> = {
  indexed: 'Indexada en POSI',
  not_journal: 'No es una publicación de revista (libro, conjunto de datos, preprint, etc.)',
  no_issn: 'Artículo de revista cuyo registro no indica el ISSN de la revista',
  not_found: 'DOI no encontrado en Crossref, DataCite, Zenodo ni OpenAlex',
  invalid: 'No es un DOI válido',
  error: 'Los registros no respondieron. Inténtelo de nuevo.',
}
