import { FIELD_FR, OA_STATUS_FR, PUBLICATION_TYPE_FR } from '@/i18n/openalex-fr'
import type { text as en } from '../en/WorkViewer'

export const text: typeof en = {
  loading: 'Chargement de la publication', notFoundTitle: 'Publication introuvable', errorTitle: 'Cette publication n’a pas pu être chargée',
  noId: 'L’adresse n’indique aucune publication.',
  notFoundBody: 'Aucun travail correspondant à « {id} » n’a été trouvé dans OpenAlex, Crossref, DataCite ou Zenodo.',
  errorBody: 'Aucun des registres OpenAlex, Crossref, DataCite et Zenodo n’a répondu. La situation se rétablit généralement en moins d’une minute ; rechargez la page pour réessayer.',
  search: 'Rechercher des publications', breadcrumb: 'Fil d’Ariane', publications: 'Publications',
  openAccess: 'Libre accès ({status})', retracted: 'Rétractée', untitled: 'Sans titre',
  publisherPage: 'Page de l’éditeur', scholar: 'Rechercher dans Google Scholar', fullText: 'Texte intégral', abstract: 'Résumé', noAbstract: 'Aucun résumé n’est disponible pour cette publication.',
  keywords: 'Mots-clés', cite: 'Citer', citeFormat: 'Format de citation', footnote: 'Note de bas de page', inText: 'Dans le texte', shortNote: 'Note abrégée',
  copy: 'Copier', download: 'Télécharger', moreStyles: 'MLA, Chicago et GB/T',
  publishedIn: 'Publiée dans', noSource: 'Source non renseignée', volume: 'Volume', issue: 'Numéro', pages: 'Pages', license: 'Licence',
  moreFromSource: 'Autres publications de cette source', inPosi: 'Dans POSI', indexed: 'Indexée',
  inCore: 'Publiée dans une revue de la Collection principale.', inIndexed: 'Publiée dans une revue indexée.', eligible: ' Peut faire l’objet d’un certificat d’indexation.',
  issueCertificate: 'Délivrer un certificat', notJournal: 'N’est pas une publication de revue et n’est donc pas certifiée.',
  citations: 'Citations', references: 'Références', topic: 'Thème : {topic}{field}. Données : OpenAlex, CC0.',
  types: PUBLICATION_TYPE_FR,
  oaStatus: OA_STATUS_FR, fields: FIELD_FR,
}
