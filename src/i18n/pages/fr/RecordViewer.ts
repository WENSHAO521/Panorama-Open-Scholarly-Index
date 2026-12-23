import type { text as en } from '../en/RecordViewer'

export const text: typeof en = {
  loading: 'Chargement de la notice', errorTitle: 'Cette notice n’a pas pu être chargée', missingTitle: 'Notice introuvable',
  errorBody: 'Le fichier de la notice n’a pas pu être chargé. Vérifiez la connexion, puis rechargez la page.',
  missingBody: code => `Aucune notice ne porte la clé « ${code} ».`, noKey: 'Aucune clé de notice n’a été indiquée.', browse: 'Parcourir les notices',
}
