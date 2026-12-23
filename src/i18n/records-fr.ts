// French names of the record states and fields shown on journal records. English comes from lib/records and
// lib/schema; the keys here mirror theirs.
import type { Basis } from '@/lib/schema'
import type { RecordTerms } from './records'

export const RECORDS_FR: RecordTerms = {
  collections: {
    core: {
      label: 'Collection principale',
      description: 'Certifiée. La revue a demandé la certification et satisfait à l’évaluation éditoriale PQF. Les revues de la Collection principale peuvent afficher le label correspondant de POSI ; elles sont classées selon les mêmes règles de citation que toutes les autres.',
    },
    curated: { label: 'Indexée, notice révisée', description: 'Indexée. POSI tient une notice révisée dotée d’un identifiant POSI-J pérenne. La revue n’est pas certifiée et n’appartient pas à la Collection principale.' },
    benchmark: { label: 'Indexée, ensemble Benchmark', description: 'Indexée. Elle fait en outre partie de l’ensemble de référence Global Benchmark, que POSI utilise pour valider sa méthodologie.' },
    discovered: { label: 'Indexée, notice révisée', description: 'Indexée. POSI tient une notice révisée dotée d’un identifiant POSI-J pérenne, établie à partir du DOAJ, de Crossref et d’OpenAlex.' },
  },
  verification: {
    VERIFIED: { label: 'Vérifiée', rule: 'Identifiants pérennes (ISSN, préfixe DOI) contrôlés et preuves de l’éditeur examinées selon le PQF.' },
    PARTIALLY_VERIFIED: { label: 'Partiellement vérifiée', rule: 'L’ISSN correspond à une source OpenAlex ; POSI n’a pas examiné les preuves relatives à la revue.' },
    NEEDS_CHECK: { label: 'À vérifier', rule: 'Issue d’un registre ouvert et plausible, mais sans confirmation indépendante. À ne pas utiliser pour des affirmations exigeant un haut degré de certitude.' },
    REJECTED: { label: 'Rejetée', rule: 'N’a pas pu être confirmée, ou les preuves contredisent la notice. Conservée uniquement comme trace d’audit.' },
  },
  freshness: {
    CURRENT: { label: 'À jour', rule: 'Notice mise à jour dans les 6 mois précédant la date d’arrêt des données.' },
    AGING: { label: 'Moins récente', rule: 'Notice mise à jour pour la dernière fois entre 6 et 12 mois avant la date d’arrêt des données.' },
    STALE: { label: 'Obsolète', rule: 'Notice mise à jour pour la dernière fois plus de 12 mois avant la date d’arrêt des données. Une mise à jour est nécessaire.' },
    UNKNOWN: { label: 'Inconnue', rule: 'La notice ne contient pas de date de mise à jour fiable.' },
  },
  basis: {
    identifier: { label: 'Identifiant', description: 'Identifiant pérenne, contrôlé auprès du registre émetteur lorsque c’est possible.' },
    declared: { label: 'Déclaré', description: 'Ce que l’éditeur indique sur lui-même (site web, instructions aux auteurs). Non mesuré de manière indépendante.' },
    registry: { label: 'Registre', description: 'Repris tel quel d’un registre scientifique ouvert (Crossref, OpenAlex, DOAJ, ISSN Portal).' },
    computed: { label: 'Calculé', description: 'Calculé par posi-engine à partir des données des registres selon une spécification publiée et versionnée.' },
    curated: { label: 'Attribué', description: 'Attribué par une règle de collection de POSI (par exemple l’admission ou la sélection Benchmark).' },
  } satisfies Record<Basis, unknown>,
  fields: {
    posi_id: 'POSI ID', title: 'Titre', alternate_titles: 'Autres titres', issn_online: 'eISSN', issn_print: 'pISSN',
    openalex_source_id: 'Source OpenAlex', publisher: 'Éditeur', registration_country: 'Pays de l’ISSN',
    country: 'Pays déclaré', language: 'Langue', frequency: 'Périodicité', open_access: 'Libre accès', license: 'Licence',
    peer_review_type: 'Évaluation par les pairs', doaj_status: 'Statut dans le DOAJ', website_url: 'Site web', apc: 'Frais de publication (APC)', article_count: 'Articles',
  },
  source: s => s.replace(/\bPublisher\b/g, 'Éditeur').replace(/\bJournal website\b/g, 'Site web de la revue'),
}

