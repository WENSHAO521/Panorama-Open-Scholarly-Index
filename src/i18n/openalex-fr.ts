// French names of the fixed vocabularies in publication records, as openalex-zh-Hans.ts and publication-types.ts. A
// value without a name here is shown as the registry gives it.

/** Open access routes (OpenAlex and Unpaywall oa_status). */
export const OA_STATUS_FR: Record<string, string> = {
  gold: 'voie dorée', hybrid: 'hybride', green: 'voie verte', bronze: 'bronze', diamond: 'diamant', unknown: 'type inconnu',
}

/** The 26 OpenAlex fields, by their English name. */
export const FIELD_FR: Record<string, string> = {
  'Agricultural and Biological Sciences': 'Agronomie et sciences biologiques',
  'Arts and Humanities': 'Arts et sciences humaines',
  'Biochemistry, Genetics and Molecular Biology': 'Biochimie, génétique et biologie moléculaire',
  'Business, Management and Accounting': 'Commerce, gestion et comptabilité',
  'Chemical Engineering': 'Génie chimique',
  Chemistry: 'Chimie',
  'Computer Science': 'Informatique',
  'Decision Sciences': 'Sciences de la décision',
  Dentistry: 'Médecine dentaire',
  'Earth and Planetary Sciences': 'Sciences de la Terre et des planètes',
  'Economics, Econometrics and Finance': 'Économie, économétrie et finance',
  Energy: 'Énergie',
  Engineering: 'Ingénierie',
  'Environmental Science': 'Sciences de l’environnement',
  'Health Professions': 'Professions de santé',
  'Immunology and Microbiology': 'Immunologie et microbiologie',
  'Materials Science': 'Science des matériaux',
  Mathematics: 'Mathématiques',
  Medicine: 'Médecine',
  Neuroscience: 'Neurosciences',
  Nursing: 'Soins infirmiers',
  'Pharmacology, Toxicology and Pharmaceutics': 'Pharmacologie, toxicologie et pharmacie',
  'Physics and Astronomy': 'Physique et astronomie',
  Psychology: 'Psychologie',
  'Social Sciences': 'Sciences sociales',
  Veterinary: 'Médecine vétérinaire',
}

/** Publication types (lib/openalex TYPE_LABEL keys). */
export const PUBLICATION_TYPE_FR: Record<string, string> = {
  article: 'Article de revue',
  review: 'Article de synthèse',
  preprint: 'Prépublication',
  'book-chapter': 'Chapitre de livre',
  book: 'Livre',
  dataset: 'Jeu de données',
  dissertation: 'Thèse ou mémoire',
  editorial: 'Éditorial',
  letter: 'Lettre',
  erratum: 'Erratum',
  'conference-paper': 'Communication de conférence',
  paratext: 'Paratexte',
  report: 'Rapport',
  other: 'Autre',
  'peer-review': 'Rapport d’évaluation par les pairs',
  libguides: 'Guide de bibliothèque',
  standard: 'Norme',
  retraction: 'Avis de rétractation',
  'supplementary-materials': 'Documents complémentaires',
  grant: 'Subvention',
  software: 'Logiciel',
}
