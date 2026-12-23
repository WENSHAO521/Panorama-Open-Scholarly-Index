import { manifestLabel } from '../en/SnapshotPanel'
import type { text as en } from '../en/SnapshotPanel'

// Labels of the manifest's versions and counts; English labels are derived from the key.
const LABEL: Record<string, string> = {
  lifecycle: 'Ciclo de vida', psc_crosswalk: 'Correspondencia PSC', ajr_e: 'AJR-E', ajr_m: 'AJR-M', rank: 'Clasificación', evidence: 'Pruebas',
  pcs: 'PCS', pci: 'PCI', pcs_q: 'PCS-Q', journal: 'Revistas', core_collection: 'Colección Principal', benchmark_curated: 'Benchmark revisado',
  benchmark_publisher_catalog: 'Catálogo de editoriales de Benchmark', pcs_computed: 'PCS calculados', pci_computed: 'PCI calculados',
  early_stage_rated: 'Calificadas en etapa inicial', citation_q_ranked: 'Con cuartil de citas',
}

export const text: typeof en = {
  failed: 'No se pudo cargar la información de la instantánea. Inténtelo de nuevo en unos momentos.', loading: 'Cargando el manifiesto de la instantánea',
  release: 'Versión actual', snapshot: 'Instantánea actual',
  official: s => <>Versión oficial, publicada como instantánea {s}.</>,
  since: r => <>Datos actualizados desde la versión {r}; esta instantánea no es en sí misma una versión publicada.</>,
  pre: 'Instantánea de datos previa a la publicación. Aún no se ha publicado ninguna versión POSI-R.',
  cutoff: c => <>Fecha de corte de los datos: {c}.</>,
  dataVersion: 'Versión de los datos', engineVersion: 'Versión del motor', file: 'Archivo', open: 'Abrir',
  label: k => LABEL[k.replace(/_count$/, '').replace(/_version$/, '')] ?? manifestLabel(k),
}