/** What each schema field means (record schema page), by schema key. */
export const FIELD_DESCRIPTION_FR: Record<string, string> = {
  posi_id: 'Identifiant pérenne de POSI. Jamais réutilisé ni réattribué.',
  journal_code: 'Clé adaptée aux URL, utilisée dans les chemins des notices (/journal/<code>/).',
  title: 'Titre de la revue tel qu’il figure dans l’ISSN Portal.',
  alternate_titles: 'Autres titres sous lesquels la revue est connue : anciens titres, traductions, abréviations et variantes, comme un titre de Crossref ou d’OpenAlex qui ne tient pas encore compte d’un changement de nom. Ils sont interrogeables, mais ne sont jamais le titre affiché.',
  issn_online: 'ISSN électronique. Null lorsqu’aucun n’est enregistré ; il n’est jamais supposé.',
  issn_print: 'ISSN imprimé. Null lorsqu’aucun n’est enregistré.',
  openalex_source_id: 'Source OpenAlex à laquelle correspond l’ISSN.',
  publisher: 'Nom de l’éditeur tel qu’il est enregistré.',
  registration_country: 'Pays d’enregistrement de l’ISSN ; ce n’est pas nécessairement celui où la revue exerce son activité.',
  country: 'Pays depuis lequel l’éditeur déclare exercer son activité.',
  language: 'Langue principale de publication.',
  frequency: 'Périodicité déclarée. Le rythme observé peut être différent.',
  open_access: 'Indique si la revue est enregistrée comme étant entièrement en libre accès. Null lorsque l’information est inconnue, par exemple si la revue ne figure pas dans le DOAJ et qu’aucune autre source ne la décrit.',
  license: 'Licence par défaut des articles.',
  peer_review_type: 'Modèle d’évaluation par les pairs déclaré. POSI n’observe pas directement l’évaluation.',
  doaj_status: 'listed · application_submitted · not_listed · null (non contrôlé).',
  website_url: 'Page d’accueil de la revue.',
  apc: 'APC indiqués par la revue sur son propre site web, avec la page où ils figurent et la date à laquelle POSI l’a contrôlée. Un montant de 0 signifie que la revue déclare ne pas facturer d’APC. Le champ est omis lorsque POSI n’a trouvé aucun APC déclaré.',
  article_count: 'Publications parues dans la revue : le nombre de publications d’OpenAlex, mis à jour chaque jour, ou les DOI enregistrés dans Crossref avec l’ISSN de la revue lorsque celle-ci ne figure pas dans OpenAlex. Le répertoire des revues et la page de la revue affichent le même chiffre.',
  psc_category: 'Catégorie de la Classification thématique de POSI, déduite de la répartition des thèmes OpenAlex de la revue.',
  psc_confidence: 'high · low. Low signifie qu’aucun thème ne prédomine, ce qui est fréquent pour les revues multidisciplinaires.',
  pqf: 'Score des preuves pour la sélection éditoriale, avec six sous-facteurs. Utilisé uniquement comme critère d’admission à la Collection principale.',
  early_stage_rating: 'Étape du cycle de vie et, pour les revues de 12 à 59 mois pouvant être notées, score et note AJR-E. Revues de la Collection principale uniquement. Les champs vides ne sont jamais complétés par des estimations.',
  mature_rating: 'Pour les revues de 60 mois ou plus : statut de la notation AJR-M, score et note le cas échéant, version du modèle et date de notation. Revues de la Collection principale uniquement ; publié à partir d’AJR-M-1.2.',
  collection: 'core · curated · benchmark · discovered. Seule core est certifiée ; curated désigne une notice révisée de POSI hors de la Collection principale.',
  verification: 'VERIFIED · PARTIALLY_VERIFIED · NEEDS_CHECK · REJECTED.',
  updated_at: 'Dernière modification d’un champ de la notice.',
}

/** Notes on the one-letter keys of the index files, by key. */
export const INDEX_NOTE_FR: Record<string, string> = {
  i: 'tableau, ISSN électronique en premier, sans doublon', co: 'normalisé selon le nom anglais', u: 'date uniquement',
}
