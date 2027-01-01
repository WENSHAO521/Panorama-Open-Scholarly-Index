// French interface text, typed against en.ts. Where it differs from the English page, the English page prevails.
import type { Messages } from '../index.ts'

export const fr: Messages = {
  common: { skipToContent: 'Aller au contenu', documentation: 'Documentation' },
  header: {
    assistant: 'Assistant de recherche IA',
    orgName: 'Panorama Scholarly Group Ltd.',
    brand: 'Panorama Open Scholarly Index',
    brandShort: 'POSI',
    homeLabel: 'Accueil POSI',
    searchLabel: 'Rechercher des publications',
    searchPlaceholder: 'Rechercher ou coller un DOI',
    menuOpen: 'Ouvrir le menu',
    menuClose: 'Fermer le menu',
    colourScheme: 'Thème de couleur',
    language: 'Langue',
    theme: { light: 'Clair', dark: 'Sombre' },
    navUtility: 'Outils',
    navPrimary: 'Principal',
    navMobile: 'Mobile',
  },
  footer: {
    blurb: 'Panorama Open Scholarly Index (POSI) est un index de citations, un système de classement des revues et un répertoire de revues en libre accès publié par Panorama Scholarly Group Ltd.',
    copyrightLead: 'Panorama Scholarly Group Ltd. Les données de POSI sont publiées sous licence',
    licenceName: 'CC BY 4.0',
    copyrightTail: '. Les métadonnées de tiers conservent leurs licences d’origine.',
    independence: 'POSI est indépendant de Web of Science, de Scopus et du DOAJ.',
  },
  notFound: {
    title: 'Page introuvable',
    body: 'La page demandée n’existe pas ou a été déplacée. Utilisez la recherche ou consultez la documentation.',
    searchPublications: 'Rechercher des publications',
    browseSources: 'Parcourir les revues',
  },
  // The search box on the home page (client component).
  search: {
    scopeLabel: 'Rechercher dans',
    submit: 'Rechercher',
    submitScope: { sources: 'Rechercher des revues', publications: 'Rechercher des publications', publishers: 'Parcourir les éditeurs' },
    loading: 'Chargement',
    worksFallback: 'Plus de 300 millions',
    scopes: {
      sources: { label: 'Revues', placeholder: 'Titre de la revue ou ISSN', example: '0028-0836' },
      publications: { label: 'Publications', placeholder: 'Titre, auteur, mot-clé ou DOI', example: 'open peer review' },
      publishers: { label: 'Éditeurs', placeholder: 'Nom de l’éditeur', example: 'Elsevier' },
    },
  },
  // The home page. Placeholders in braces are filled in by the page.
  home: {
    metaTitle: 'Panorama Open Scholarly Index (POSI)',
    metaDescription: 'Panorama Open Scholarly Index (POSI), publié par Panorama Scholarly Group Ltd., propose la recherche de publications, des notices de revues, des classements de revues par citations et des certificats d’indexation.',
    title: 'Un index ouvert des revues scientifiques',
    lead: 'POSI indexe {journals} revues, évalue sa Collection principale et interroge simultanément quatre registres ouverts de publications.',
    partners: {
      title: 'Éditeur et partenaires',
      publisher: 'Éditeur de POSI',
      partner: 'Partenaire éditorial',
      note: 'Les revues publiées par Panorama Scholarly Group et ses partenaires éditoriaux sont évaluées selon les mêmes critères publics que toutes les autres revues.',
      coi: 'Déclaration de conflit d’intérêts',
    },
    // The drawn search window in the first screen.
    window: { label: 'Résultats de recherche de revues dans POSI avec scores PQF et notes AJR', query: 'social', results: '{n} revues de la Collection principale' },
    publications: {
      title: 'Un index de publications à partir de quatre registres',
      body: 'Chaque requête est envoyée à OpenAlex, Crossref, DataCite et Zenodo. Les notices en double sont fusionnées, et un DOI ouvre directement la publication correspondante.',
      cta: 'Rechercher des publications',
      count: '{n} publications',
      diagram: 'POSI fusionne les notices d’OpenAlex, de Crossref, de DataCite et de Zenodo en une seule liste de résultats.',
      sources: { openalex: 'Travaux', crossref: 'DOI', datacite: 'Jeux de données', zenodo: 'Dépôts' },
      merge: 'POSI', list: 'Une seule liste', listMeta: 'Sans doublons',
    },
    records: {
      title: 'Une notice évaluée pour chaque revue de la Collection principale',
      body: 'La notice indique le score PQF et ses six facteurs, la note AJR ainsi que les conditions de libre accès et de licence.',
      method: 'Consulter la méthodologie',
      rankingPending: 'La première édition du Classement par citations est en préparation.',
      list: 'Collection principale', all: 'Les {n}', pqf: 'PQF', ajr: 'AJR', of: 'sur 100', open: 'Ouvrir la notice de la revue',
      factors: ['Transparence', 'Qualité des métadonnées', 'Gouvernance éditoriale', 'Visibilité technique', 'Visibilité des citations', 'Intégrité de la recherche'],
      facts: { articles: 'Articles', access: 'Accès', licence: 'Licence', country: 'Pays' }, openAccess: 'Libre accès',
    },
    statement: {
      label: 'Évaluation',
      before: 'Les critères de chaque évaluation de POSI sont publiés intégralement. La notice de la revue indique les preuves sur lesquelles repose chaque évaluation, et les revues de l’éditeur lui-même sont soumises aux ',
      strong: 'mêmes règles', after: '.',
      layers: [
        { name: 'PQF', body: 'Détermine l’admissibilité à la Collection principale. Publié sous la forme d’un score de 0 à 100 et d’un statut.' },
        { name: 'AJR', body: 'Note le cycle de vie et le développement éditorial d’une revue de la Collection principale, de A+ à D.' },
        { name: 'Classement par citations', body: 'Classe les revues au sein d’une catégorie thématique selon le PNCI, un indicateur de citations normalisé par domaine.' },
      ],
    },
    tools: {
      title: 'Services pour les auteurs et les revues',
      cite: { title: 'Générateur de citations', body: 'Un DOI ou un ISBN devient une référence au style PSG, APA, MLA ou Chicago, avec export RIS et BibTeX.', cta: 'Ouvrir le générateur' },
      certificate: { title: 'Certificats d’indexation', body: 'Les auteurs de publications indexées reçoivent un certificat vérifiable grâce à son numéro.', cta: 'Demander un certificat', verify: 'Vérifier un certificat', heading: 'Certificate of Indexing', line: 'Core Collection journal' },
      certification: { title: 'Certification des revues', body: 'Les revues demandent leur admission à la Collection principale et reçoivent les labels POSI pour leur site web.', cta: 'Demander la certification', steps: ['Demande', 'Évaluation', 'Collection principale'] },
    },
    rankings: {
      title: 'Classement des revues par citations {year}',
      allCategories: 'Toutes les catégories',
      intro: 'Revues classées selon le PNCI au sein de leur catégorie thématique PSC.',
      introSnapshot: 'Revues classées selon le PNCI au sein de leur catégorie thématique PSC ; instantané : {date}.',
      pendingTitle: 'La première édition du Classement par citations est en préparation.',
      pendingBody: 'Elle sera calculée à partir de données de citations par document lors du prochain cycle de données. Dans l’intervalle, les notices de revues présentent leurs évaluations, leurs indicateurs et des données de citations complémentaires.',
      howRankingsWork: 'Méthodologie du classement',
      colCategory: 'Catégorie',
      colRanked: 'Classées',
      colHighest: 'PNCI le plus élevé',
      colPnci: 'PNCI',
    },
    services: {
      title: 'Services',
      forAuthors: 'Pour les auteurs',
      forJournals: 'Pour les revues',
      items: {
        certificate: { label: 'Certificat d’indexation', note: 'Délivré aux auteurs de publications indexées' },
        verify: { label: 'Vérifier un certificat', note: 'Vérification par numéro de certificat' },
        psgFormat: { label: 'Format de citation PSG', note: 'La norme de citation auteur-date de PSG' },
        certification: { label: 'Certification des revues', note: 'Demande d’admission à la Collection principale' },
        logos: { label: 'Logos et labels', note: 'Labels officiels de POSI pour les sites web de revues' },
        datasets: { label: 'Téléchargement des données', note: 'Répertoire, classements et notices de revues' },
      },
    },
    news: { title: 'Actualités', all: 'Toutes les actualités' },
    policyNote: 'POSI indexe toutes les revues enregistrées auprès de Crossref ou décrites dans OpenAlex ; l’admission à la Collection principale n’est accordée qu’à l’issue d’une certification. Les classements évaluent des revues et ne constituent pas une évaluation de chercheurs.',
    editorialPolicy: 'Politique éditoriale',
    responsibleUse: 'Usage responsable',
  },
  // "The index at a glance" on the home page.
  glance: {
    title: 'L’index en un coup d’œil',
    allSubjects: 'Toutes les catégories thématiques',
    intro: '{n} revues classées par matière. La surface de chaque bloc correspond au nombre de revues indexées ; sa sélection ouvre la catégorie.',
    domains: 'Grands domaines',
    cellTitle: '{name} ({domain}) : {n} revues',
    cellLabel: '{name} : {n} revues',
    barTitle: '{label} : {n} revues',
    mapTitle: 'Où sont publiées les revues',
    mapLabel: 'Carte du monde des revues indexées par pays',
    mapCoverage: '{n} pays et territoires sur {total}',
    mapLegend: 'Revues par pays',
    mapNone: 'aucune',
    mapSmall: 'petit pays ou territoire',
    mapZoom: 'Zoom de la carte',
    zoomIn: 'Zoom avant',
    zoomOut: 'Zoom arrière',
    zoomReset: 'Réinitialiser le zoom',
    tipJournals: '{n} revues',
    tipNone: 'aucune revue indexée',
    largestPublishers: 'Éditeurs comptant le plus de revues',
    allPublishers: 'Tous les éditeurs',
    openAccess: 'Libre accès',
    browse: 'Parcourir',
    oaShare: 'des revues indexées sont en libre accès ; {doaj} % figurent dans le DOAJ.',
    oaShareOnly: 'des revues indexées sont en libre accès.',
    oaOpen: 'Libre accès',
    oaBarOnly: '{oa} % en libre accès, {closed} % hors libre accès',
    oaBar: '{doaj} % dans le DOAJ, {other} % en libre accès hors DOAJ, {closed} % hors libre accès',
    oaInDoaj: 'Libre accès, dans le DOAJ',
    oaNotDoaj: 'Libre accès, hors DOAJ',
    notOa: 'Hors libre accès',
  },
  nav: {
    primary: {
      journals: {
        label: 'Revues',
        intro: 'Notices de revues, éditeurs et classification thématique.',
        columns: {
          browse: {
            title: 'Parcourir',
            links: {
              browseJournals: { label: 'Parcourir les revues', description: 'Toutes les revues indexées, par catégorie thématique' },
              subjectCategories: { label: 'Catégories thématiques', description: 'La classification thématique PSC' },
              coreCollection: { label: 'Collection principale', description: 'Revues certifiées à l’issue de l’évaluation éditoriale' },
              openAccessDirectory: { label: 'Répertoire du libre accès', description: 'Revues en libre accès par matière' },
            },
          },
          organizations: {
            title: 'Organisations',
            links: {
              publishers: { label: 'Éditeurs', description: 'Les éditeurs et leurs revues' },
              institutions: { label: 'Institutions', description: 'Organismes de recherche dans ROR' },
            },
          },
        },
      },
      publications: {
        label: 'Publications',
        intro: 'Recherche de publications dans quatre registres ouverts et outils de citation.',
        columns: {
          search: {
            title: 'Rechercher',
            links: {
              searchPublications: { label: 'Rechercher des publications', description: 'Par titre, auteur, mot-clé ou DOI' },
              researchWorkspace: { label: 'Espace de recherche', description: 'Publications enregistrées et notes, conservées dans le navigateur' },
            },
          },
          citations: {
            title: 'Citations',
            links: {
              citationGenerator: { label: 'Générateur de citations', description: 'Références PSG, APA, MLA et Chicago' },
              pSGCitationFormat: { label: 'Format de citation PSG', description: 'La norme de citation auteur-date de PSG' },
            },
          },
        },
      },
      rankings: {
        label: 'Classements',
        intro: 'Revues classées au sein de leurs catégories thématiques, et la méthode.',
        columns: {
          results: {
            title: 'Résultats',
            links: {
              citationRankings: { label: 'Classement par citations', description: 'Rangs, quartiles et POSI Zones selon le PNCI' },
              allCategories: { label: 'Toutes les catégories', description: 'Toutes les revues classées, avec leur rang par catégorie' },
            },
          },
          method: {
            title: 'Méthode',
            links: {
              methodology: { label: 'Méthodologie', description: 'PQF, AJR, indicateurs de citations et méthode de classement' },
              grades: { label: 'Évaluations et indicateurs', description: 'L’échelle et la signification de chaque évaluation' },
            },
          },
        },
      },
      certification: {
        label: 'Certification',
        intro: 'Certificats pour les auteurs, évaluation et labels pour les revues.',
        columns: {
          authors: {
            title: 'Pour les auteurs',
            links: {
              certificateOfIndexing: { label: 'Certificat d’indexation', description: 'Pour les auteurs de publications indexées' },
              verifyACertificate: { label: 'Vérifier un certificat', description: 'Contrôler un numéro de certificat' },
            },
          },
          journals: {
            title: 'Pour les revues',
            links: {
              journalCertification: { label: 'Certification des revues', description: 'Demander l’admission à la Collection principale' },
              zoneCertificate: { label: 'Certificat de Zone', description: 'La POSI Zone officielle d’une revue' },
              logosAndJournalMarks: { label: 'Logos et labels', description: 'Labels POSI pour les sites web de revues' },
            },
          },
        },
      },
      about: {
        label: 'À propos',
        intro: 'L’éditeur, la documentation, les données ouvertes et les politiques.',
        columns: {
          posi: {
            title: 'POSI',
            links: {
              aboutPOSI: { label: 'À propos de POSI', description: 'Éditeur, couverture et indépendance' },
              news: { label: 'Actualités', description: 'Mises à jour et évolutions de la couverture' },
              contact: { label: 'Contact', description: 'Corrections, certification et questions sur les données' },
            },
          },
          resources: {
            title: 'Ressources',
            links: {
              documentation: { label: 'Documentation', description: 'Sources de données, schéma et provenance' },
              dataDownloads: { label: 'Téléchargement des données', description: 'Fichiers ouverts sous CC BY 4.0' },
              dataTransparency: { label: 'Transparence des données', description: 'Sources, couverture, versions et limites connues' },
              editorialPolicy: { label: 'Politique éditoriale', description: 'Indexation, certification et évolutions de la couverture' },
              status: { label: 'État du service', description: 'Disponibilité du site et de ses sources' },
            },
          },
        },
      },
    },
    utility: {
      editorialPolicy: 'Politique éditoriale',
      methodology: 'Méthodologie',
      documentation: 'Documentation',
      contact: 'Contact',
    },
    footer: {
      search: {
        title: 'Rechercher',
        links: {
          publications: 'Publications',
          journals: 'Revues',
          publishers: 'Éditeurs',
          subjectCategories: 'Catégories thématiques',
          citationRankings: 'Classement par citations',
        },
      },
      services: {
        title: 'Services',
        links: {
          certificateOfIndexing: 'Certificat d’indexation',
          verifyACertificate: 'Vérifier un certificat',
          journalCertification: 'Certification des revues',
          citationGenerator: 'Générateur de citations',
          dataDownloads: 'Téléchargement des données',
        },
      },
      about: {
        title: 'À propos',
        links: {
          aboutPOSI: 'À propos de POSI',
          methodology: 'Méthodologie',
          news: 'Actualités',
          status: 'État du service',
          contact: 'Contact',
        },
      },
      policies: {
        title: 'Politiques',
        links: {
          editorialPolicy: 'Politique éditoriale',
          responsibleUse: 'Usage responsable',
          conflictOfInterest: 'Conflit d’intérêts',
          termsOfUse: 'Conditions d’utilisation',
          privacyPolicy: 'Politique de confidentialité',
        },
      },
    },
  },
  docs: {
    about: {
      title: 'À propos',
      blurb: 'Qui publie POSI, ce que POSI couvre et comment prendre contact.',
      links: {
        aboutPOSI: 'À propos de POSI',
        news: 'Actualités',
        contact: 'Contact',
      },
    },
    policies: {
      title: 'Politiques',
      blurb: 'Indexation, certification, évolutions de la couverture et usage approprié.',
      links: {
        editorialPolicy: 'Politique éditoriale',
        responsibleUse: 'Usage responsable',
        conflictOfInterest: 'Conflit d’intérêts',
      },
    },
    methodology: {
      title: 'Méthodologie',
      blurb: 'L’architecture d’évaluation : PQF, AJR, indicateurs de citations et Classement par citations.',
      links: {
        methodology: 'Méthodologie',
        howToReadPOSIGrades: 'Comment lire les évaluations de POSI',
        pQFCoreCollectionEligibility: 'PQF : admissibilité à la Collection principale',
        aJRRatings: 'Notes AJR',
        aJRE: 'AJR-E',
        aJRM: 'AJR-M',
        citationIndicators: 'Indicateurs de citations',
        certificates: 'Certificats',
        pSGCitationFormat: 'Format de citation PSG',
      },
    },
    data: {
      title: 'Données',
      blurb: 'Sources, champs des notices, provenance et téléchargements.',
      links: {
        documentationHome: 'Accueil de la documentation',
        dataSourcesAndAccess: 'Sources de données et accès',
        recordSchema: 'Schéma des notices',
        provenanceAndVerification: 'Provenance et vérification',
        dataTransparency: 'Transparence des données',
        globalBenchmark: 'Population mondiale de référence',
      },
    },
    legal: {
      title: 'Informations légales',
      blurb: 'Conditions d’utilisation et confidentialité.',
      links: { termsOfUse: 'Conditions d’utilisation', privacyPolicy: 'Politique de confidentialité' },
    },
  },
}
