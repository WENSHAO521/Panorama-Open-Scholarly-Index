// Spanish names of the fixed vocabularies in publication records, as openalex-zh-Hans.ts and publication-types.ts. A
// value without a name here is shown as the registry gives it.

/** Open access routes (OpenAlex and Unpaywall oa_status). */
export const OA_STATUS_ES: Record<string, string> = {
  gold: 'dorado', hybrid: 'híbrido', green: 'verde', bronze: 'bronce', diamond: 'diamante', unknown: 'vía no especificada',
}

/** The 26 OpenAlex fields, by their English name. */
export const FIELD_ES: Record<string, string> = {
  'Agricultural and Biological Sciences': 'Ciencias agrícolas y biológicas',
  'Arts and Humanities': 'Artes y humanidades',
  'Biochemistry, Genetics and Molecular Biology': 'Bioquímica, genética y biología molecular',
  'Business, Management and Accounting': 'Empresa, gestión y contabilidad',
  'Chemical Engineering': 'Ingeniería química',
  Chemistry: 'Química',
  'Computer Science': 'Ciencias de la computación',
  'Decision Sciences': 'Ciencias de la decisión',
  Dentistry: 'Odontología',
  'Earth and Planetary Sciences': 'Ciencias de la Tierra y planetarias',
  'Economics, Econometrics and Finance': 'Economía, econometría y finanzas',
  Energy: 'Energía',
  Engineering: 'Ingeniería',
  'Environmental Science': 'Ciencias ambientales',
  'Health Professions': 'Profesiones sanitarias',
  'Immunology and Microbiology': 'Inmunología y microbiología',
  'Materials Science': 'Ciencia de los materiales',
  Mathematics: 'Matemáticas',
  Medicine: 'Medicina',
  Neuroscience: 'Neurociencia',
  Nursing: 'Enfermería',
  'Pharmacology, Toxicology and Pharmaceutics': 'Farmacología, toxicología y farmacia',
  'Physics and Astronomy': 'Física y astronomía',
  Psychology: 'Psicología',
  'Social Sciences': 'Ciencias sociales',
  Veterinary: 'Veterinaria',
}

/** Publication types (lib/openalex TYPE_LABEL keys). */
export const PUBLICATION_TYPE_ES: Record<string, string> = {
  article: 'Artículo de revista',
  review: 'Revisión',
  preprint: 'Preprint',
  'book-chapter': 'Capítulo de libro',
  book: 'Libro',
  dataset: 'Conjunto de datos',
  dissertation: 'Tesis',
  editorial: 'Editorial',
  letter: 'Carta',
  erratum: 'Fe de erratas',
  'conference-paper': 'Artículo de congreso',
  paratext: 'Paratexto',
  report: 'Informe',
  other: 'Otro',
  'peer-review': 'Informe de revisión por pares',
  libguides: 'Guía de biblioteca',
  standard: 'Norma',
  retraction: 'Aviso de retractación',
  'supplementary-materials': 'Material complementario',
  grant: 'Ayuda a la investigación',
  software: 'Software',
}
