import { manifestLabel } from '../en/SnapshotPanel'
import type { text as en } from '../en/SnapshotPanel'

// Labels of the manifest's versions and counts; English labels are derived from the key.
const LABEL: Record<string, string> = {
  lifecycle: 'Cycle de vie', psc_crosswalk: 'Table de correspondance PSC', ajr_e: 'AJR-E', ajr_m: 'AJR-M', rank: 'Classement', evidence: 'Preuves',
  pcs: 'PCS', pci: 'PCI', pcs_q: 'PCS-Q', journal: 'Revues', core_collection: 'Collection principale', benchmark_curated: 'Benchmark révisé',
  benchmark_publisher_catalog: 'Catalogue d’éditeurs de Benchmark', pcs_computed: 'PCS calculés', pci_computed: 'PCI calculés',
  early_stage_rated: 'Notées en début de parcours', citation_q_ranked: 'Avec quartile de citations',
}

export const text: typeof en = {
  failed: 'Les informations de l’instantané n’ont pas pu être chargées. Réessayez dans un instant.', loading: 'Chargement du manifeste de l’instantané',
  release: 'Version actuelle', snapshot: 'Instantané actuel',
  official: s => <>Version officielle, publiée sous l’instantané {s}.</>,
  since: r => <>Données mises à jour depuis la version {r} ; cet instantané n’est pas lui-même une version publiée.</>,
  pre: 'Instantané des données antérieur à la publication. Aucune version POSI-R n’a encore été publiée.',
  cutoff: c => <>Date d’arrêt des données : {c}.</>,
  dataVersion: 'Version des données', engineVersion: 'Version du moteur', file: 'Fichier', open: 'Ouvrir',
  label: k => LABEL[k.replace(/_count$/, '').replace(/_version$/, '')] ?? manifestLabel(k),
}
