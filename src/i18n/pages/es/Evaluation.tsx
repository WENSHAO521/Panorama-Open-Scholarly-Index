import { formatDate, formatMonth, subjectName } from '@/i18n/format'
import type * as en from '../en/Evaluation'
import { PQF_STATUS, QUARTILE_TITLE, ZONE_SHARE } from './terms'

export const badge: typeof en.badge = {
  notYetRanked: 'Aún sin clasificar', provisional: 'Provisional ', provisionalTip: 'Provisional. ', quartileTitle: QUARTILE_TITLE,
  noZone: 'Sin Zone', zoneTitle: (z, share) => `POSI Zone ${z}: ${share} de la categoría PSC de la revista por percentil de PNCI`,
  zoneProvisional: ' (provisional: categoría de 30–49 revistas)',
  share: ZONE_SHARE,
  status: {
    official: 'Oficial', provisional: 'Provisional', insufficient_items: 'Datos insuficientes', insufficient_category: 'Categoría demasiado pequeña',
    incomplete_coverage: 'Cobertura de citas incompleta', observation: 'Periodo de observación', not_available: 'Aún sin clasificar',
  },
}

const REASON: Record<string, string> = {
  no_eligible_items: 'sin documentos citables admisibles en el periodo de citas',
  citation_coverage_below_90: 'datos de citas obtenidos para menos del 90 % de los documentos admisibles',
  fewer_than_10_items: 'menos de 10 documentos citables admisibles',
  no_pnci: 'PNCI aún no calculado',
  no_rankable_category: 'sin categoría PSC de confianza alta (multidisciplinar o provisional)',
  fewer_than_20_items: 'menos de 20 documentos citables admisibles',
  fewer_than_2_publication_years: 'documentos admisibles de un solo año de publicación',
  category_below_20: 'menos de 20 revistas clasificables en la categoría PSC',
}

export const panel: typeof en.panel = {
  notAvailable: 'No disponible',
  ajrTitle: 'Calificación AJR: calificación absoluta del ciclo de vida, no un cuartil', rating: r => `Calificación ${r}`,
  coreCollection: 'Colección Principal', status: 'Estado', certified: 'Admisible, certificada', notCertified: 'Indexada, no certificada',
  pqfScore: 'Puntuación PQF', notAssessed: 'Sin evaluar', eligibility: 'Admisibilidad', pqfStatus: s => (s ? PQF_STATUS[s] : 'Sin evaluar'),
  pqfDisclaimer: 'El PQF es una evaluación de admisibilidad y calidad. No es un indicador de clasificación por citas y no determina el cuartil de citas ni la POSI Zone.',
  pcsDisclaimer: 'El PCS es un indicador de citas complementario y no determina la posición por citas, el percentil de citas, el cuartil de citas ni la POSI Zone oficiales de POSI.',
  quartileTooltip: QUARTILE_TITLE,
  devRating: 'Calificación del desarrollo de la revista', lifecycle: 'Ciclo de vida', model: { Observation: 'Observación', 'AJR-E': 'Calificación de revistas en etapa inicial', 'AJR-M': 'Calificación de revistas consolidadas' },
  months: n => `${n} meses desde la primera publicación`,
  provisionalScore: 'Puntuación provisional: cobertura de pruebas inferior al umbral oficial',
  observationModel: 'Observación', observation: 'Periodo de observación', ajrmNotYet: 'AJR-M: aún sin calificar', ajrmNot: 'AJR-M: sin calificar', notRated: 'Sin calificar', notYetRated: 'Aún sin calificar',
  rated: 'Calificada', reRated: 'Las revistas de la Colección Principal se recalifican cada mes',
  citationPerformance: 'Rendimiento en citas', method: 'Método', notComputed: 'No calculado',
  pcsNote: 'Complementario; no determina la posición, el cuartil ni la Zone', eligibleItems: 'Documentos admisibles',
  coverage: c => `Cobertura de citas ${c}`, pscRank: 'Posición por citas en PSC', percentile: 'Percentil', citationQuartile: 'Cuartil de citas',
  noZoneProvisional: 'Sin Zone en una clasificación provisional', noZoneSmall: 'Sin Zone: la categoría tiene menos de 30 revistas clasificadas',
  rankingStatus: 'Estado de clasificación', snapshot: 'Instantánea', notYetGenerated: 'Aún sin generar', statusLabel: badge.status,
  reason: (r, items) => {
    if (!r) return null
    if ((r === 'fewer_than_20_items' || r === 'fewer_than_10_items') && typeof items === 'number' && Number.isFinite(items)) return `${Math.round(items)} documentos admisibles`
    return REASON[r] ?? r.replace(/_/g, ' ')
  },
  day: d => (d && /^\d{4}-\d{2}-\d{2}$/.test(d) ? formatDate('es', d) : null),
  month: d => (d && /^\d{4}-\d{2}-\d{2}$/.test(d) ? formatMonth('es', d) : 'Aún sin generar'),
  rankIn: (rank, cat) => <>{rank} en {cat}</>,
  passed: 'Ha superado la evaluación editorial conforme al POSI Quality Framework.', listed: 'Figura en el directorio de revistas. La certificación se obtiene mediante solicitud.',
  apply: 'Solicitar la certificación', whatPqf: 'Qué mide el PQF',
  autoPqf: (score, version) => <>Preevaluación automática: {score} ({version}); no es una decisión de admisión.</>,
  pqfFramework: 'Marco de admisibilidad; no es un indicador de citas.', ajrLifecycle: 'Ciclo de vida AJR', aboutAjr: 'Acerca del AJR', ratedOn: d => ` · calificada el ${d}`,
  provisionalScoreEnd: '.', citationRanking: 'Clasificación por citas', rankingMethod: 'Método de clasificación',
  inCategory: (cat, p) => <>En {cat} · percentil {p}</>,
  pnci: v => <>PNCI {v}</>, notAvailableLower: 'no disponible',
  itemsCount: n => `${n} documentos admisibles`, itemsNA: 'documentos admisibles no disponibles', coverageShort: c => ` · cobertura ${c}`,
  snapshotLine: s => `Instantánea: ${s}`, notYetGeneratedLower: 'aún sin generar', stop: '.',
  categoryName: (id, name) => subjectName('es', id, name),
}

export const pending: typeof en.pending = {
  title: 'La primera edición de la clasificación está en preparación',
  body: 'La primera edición de la Clasificación por citas conforme a POSI-EVAL-1.0 (PNCI-1.0) se calculará a partir de datos de citas por documento en el próximo ciclo de datos. Hasta entonces, ninguna revista tiene posición, cuartil ni Zone.',
  note: 'Los anteriores cuartiles basados en el PCS (PCS-Q) se retiraron el 28 de septiembre de 2026: el PCS es un indicador complementario y ya no determina ninguna posición, cuartil ni Zone.',
}
