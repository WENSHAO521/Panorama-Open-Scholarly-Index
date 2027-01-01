import type { text as en } from '../en/IndicatorTable'

export const text: typeof en = {
  title: 'Détail des indicateurs',
  lead: 'Valeurs annuelles publiées selon les méthodes en vigueur. Une valeur qui n’a pas pu être calculée est signalée comme non calculée et ne signifie pas zéro.',
  th: ['Indicateur', 'Valeur', 'Année de la mesure', 'Échantillon', 'Données de citation obtenues', 'Version et date des données'],
  names: { pnci: 'Impact normalisé par domaine, base du classement', pcs: 'Score de citation sur quatre ans, complémentaire', pci: 'Impact des citations, Collection principale uniquement' },
  notComputed: 'Non calculé', notStated: 'Non indiqué',
  published: y => `documents de ${y}`, items: n => `${n} documents`,
  reliability: {
    adequate: 'Échantillon suffisant', limited: 'Échantillon limité', illustrative: 'Indicatif, n < 5', incomplete_coverage: 'Données de citation incomplètes',
  },
  note: '« Données de citation obtenues » désigne la part de ces documents pour lesquels le registre a répondu, et non une part de toutes les citations du monde. Des valeurs dont les dates de données diffèrent ne sont pas directement comparables.',
}
