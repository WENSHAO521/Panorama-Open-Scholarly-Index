// Spanish interface text, typed against en.ts. Where it differs from the English page, the English page prevails.
import type { Messages } from '../index.ts'

export const es: Messages = {
  common: { skipToContent: 'Saltar al contenido', documentation: 'Documentación' },
  header: {
    assistant: 'Asistente de búsqueda con IA',
    orgName: 'Panorama Scholarly Group Ltd.',
    brand: 'Panorama Open Scholarly Index',
    brandShort: 'POSI',
    homeLabel: 'Inicio de POSI',
    searchLabel: 'Buscar publicaciones',
    searchPlaceholder: 'Buscar o pegar un DOI',
    menuOpen: 'Abrir el menú',
    menuClose: 'Cerrar el menú',
    colourScheme: 'Esquema de color',
    language: 'Idioma',
    theme: { light: 'Claro', dark: 'Oscuro' },
    navUtility: 'Utilidades',
    navPrimary: 'Principal',
    navMobile: 'Móvil',
  },
  footer: {
    blurb: 'Panorama Open Scholarly Index (POSI) es un índice de citas, un sistema de clasificación de revistas y un directorio de revistas de acceso abierto publicado por Panorama Scholarly Group Ltd.',
    copyrightLead: 'Panorama Scholarly Group Ltd. Los datos de POSI se publican bajo la licencia',
    licenceName: 'CC BY 4.0',
    copyrightTail: '. Los metadatos de terceros conservan sus licencias originales.',
    independence: 'POSI es independiente de Web of Science, Scopus y DOAJ.',
  },
  notFound: {
    title: 'Página no encontrada',
    body: 'La página solicitada no existe o ha cambiado de ubicación. Utilice la búsqueda o consulte la documentación.',
    searchPublications: 'Buscar publicaciones',
    browseSources: 'Explorar revistas',
  },
  // The search box on the home page (client component).
  search: {
    scopeLabel: 'Buscar en',
    submit: 'Buscar',
    submitScope: { sources: 'Buscar revistas', publications: 'Buscar publicaciones', publishers: 'Explorar editoriales' },
    loading: 'Cargando',
    worksFallback: 'Más de 300 millones',
    scopes: {
      sources: { label: 'Revistas', placeholder: 'Título de la revista o ISSN', example: '0028-0836' },
      publications: { label: 'Publicaciones', placeholder: 'Título, autor, palabra clave o DOI', example: 'open peer review' },
      publishers: { label: 'Editoriales', placeholder: 'Nombre de la editorial', example: 'Elsevier' },
    },
  },
  // The home page. Placeholders in braces are filled in by the page.
  home: {
    metaTitle: 'Panorama Open Scholarly Index (POSI)',
    metaDescription: 'Panorama Open Scholarly Index (POSI), publicado por Panorama Scholarly Group Ltd., ofrece búsqueda de publicaciones, registros de revistas, clasificaciones de revistas por citas y certificados de indexación.',
    title: 'Un índice abierto de revistas académicas',
    lead: 'POSI indexa {journals} revistas, evalúa su Colección Principal y busca publicaciones en cuatro registros abiertos a la vez.',
    partners: {
      title: 'Editor y socios',
      publisher: 'Editor de POSI',
      partner: 'Socio editorial',
      note: 'Las revistas publicadas por Panorama Scholarly Group y sus socios editoriales se evalúan con los mismos criterios públicos que todas las demás.',
      coi: 'Declaración de conflicto de intereses',
    },
    // The drawn search window in the first screen.
    window: { label: 'Resultados de búsqueda de revistas en POSI con puntuaciones PQF y calificaciones AJR', query: 'social', results: '{n} revistas de la Colección Principal' },
    publications: {
      title: 'Un índice de publicaciones a partir de cuatro registros',
      body: 'Cada consulta se envía a OpenAlex, Crossref, DataCite y Zenodo. Los registros duplicados se fusionan y un DOI abre directamente su publicación.',
      cta: 'Buscar publicaciones',
      count: '{n} publicaciones',
      diagram: 'POSI fusiona los registros de OpenAlex, Crossref, DataCite y Zenodo en una sola lista de resultados.',
      sources: { openalex: 'Obras', crossref: 'DOI', datacite: 'Conjuntos de datos', zenodo: 'Depósitos' },
      merge: 'POSI', list: 'Una sola lista', listMeta: 'Sin duplicados',
    },
    records: {
      title: 'Un registro evaluado para cada revista de la Colección Principal',
      body: 'El registro indica la puntuación PQF con sus seis factores, la calificación AJR y las condiciones de acceso abierto y licencia.',
      method: 'Consultar la metodología',
      rankingPending: 'La primera edición de la Clasificación por citas está en preparación.',
      list: 'Colección Principal', all: 'Las {n}', pqf: 'PQF', ajr: 'AJR', of: 'de 100', open: 'Abrir el registro de la revista',
      factors: ['Transparencia', 'Calidad de los metadatos', 'Gobernanza editorial', 'Visibilidad técnica', 'Visibilidad de las citas', 'Integridad de la investigación'],
      facts: { articles: 'Artículos', access: 'Acceso', licence: 'Licencia', country: 'País' }, openAccess: 'Acceso abierto',
    },
    statement: {
      label: 'Evaluación',
      before: 'Los criterios de cada evaluación de POSI se publican íntegramente. El registro de la revista indica las pruebas en que se basa cada evaluación, y las revistas del propio editor se someten a ',
      strong: 'las mismas reglas', after: '.',
      layers: [
        { name: 'PQF', body: 'Determina la admisibilidad en la Colección Principal. Se publica como una puntuación de 0 a 100 y un estado.' },
        { name: 'AJR', body: 'Califica el ciclo de vida y el desarrollo editorial de una revista de la Colección Principal, de A+ a D.' },
        { name: 'Clasificación por citas', body: 'Clasifica las revistas dentro de una categoría temática según el PNCI, un indicador de citas normalizado por campo.' },
      ],
    },
    tools: {
      title: 'Servicios para autores y revistas',
      cite: { title: 'Generador de citas', body: 'Un DOI o ISBN se convierte en una referencia en estilo PSG, APA, MLA o Chicago, con exportación a RIS y BibTeX.', cta: 'Abrir el generador' },
      certificate: { title: 'Certificados de indexación', body: 'Los autores de publicaciones indexadas reciben un certificado que puede verificarse por su número.', cta: 'Solicitar un certificado', verify: 'Verificar un certificado', heading: 'Certificate of Indexing', line: 'Core Collection journal' },
      certification: { title: 'Certificación de revistas', body: 'Las revistas solicitan la admisión en la Colección Principal y reciben los distintivos de POSI para sus sitios web.', cta: 'Solicitar la certificación', steps: ['Solicitud', 'Evaluación', 'Colección Principal'] },
    },
    rankings: {
      title: 'Clasificación de revistas por citas {year}',
      allCategories: 'Todas las categorías',
      intro: 'Revistas clasificadas según el PNCI dentro de su categoría temática PSC.',
      introSnapshot: 'Revistas clasificadas según el PNCI dentro de su categoría temática PSC; instantánea de {date}.',
      pendingTitle: 'La primera edición de la Clasificación por citas está en preparación.',
      pendingBody: 'Se calculará a partir de datos de citas por documento en el próximo ciclo de datos. Entretanto, los registros de revistas muestran sus evaluaciones, indicadores y datos de citas complementarios.',
      howRankingsWork: 'Metodología de clasificación',
      colCategory: 'Categoría',
      colRanked: 'Clasificadas',
      colHighest: 'PNCI más alto',
      colPnci: 'PNCI',
    },
    services: {
      title: 'Servicios',
      forAuthors: 'Para autores',
      forJournals: 'Para revistas',
      items: {
        certificate: { label: 'Certificado de indexación', note: 'Se expide a los autores de publicaciones indexadas' },
        verify: { label: 'Verificar un certificado', note: 'Verificación por número de certificado' },
        psgFormat: { label: 'Formato de citas PSG', note: 'La norma de citas autor-fecha de PSG' },
        certification: { label: 'Certificación de revistas', note: 'Solicitud de admisión en la Colección Principal' },
        logos: { label: 'Logotipos y distintivos', note: 'Distintivos oficiales de POSI para sitios web de revistas' },
        datasets: { label: 'Descarga de datos', note: 'Directorio, clasificaciones y registros de revistas' },
      },
    },
    news: { title: 'Noticias', all: 'Todas las noticias' },
    policyNote: 'POSI indexa todas las revistas registradas en Crossref o descritas en OpenAlex; la admisión en la Colección Principal se concede únicamente mediante certificación. Las clasificaciones evalúan revistas y no constituyen una evaluación de investigadores individuales.',
    editorialPolicy: 'Política editorial',
    responsibleUse: 'Uso responsable',
  },
  // "The index at a glance" on the home page.
  glance: {
    title: 'El índice de un vistazo',
    allSubjects: 'Todas las categorías temáticas',
    intro: '{n} revistas clasificadas por materia. El área de cada bloque es el número de revistas indexadas; al seleccionarlo se abre la categoría.',
    domains: 'Áreas',
    cellTitle: '{name} ({domain}): {n} revistas',
    cellLabel: '{name}: {n} revistas',
    barTitle: '{label}: {n} revistas',
    mapTitle: 'Dónde se publican las revistas',
    mapLabel: 'Mapa mundial de las revistas indexadas por país',
    mapCoverage: '{n} de {total} países y territorios',
    mapLegend: 'Revistas por país',
    mapNone: 'ninguna',
    mapSmall: 'país o territorio pequeño',
    mapZoom: 'Ampliación del mapa',
    zoomIn: 'Acercar',
    zoomOut: 'Alejar',
    zoomReset: 'Restablecer la vista',
    tipJournals: '{n} revistas',
    tipNone: 'sin revistas indexadas',
    largestPublishers: 'Editoriales con más revistas',
    allPublishers: 'Todas las editoriales',
    openAccess: 'Acceso abierto',
    browse: 'Explorar',
    oaShare: 'de las revistas indexadas son de acceso abierto; el {doaj} % figura en DOAJ.',
    oaShareOnly: 'de las revistas indexadas son de acceso abierto.',
    oaOpen: 'Acceso abierto',
    oaBarOnly: '{oa} % de acceso abierto, {closed} % sin acceso abierto',
    oaBar: '{doaj} % en DOAJ, {other} % en otro acceso abierto, {closed} % sin acceso abierto',
    oaInDoaj: 'Acceso abierto, en DOAJ',
    oaNotDoaj: 'Acceso abierto, fuera de DOAJ',
    notOa: 'Sin acceso abierto',
  },
  nav: {
    primary: {
      journals: {
        label: 'Revistas',
        intro: 'Registros de revistas, editoriales y clasificación temática.',
        columns: {
          browse: {
            title: 'Explorar',
            links: {
              browseJournals: { label: 'Explorar revistas', description: 'Todas las revistas indexadas, por categoría temática' },
              subjectCategories: { label: 'Categorías temáticas', description: 'La clasificación temática PSC' },
              coreCollection: { label: 'Colección Principal', description: 'Revistas certificadas tras la evaluación editorial' },
              openAccessDirectory: { label: 'Directorio de acceso abierto', description: 'Revistas de acceso abierto por materia' },
            },
          },
          organizations: {
            title: 'Organizaciones',
            links: {
              publishers: { label: 'Editoriales', description: 'Las editoriales y sus revistas' },
              institutions: { label: 'Instituciones', description: 'Organizaciones de investigación en ROR' },
            },
          },
        },
      },
      publications: {
        label: 'Publicaciones',
        intro: 'Búsqueda de publicaciones en cuatro registros abiertos y herramientas de citas.',
        columns: {
          search: {
            title: 'Buscar',
            links: {
              searchPublications: { label: 'Buscar publicaciones', description: 'Por título, autor, palabra clave o DOI' },
              researchWorkspace: { label: 'Espacio de investigación', description: 'Publicaciones guardadas y notas, conservadas en el navegador' },
            },
          },
          citations: {
            title: 'Citas',
            links: {
              citationGenerator: { label: 'Generador de citas', description: 'Referencias PSG, APA, MLA y Chicago' },
              pSGCitationFormat: { label: 'Formato de citas PSG', description: 'La norma de citas autor-fecha de PSG' },
            },
          },
        },
      },
      rankings: {
        label: 'Clasificaciones',
        intro: 'Revistas clasificadas dentro de sus categorías temáticas, y el método.',
        columns: {
          results: {
            title: 'Resultados',
            links: {
              citationRankings: { label: 'Clasificación por citas', description: 'Posiciones, cuartiles y POSI Zones según el PNCI' },
              allCategories: { label: 'Todas las categorías', description: 'Todas las revistas clasificadas, con su posición por categoría' },
            },
          },
          method: {
            title: 'Método',
            links: {
              methodology: { label: 'Metodología', description: 'PQF, AJR, indicadores de citas y método de clasificación' },
              grades: { label: 'Evaluaciones e indicadores', description: 'La escala y el significado de cada evaluación' },
            },
          },
        },
      },
      certification: {
        label: 'Certificación',
        intro: 'Certificados para autores, evaluación y distintivos para revistas.',
        columns: {
          authors: {
            title: 'Para autores',
            links: {
              certificateOfIndexing: { label: 'Certificado de indexación', description: 'Para autores de publicaciones indexadas' },
              verifyACertificate: { label: 'Verificar un certificado', description: 'Comprobar un número de certificado' },
            },
          },
          journals: {
            title: 'Para revistas',
            links: {
              journalCertification: { label: 'Certificación de revistas', description: 'Solicitar la admisión en la Colección Principal' },
              zoneCertificate: { label: 'Certificado de Zone', description: 'La POSI Zone oficial de una revista' },
              logosAndJournalMarks: { label: 'Logotipos y distintivos', description: 'Distintivos de POSI para sitios web de revistas' },
            },
          },
        },
      },
      about: {
        label: 'Acerca de',
        intro: 'El editor, la documentación, los datos abiertos y las políticas.',
        columns: {
          posi: {
            title: 'POSI',
            links: {
              aboutPOSI: { label: 'Acerca de POSI', description: 'Editor, cobertura e independencia' },
              news: { label: 'Noticias', description: 'Actualizaciones y cambios de cobertura' },
              contact: { label: 'Contacto', description: 'Correcciones, certificación y consultas sobre datos' },
            },
          },
          resources: {
            title: 'Recursos',
            links: {
              documentation: { label: 'Documentación', description: 'Fuentes de datos, esquema y procedencia' },
              dataDownloads: { label: 'Descarga de datos', description: 'Archivos abiertos bajo CC BY 4.0' },
              dataTransparency: { label: 'Transparencia de los datos', description: 'Fuentes, cobertura, versiones y limitaciones conocidas' },
              editorialPolicy: { label: 'Política editorial', description: 'Indexación, certificación y cambios de cobertura' },
              status: { label: 'Estado', description: 'Disponibilidad del sitio y de sus fuentes' },
            },
          },
        },
      },
    },
    utility: {
      editorialPolicy: 'Política editorial',
      methodology: 'Metodología',
      documentation: 'Documentación',
      contact: 'Contacto',
    },
    footer: {
      search: {
        title: 'Buscar',
        links: {
          publications: 'Publicaciones',
          journals: 'Revistas',
          publishers: 'Editoriales',
          subjectCategories: 'Categorías temáticas',
          citationRankings: 'Clasificación por citas',
        },
      },
      services: {
        title: 'Servicios',
        links: {
          certificateOfIndexing: 'Certificado de indexación',
          verifyACertificate: 'Verificar un certificado',
          journalCertification: 'Certificación de revistas',
          citationGenerator: 'Generador de citas',
          dataDownloads: 'Descarga de datos',
        },
      },
      about: {
        title: 'Acerca de',
        links: {
          aboutPOSI: 'Acerca de POSI',
          methodology: 'Metodología',
          news: 'Noticias',
          status: 'Estado',
          contact: 'Contacto',
        },
      },
      policies: {
        title: 'Políticas',
        links: {
          editorialPolicy: 'Política editorial',
          responsibleUse: 'Uso responsable',
          conflictOfInterest: 'Conflicto de intereses',
          termsOfUse: 'Condiciones de uso',
          privacyPolicy: 'Política de privacidad',
        },
      },
    },
  },
  docs: {
    about: {
      title: 'Acerca de',
      blurb: 'Quién publica POSI, qué abarca y cómo ponerse en contacto.',
      links: {
        aboutPOSI: 'Acerca de POSI',
        news: 'Noticias',
        contact: 'Contacto',
      },
    },
    policies: {
      title: 'Políticas',
      blurb: 'Indexación, certificación, cambios de cobertura y uso adecuado.',
      links: {
        editorialPolicy: 'Política editorial',
        responsibleUse: 'Uso responsable',
        conflictOfInterest: 'Conflicto de intereses',
      },
    },
    methodology: {
      title: 'Metodología',
      blurb: 'La arquitectura de evaluación: PQF, AJR, indicadores de citas y Clasificación por citas.',
      links: {
        methodology: 'Metodología',
        howToReadPOSIGrades: 'Cómo leer las evaluaciones de POSI',
        pQFCoreCollectionEligibility: 'PQF: admisibilidad en la Colección Principal',
        aJRRatings: 'Calificaciones AJR',
        aJRE: 'AJR-E',
        aJRM: 'AJR-M',
        citationIndicators: 'Indicadores de citas',
        certificates: 'Certificados',
        pSGCitationFormat: 'Formato de citas PSG',
      },
    },
    data: {
      title: 'Datos',
      blurb: 'Fuentes, campos de los registros, procedencia y descargas.',
      links: {
        documentationHome: 'Inicio de la documentación',
        dataSourcesAndAccess: 'Fuentes y acceso a los datos',
        recordSchema: 'Esquema de los registros',
        provenanceAndVerification: 'Procedencia y verificación',
        dataTransparency: 'Transparencia de los datos',
        globalBenchmark: 'Población de referencia mundial',
      },
    },
    legal: {
      title: 'Aviso legal',
      blurb: 'Condiciones de uso y privacidad.',
      links: { termsOfUse: 'Condiciones de uso', privacyPolicy: 'Política de privacidad' },
    },
  },
}
