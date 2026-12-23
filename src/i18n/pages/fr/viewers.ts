import type { ViewerMeta } from '@/i18n/viewer-meta'

export const viewers: ViewerMeta = {
  compare: { title: 'Comparer des revues', description: 'Jusqu’à quatre revues côte à côte : données, indicateurs et classement par citations tels que POSI les enregistre.' },
  institutions: { title: 'Institutions', description: 'Recherche d’organismes de recherche dotés d’un ROR ID permanent dans le Research Organization Registry (ROR).' },
  publisher: { title: 'Éditeur', description: 'Éditeur dont des revues sont indexées dans POSI, affiché dans le navigateur à partir des fichiers de données ouvertes.' },
  status: { title: 'État du service', description: 'Vérification en temps réel de la couche de données de POSI et des services scientifiques interrogés par le navigateur, avec l’instantané des données et la version d’évaluation de la compilation actuelle.' },
  work: { title: 'Publication', description: 'Détails de la publication : auteurs, résumé, revue, nombre de citations et formats de citation prêts à l’emploi.' },
  workspace: { title: 'Espace de recherche', description: 'Publications enregistrées, étiquettes, notes, recherches enregistrées et historique, conservés uniquement dans le navigateur (IndexedDB), avec import et export BibTeX, RIS et CSL-JSON.' },
}
