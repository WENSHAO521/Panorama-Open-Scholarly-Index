import type { text as en } from '../en/BatchConverter'

export const text: typeof en = {
  sourceNote: {
    doi: '', none: '',
    search: 'Trouvée par recherche de titre : vérifiez qu’il s’agit du bon travail',
    input: 'Établie à partir du texte saisi, sans vérification auprès de Crossref',
  },
  failed: 'La conversion a échoué. Vérifiez la connexion et réessayez.',
  converting: 'Conversion {done} / {total}…', converted: '{n} converties', notFound: ' · {n} introuvables',
  outputFormat: 'Format de sortie', sort: 'Trier de A à Z', copyAll: 'Tout copier', copied: 'Copié', download: 'Télécharger',
  shortNote: 'Note abrégée', inText: 'Dans le texte', byHand: 'Introuvables : à convertir manuellement',
}
