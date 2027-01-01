// English interface text. It is the reference: every other language is typed against `typeof en`, so a missing
// key fails `npm run typecheck`. Identifiers, ISSNs, journal and publisher names and the evaluation terms
// (PQF, AJR, PNCI, PCS, C-Q1 to C-Q4, POSI Zone) are not translated and do not belong in these files.
export const en = {
  common: { skipToContent: 'Skip to content', documentation: 'Documentation' },
  header: {
    assistant: 'AI search assistant',
    orgName: 'Panorama Scholarly Group Ltd.',
    brand: 'Panorama Open Scholarly Index',
    brandShort: 'POSI',
    homeLabel: 'POSI home',
    searchLabel: 'Search publications',
    searchPlaceholder: 'Search or paste a DOI',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    colourScheme: 'Colour scheme',
    language: 'Language',
    theme: { light: 'Light', dark: 'Dark' },
    navUtility: 'Utility',
    navPrimary: 'Primary',
    navMobile: 'Mobile',
  },
  footer: {
    blurb: 'The Panorama Open Scholarly Index (POSI) is a citation index, journal ranking system and open access journal directory published by Panorama Scholarly Group Ltd.',
    copyrightLead: 'Panorama Scholarly Group Ltd. POSI data are licensed under',
    licenceName: 'CC BY 4.0',
    copyrightTail: '. Third-party metadata remain under their original licences.',
    independence: 'POSI is independent of Web of Science, Scopus and DOAJ.',
  },
  notFound: {
    title: 'Page not found',
    body: 'The requested page does not exist or has been relocated. Please use the search function or consult the documentation.',
    searchPublications: 'Search publications',
    browseSources: 'Browse sources',
  },
  // The search box on the home page (client component).
  search: {
    scopeLabel: 'Search in',
    submit: 'Search',
    submitScope: { sources: 'Search journals', publications: 'Search publications', publishers: 'Browse publishers' },
    loading: 'Loading',
    worksFallback: '300 million+',
    scopes: {
      sources: { label: 'Journals', placeholder: 'Journal title or ISSN', example: '0028-0836' },
      publications: { label: 'Publications', placeholder: 'Title, author, keyword or DOI', example: 'open peer review' },
      publishers: { label: 'Publishers', placeholder: 'Publisher name', example: 'Elsevier' },
    },
  },
  // The home page. Placeholders in braces are filled in by the page.
  home: {
    metaTitle: 'Panorama Open Scholarly Index (POSI)',
    metaDescription: 'The Panorama Open Scholarly Index (POSI), published by Panorama Scholarly Group Ltd., provides publication search, journal records, journal citation rankings and certificates of indexing.',
    title: 'An open index of scholarly journals',
    lead: 'POSI indexes {journals} journals, grades its Core Collection, and searches publications in four open registries at once.',
    partners: {
      title: 'Publisher and partners',
      publisher: 'Publisher of POSI',
      partner: 'Publishing partner',
      note: 'Journals published by Panorama Scholarly Group and its publishing partners are evaluated under the same published criteria as all other journals.',
      coi: 'Conflict of interest statement',
    },
    // The drawn search window in the first screen.
    window: { label: 'Journal search results in POSI with PQF scores and AJR ratings', query: 'social', results: '{n} Core Collection journals' },
    publications: {
      title: 'One publication index from four registries',
      body: 'Each query is sent to OpenAlex, Crossref, DataCite and Zenodo. Duplicate records are merged, and a DOI opens its publication directly.',
      cta: 'Search publications',
      count: '{n} publications',
      diagram: 'Records from OpenAlex, Crossref, DataCite and Zenodo are merged by POSI into one result list.',
      sources: { openalex: 'Works', crossref: 'DOIs', datacite: 'Datasets', zenodo: 'Deposits' },
      merge: 'POSI', list: 'One list', listMeta: 'De-duplicated',
    },
    records: {
      title: 'A graded record for every Core journal',
      body: 'The record states the PQF score with its six factors, the AJR rating, and the open access and licence terms.',
      method: 'Read the methodology',
      rankingPending: 'The first edition of the Citation Rankings is in preparation.',
      list: 'Core Collection', all: 'All {n}', pqf: 'PQF', ajr: 'AJR', of: 'of 100', open: 'Open the journal record',
      factors: ['Transparency', 'Metadata quality', 'Editorial governance', 'Discoverability', 'Citation visibility', 'Research integrity'],
      facts: { articles: 'Articles', access: 'Access', licence: 'Licence', country: 'Country' }, openAccess: 'Open access',
    },
    statement: {
      label: 'Evaluation',
      before: 'The criteria behind every POSI grade are published in full. The evidence for each grade is stated on the journal record, and the publisher’s own journals are held to ',
      strong: 'the same rules', after: '.',
      layers: [
        { name: 'PQF', body: 'Decides eligibility for the Core Collection. Published as a score from 0 to 100 and a status.' },
        { name: 'AJR', body: 'Rates the lifecycle and publishing development of a Core journal, from A+ to D.' },
        { name: 'Citation Rankings', body: 'Rank journals within a subject category by PNCI, a citation indicator normalised by field.' },
      ],
    },
    tools: {
      title: 'Services for authors and journals',
      cite: { title: 'Citation generator', body: 'A DOI or ISBN becomes a reference in PSG, APA, MLA or Chicago style, with RIS and BibTeX export.', cta: 'Open the generator' },
      certificate: { title: 'Certificates of indexing', body: 'Authors of indexed publications receive a certificate that can be verified by its number.', cta: 'Request a certificate', verify: 'Verify a certificate', heading: 'Certificate of Indexing', line: 'Core Collection journal' },
      certification: { title: 'Journal certification', body: 'Journals apply for admission to the Core Collection and receive POSI marks for their websites.', cta: 'Apply for certification', steps: ['Application', 'Evaluation', 'Core Collection'] },
    },
    rankings: {
      title: 'Journal Citation Rankings {year}',
      allCategories: 'All categories',
      intro: 'Journals ranked by PNCI within their PSC subject category.',
      introSnapshot: 'Journals ranked by PNCI within their PSC subject category, snapshot {date}.',
      pendingTitle: 'The first edition of the Citation Rankings is in preparation.',
      pendingBody: 'It will be computed from item-level citation data in the next data cycle. In the interim, journal records display their grades, indicators and supplementary citation data.',
      howRankingsWork: 'Ranking methodology',
      colCategory: 'Category',
      colRanked: 'Ranked',
      colHighest: 'Highest PNCI',
      colPnci: 'PNCI',
    },
    services: {
      title: 'Services',
      forAuthors: 'For authors',
      forJournals: 'For journals',
      items: {
        certificate: { label: 'Certificate of indexing', note: 'Issued to authors of indexed publications' },
        verify: { label: 'Verify a certificate', note: 'Verification by certificate number' },
        psgFormat: { label: 'PSG citation format', note: 'The PSG author-date citation standard' },
        certification: { label: 'Journal certification', note: 'Application for admission to the Core Collection' },
        logos: { label: 'Logos and journal marks', note: 'Official POSI marks for journal websites' },
        datasets: { label: 'Data downloads', note: 'Journal directory, rankings and records' },
      },
    },
    news: { title: 'News', all: 'All news' },
    policyNote: 'POSI indexes all journals registered with Crossref or described in OpenAlex; admission to the Core Collection is granted only through certification. Rankings evaluate journals and are not an assessment of individual researchers.',
    editorialPolicy: 'Editorial policy',
    responsibleUse: 'Responsible use',
  },
  // "The index at a glance" on the home page.
  glance: {
    title: 'The index at a glance',
    allSubjects: 'All subject categories',
    intro: '{n} classified journals by subject. Each block’s area is its number of indexed journals; select one to browse it.',
    domains: 'Domains',
    cellTitle: '{name} ({domain}): {n} journals',
    cellLabel: '{name}: {n} journals',
    barTitle: '{label}: {n} journals',
    mapTitle: 'Where journals are published',
    mapLabel: 'World map of indexed journals by country',
    mapCoverage: '{n} of {total} countries and territories',
    mapLegend: 'Journals per country',
    mapNone: 'none',
    mapSmall: 'small country or territory',
    mapZoom: 'Map zoom',
    zoomIn: 'Zoom in',
    zoomOut: 'Zoom out',
    zoomReset: 'Reset zoom',
    tipJournals: '{n} journals',
    tipNone: 'no journals indexed',
    largestPublishers: 'Publishers with the most journals',
    allPublishers: 'All publishers',
    openAccess: 'Open access',
    browse: 'Browse',
    oaShare: 'of indexed journals are open access; {doaj}% are listed in DOAJ.',
    oaShareOnly: 'of indexed journals are open access.',
    oaOpen: 'Open access',
    oaBarOnly: '{oa}% open access, {closed}% not open access',
    oaBar: '{doaj}% in DOAJ, {other}% other open access, {closed}% not open access',
    oaInDoaj: 'Open access, in DOAJ',
    oaNotDoaj: 'Open access, not in DOAJ',
    notOa: 'Not open access',
  },
  nav: {
    primary: {
      journals: {
        label: 'Journals',
        intro: 'Journal records, publishers and the subject classification.',
        columns: {
          browse: {
            title: 'Browse',
            links: {
              browseJournals: { label: 'Browse journals', description: 'All indexed journals, by subject category' },
              subjectCategories: { label: 'Subject categories', description: 'The PSC subject classification' },
              coreCollection: { label: 'Core Collection', description: 'Journals certified after editorial evaluation' },
              openAccessDirectory: { label: 'Open access directory', description: 'Open access journals by subject' },
            },
          },
          organizations: {
            title: 'Organizations',
            links: {
              publishers: { label: 'Publishers', description: 'Publishers and their journals' },
              institutions: { label: 'Institutions', description: 'Research organizations in ROR' },
            },
          },
        },
      },
      publications: {
        label: 'Publications',
        intro: 'Publication search across four open registries, and citation tools.',
        columns: {
          search: {
            title: 'Search',
            links: {
              searchPublications: { label: 'Search publications', description: 'By title, author, keyword or DOI' },
              researchWorkspace: { label: 'Research workspace', description: 'Saved publications and notes, kept in the browser' },
            },
          },
          citations: {
            title: 'Citations',
            links: {
              citationGenerator: { label: 'Citation generator', description: 'PSG, APA, MLA and Chicago references' },
              pSGCitationFormat: { label: 'PSG citation format', description: 'The PSG author-date citation standard' },
            },
          },
        },
      },
      rankings: {
        label: 'Rankings',
        intro: 'Journals ranked within their subject categories, and the method.',
        columns: {
          results: {
            title: 'Results',
            links: {
              citationRankings: { label: 'Citation Rankings', description: 'PNCI ranks, quartiles and POSI Zones' },
              allCategories: { label: 'All categories', description: 'All ranked journals, with their category ranks' },
            },
          },
          method: {
            title: 'Method',
            links: {
              methodology: { label: 'Methodology', description: 'PQF, AJR, citation indicators and the ranking method' },
              grades: { label: 'Grades and indicators', description: 'The scale and meaning of each grade' },
            },
          },
        },
      },
      certification: {
        label: 'Certification',
        intro: 'Certificates for authors, evaluation and marks for journals.',
        columns: {
          authors: {
            title: 'For authors',
            links: {
              certificateOfIndexing: { label: 'Certificate of indexing', description: 'For authors of indexed publications' },
              verifyACertificate: { label: 'Verify a certificate', description: 'Check a certificate number' },
            },
          },
          journals: {
            title: 'For journals',
            links: {
              journalCertification: { label: 'Journal certification', description: 'Apply for the Core Collection' },
              zoneCertificate: { label: 'Zone certificate', description: 'A journal’s official POSI Zone' },
              logosAndJournalMarks: { label: 'Logos and journal marks', description: 'POSI marks for journal websites' },
            },
          },
        },
      },
      about: {
        label: 'About',
        intro: 'The publisher, documentation, open data and policies.',
        columns: {
          posi: {
            title: 'POSI',
            links: {
              aboutPOSI: { label: 'About POSI', description: 'Publisher, coverage and independence' },
              news: { label: 'News', description: 'Updates and coverage changes' },
              contact: { label: 'Contact', description: 'Corrections, certification and data enquiries' },
            },
          },
          resources: {
            title: 'Resources',
            links: {
              documentation: { label: 'Documentation', description: 'Data sources, schema and provenance' },
              dataDownloads: { label: 'Data downloads', description: 'Open files under CC BY 4.0' },
              dataTransparency: { label: 'Data transparency', description: 'Sources, coverage, versions and known limitations' },
              editorialPolicy: { label: 'Editorial policy', description: 'Indexing, certification and coverage changes' },
              status: { label: 'Status', description: 'Availability of the site and its sources' },
            },
          },
        },
      },
    },
    utility: {
      editorialPolicy: 'Editorial policy',
      methodology: 'Methodology',
      documentation: 'Documentation',
      contact: 'Contact',
    },
    footer: {
      search: {
        title: 'Search',
        links: {
          publications: 'Publications',
          journals: 'Journals',
          publishers: 'Publishers',
          subjectCategories: 'Subject categories',
          citationRankings: 'Citation Rankings',
        },
      },
      services: {
        title: 'Services',
        links: {
          certificateOfIndexing: 'Certificate of indexing',
          verifyACertificate: 'Verify a certificate',
          journalCertification: 'Journal certification',
          citationGenerator: 'Citation generator',
          dataDownloads: 'Data downloads',
        },
      },
      about: {
        title: 'About',
        links: {
          aboutPOSI: 'About POSI',
          methodology: 'Methodology',
          news: 'News',
          status: 'Status',
          contact: 'Contact',
        },
      },
      policies: {
        title: 'Policies',
        links: {
          editorialPolicy: 'Editorial policy',
          responsibleUse: 'Responsible use',
          conflictOfInterest: 'Conflict of interest',
          termsOfUse: 'Terms of use',
          privacyPolicy: 'Privacy policy',
        },
      },
    },
  },
  docs: {
    about: {
      title: 'About',
      blurb: 'Who publishes POSI, what it covers, and how to reach us.',
      links: {
        aboutPOSI: 'About POSI',
        news: 'News',
        contact: 'Contact',
      },
    },
    policies: {
      title: 'Policies',
      blurb: 'Indexing, certification, coverage changes and appropriate use.',
      links: {
        editorialPolicy: 'Editorial policy',
        responsibleUse: 'Responsible use',
        conflictOfInterest: 'Conflict of interest',
      },
    },
    methodology: {
      title: 'Methodology',
      blurb: 'The evaluation architecture: PQF, AJR, citation indicators and the Citation Rankings.',
      links: {
        methodology: 'Methodology',
        howToReadPOSIGrades: 'How to read POSI grades',
        pQFCoreCollectionEligibility: 'PQF: Core Collection eligibility',
        aJRRatings: 'AJR ratings',
        aJRE: 'AJR-E',
        aJRM: 'AJR-M',
        citationIndicators: 'Citation indicators',
        certificates: 'Certificates',
        pSGCitationFormat: 'PSG citation format',
      },
    },
    data: {
      title: 'Data',
      blurb: 'Sources, record fields, provenance and downloads.',
      links: {
        documentationHome: 'Documentation home',
        dataSourcesAndAccess: 'Data sources and access',
        recordSchema: 'Record schema',
        provenanceAndVerification: 'Provenance and verification',
        dataTransparency: 'Data transparency',
        globalBenchmark: 'Global benchmark population',
      },
    },
    legal: {
      title: 'Legal',
      blurb: 'Terms of use and privacy.',
      links: { termsOfUse: 'Terms of use', privacyPolicy: 'Privacy policy' },
    },
  },
}
