import type { text as en } from '../en/PublisherViewer'

export const text: typeof en = {
  loading: 'Chargement de l’éditeur', errorTitle: 'Cet éditeur n’a pas pu être chargé', missingTitle: 'Éditeur introuvable',
  errorBody: 'Le fichier de l’éditeur n’a pas pu être chargé. Vérifiez la connexion, puis rechargez la page.',
  missingBody: id => `Aucun éditeur ne porte la clé « ${id} ».`, noKey: 'Aucune clé d’éditeur n’a été indiquée.', browse: 'Parcourir les éditeurs',
}
