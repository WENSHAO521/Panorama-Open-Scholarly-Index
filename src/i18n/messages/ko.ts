// 한국어 화면 문구. 키는 en.ts와 일대일로 대응합니다(`Messages` 형식이므로 누락되면 typecheck가 실패합니다).
// 기관명과 제품명, POSI-J 번호, ISSN, 학술지명과 출판사명, 평가 용어(PQF, AJR, PNCI, PCS, C-Q1~C-Q4, POSI Zone),
// PSG 인용 형식의 이름은 영어로 둡니다.
// 용어: journal 학술지, publication 문헌, Core Collection 핵심 컬렉션, open access 오픈 액세스, subject category 주제 분야,
// citation 인용, Citation Quartile 인용 사분위, peer review 동료 심사, publisher 출판사, certificate of indexing 색인 증명서,
// certification 인증, indexed 색인 등재, editorial policy 편집 정책, methodology 평가 방법론.
// 영어 원문과 다를 때에는 영어 페이지가 우선합니다.
import type { Messages } from '../index.ts'

export const ko: Messages = {
  common: { skipToContent: '본문으로 건너뛰기', documentation: '문서' },
  header: {
    assistant: 'AI 검색 도우미',
    orgName: 'Panorama Scholarly Group Ltd.',
    brand: 'Panorama Open Scholarly Index',
    brandShort: 'POSI',
    homeLabel: 'POSI 홈',
    searchLabel: '문헌 검색',
    searchPlaceholder: '검색어 또는 DOI 입력',
    menuOpen: '메뉴 열기',
    menuClose: '메뉴 닫기',
    colourScheme: '화면 색상',
    language: '언어',
    theme: { light: '밝게', dark: '어둡게' },
    navUtility: '보조 메뉴',
    navPrimary: '주 메뉴',
    navMobile: '모바일 메뉴',
  },
  footer: {
    blurb: 'Panorama Open Scholarly Index(POSI)는 Panorama Scholarly Group Ltd.가 발행하는 인용 색인, 학술지 순위 체계 및 오픈 액세스 학술지 디렉터리입니다.',
    copyrightLead: 'Panorama Scholarly Group Ltd. POSI 데이터의 이용 허락 조건:',
    licenceName: 'CC BY 4.0',
    copyrightTail: '. 제3자 메타데이터에는 원래의 라이선스가 적용됩니다.',
    independence: 'POSI는 Web of Science, Scopus 및 DOAJ와 독립적으로 운영됩니다.',
  },
  notFound: {
    title: '페이지를 찾을 수 없음',
    body: '요청한 페이지가 존재하지 않거나 이전되었습니다. 검색 기능이나 문서를 이용하시기 바랍니다.',
    searchPublications: '문헌 검색',
    browseSources: '학술지 둘러보기',
  },
  search: {
    scopeLabel: '검색 대상',
    submit: '검색',
    submitScope: { sources: '학술지 검색', publications: '문헌 검색', publishers: '출판사 둘러보기' },
    loading: '불러오는 중',
    worksFallback: '3억 건 이상',
    scopes: {
      sources: { label: '학술지', placeholder: '학술지명 또는 ISSN', example: '0028-0836' },
      publications: { label: '문헌', placeholder: '제목, 저자, 키워드 또는 DOI', example: 'open peer review' },
      publishers: { label: '출판사', placeholder: '출판사명', example: 'Elsevier' },
    },
  },
  home: {
    metaTitle: 'Panorama Open Scholarly Index(POSI)',
    metaDescription: 'Panorama Scholarly Group Ltd.가 발행하는 Panorama Open Scholarly Index(POSI)는 문헌 검색, 학술지 레코드, 학술지 인용 순위 및 색인 증명서를 제공합니다.',
    title: '학술지를 위한 개방형 색인',
    lead: 'POSI는 학술지 {journals}종을 색인하고 핵심 컬렉션을 평가하며, 네 곳의 개방형 등록기관에 있는 문헌을 한 번에 검색합니다.',
    partners: {
      title: '발행 기관 및 협력 기관',
      publisher: 'POSI 발행 기관',
      partner: '출판 협력 기관',
      note: 'Panorama Scholarly Group과 출판 협력 기관이 발행하는 학술지는 다른 모든 학술지와 동일한 공개 기준에 따라 평가됩니다.',
      coi: '이해 상충 공개',
    },
    window: { label: 'PQF 점수와 AJR 등급이 표시된 POSI 학술지 검색 결과', query: 'social', results: '핵심 컬렉션 학술지 {n}종' },
    publications: {
      title: '네 곳의 등록기관을 하나로 모은 문헌 색인',
      body: '모든 검색어는 OpenAlex, Crossref, DataCite 및 Zenodo로 전송됩니다. 중복 레코드는 병합되며, DOI를 입력하면 해당 문헌이 바로 열립니다.',
      cta: '문헌 검색',
      count: '문헌 {n}건',
      diagram: 'OpenAlex, Crossref, DataCite 및 Zenodo의 레코드를 POSI가 하나의 결과 목록으로 병합합니다.',
      sources: { openalex: '저작물', crossref: 'DOI', datacite: '데이터셋', zenodo: '기탁 자료' },
      merge: 'POSI', list: '통합 목록', listMeta: '중복 제거',
    },
    records: {
      title: '모든 핵심 컬렉션 학술지의 평가 레코드',
      body: '레코드에는 여섯 가지 요소로 구성된 PQF 점수, AJR 등급, 오픈 액세스 및 라이선스 조건이 표시됩니다.',
      method: '평가 방법론 보기',
      rankingPending: '첫 번째 인용 순위판을 준비하고 있습니다.',
      list: '핵심 컬렉션', all: '전체 {n}종', pqf: 'PQF', ajr: 'AJR', of: '/ 100', open: '학술지 레코드 열기',
      factors: ['투명성', '메타데이터 품질', '편집 거버넌스', '발견 가능성', '인용 가시성', '연구 진실성'],
      facts: { articles: '논문 수', access: '접근', licence: '라이선스', country: '국가' }, openAccess: '오픈 액세스',
    },
    statement: {
      label: '평가',
      before: '모든 POSI 등급의 기준은 전문이 공개됩니다. 각 등급의 근거는 학술지 레코드에 명시되며, 발행 기관 자체의 학술지에도 ',
      strong: '동일한 규칙', after: '이 적용됩니다.',
      layers: [
        { name: 'PQF', body: '핵심 컬렉션 등재 자격을 결정합니다. 0~100점의 점수와 상태로 공개됩니다.' },
        { name: 'AJR', body: '핵심 컬렉션 학술지의 생애 주기와 출판 발전 수준을 A+에서 D까지 평가합니다.' },
        { name: '인용 순위', body: '분야별로 정규화한 인용 지표인 PNCI를 기준으로 주제 분야 내 학술지의 순위를 매깁니다.' },
      ],
    },
    tools: {
      title: '저자와 학술지를 위한 서비스',
      cite: { title: '인용 생성기', body: 'DOI 또는 ISBN을 PSG, APA, MLA, Chicago 형식의 참고문헌으로 변환하고 RIS와 BibTeX로 내보냅니다.', cta: '생성기 열기' },
      certificate: { title: '색인 증명서', body: '색인된 문헌의 저자에게 번호로 검증할 수 있는 증명서를 발급합니다.', cta: '증명서 신청', verify: '증명서 검증', heading: 'Certificate of Indexing', line: 'Core Collection journal' },
      certification: { title: '학술지 인증', body: '학술지는 핵심 컬렉션 등재를 신청하고 웹사이트에 사용할 POSI 마크를 받을 수 있습니다.', cta: '인증 신청', steps: ['신청', '평가', '핵심 컬렉션'] },
    },
    rankings: {
      title: '{year}년 학술지 인용 순위',
      allCategories: '전체 분야',
      intro: 'PSC 주제 분야 내에서 PNCI를 기준으로 매긴 학술지 순위입니다.',
      introSnapshot: 'PSC 주제 분야 내에서 PNCI를 기준으로 매긴 학술지 순위입니다. 스냅샷: {date}.',
      pendingTitle: '첫 번째 인용 순위판을 준비하고 있습니다.',
      pendingBody: '다음 데이터 주기에 문헌 단위 인용 데이터를 바탕으로 산출됩니다. 그때까지 학술지 레코드에는 등급, 지표 및 보조 인용 데이터가 표시됩니다.',
      howRankingsWork: '순위 산정 방법',
      colCategory: '분야',
      colRanked: '순위 대상',
      colHighest: '최고 PNCI',
      colPnci: 'PNCI',
    },
    services: {
      title: '서비스',
      forAuthors: '저자용',
      forJournals: '학술지용',
      items: {
        certificate: { label: '색인 증명서', note: '색인된 문헌의 저자에게 발급' },
        verify: { label: '증명서 검증', note: '증명서 번호로 검증' },
        psgFormat: { label: 'PSG 인용 형식', note: 'PSG 저자-연도 인용 표준' },
        certification: { label: '학술지 인증', note: '핵심 컬렉션 등재 신청' },
        logos: { label: '로고 및 학술지 마크', note: '학술지 웹사이트용 공식 POSI 마크' },
        datasets: { label: '데이터 다운로드', note: '학술지 디렉터리, 순위 및 레코드' },
      },
    },
    news: { title: '소식', all: '전체 소식' },
    policyNote: 'POSI는 Crossref에 등록되었거나 OpenAlex에 기술된 모든 학술지를 색인하며, 핵심 컬렉션은 인증을 거쳐야만 등재됩니다. 순위는 학술지를 평가한 것이며 개별 연구자에 대한 평가가 아닙니다.',
    editorialPolicy: '편집 정책',
    responsibleUse: '책임 있는 이용',
  },
  glance: {
    title: '한눈에 보는 색인',
    allSubjects: '전체 주제 분야',
    intro: '분류된 학술지 {n}종을 주제별로 나타냅니다. 각 블록의 넓이는 색인된 학술지 수를 뜻하며, 블록을 선택하면 해당 분야를 볼 수 있습니다.',
    domains: '대분야',
    cellTitle: '{name}({domain}): 학술지 {n}종',
    cellLabel: '{name}: {n} (학술지 종수)',
    barTitle: '{label}: 학술지 {n}종',
    mapTitle: '학술지 발행 국가',
    mapLabel: '국가별 색인 학술지 세계 지도',
    mapCoverage: '국가 및 지역 {total}곳 중 {n}곳',
    mapLegend: '국가별 학술지 수',
    mapNone: '없음',
    mapSmall: '작은 국가 또는 지역',
    mapZoom: '지도 확대/축소',
    zoomIn: '확대',
    zoomOut: '축소',
    zoomReset: '원래 크기로',
    tipJournals: '학술지 {n}종',
    tipNone: '색인된 학술지 없음',
    largestPublishers: '학술지가 가장 많은 출판사',
    allPublishers: '전체 출판사',
    openAccess: '오픈 액세스',
    browse: '둘러보기',
    oaShare: '– 색인 학술지 중 오픈 액세스의 비율입니다. {doaj}%는 DOAJ에 등재되어 있습니다.',
    oaShareOnly: '– 색인 학술지 중 오픈 액세스의 비율입니다.',
    oaOpen: '오픈 액세스',
    oaBarOnly: '오픈 액세스 {oa}%, 비오픈 액세스 {closed}%',
    oaBar: 'DOAJ 등재 {doaj}%, 기타 오픈 액세스 {other}%, 비오픈 액세스 {closed}%',
    oaInDoaj: '오픈 액세스, DOAJ 등재',
    oaNotDoaj: '오픈 액세스, DOAJ 미등재',
    notOa: '비오픈 액세스',
  },
  nav: {
    primary: {
      journals: {
        label: '학술지',
        intro: '학술지 레코드, 출판사 및 주제 분류.',
        columns: {
          browse: {
            title: '둘러보기',
            links: {
              browseJournals: { label: '학술지 둘러보기', description: '주제 분야별 전체 색인 학술지' },
              subjectCategories: { label: '주제 분야', description: 'PSC 주제 분류' },
              coreCollection: { label: '핵심 컬렉션', description: '편집 평가를 거쳐 인증된 학술지' },
              openAccessDirectory: { label: '오픈 액세스 디렉터리', description: '주제별 오픈 액세스 학술지' },
            },
          },
          organizations: {
            title: '기관',
            links: {
              publishers: { label: '출판사', description: '출판사와 소속 학술지' },
              institutions: { label: '연구 기관', description: 'ROR에 등록된 연구 기관' },
            },
          },
        },
      },
      publications: {
        label: '문헌',
        intro: '네 곳의 개방형 등록기관을 아우르는 문헌 검색과 인용 도구.',
        columns: {
          search: {
            title: '검색',
            links: {
              searchPublications: { label: '문헌 검색', description: '제목, 저자, 키워드 또는 DOI로 검색' },
              researchWorkspace: { label: '연구 작업 공간', description: '브라우저에 보관되는 저장 문헌과 메모' },
            },
          },
          citations: {
            title: '인용',
            links: {
              citationGenerator: { label: '인용 생성기', description: 'PSG, APA, MLA 및 Chicago 참고문헌' },
              pSGCitationFormat: { label: 'PSG 인용 형식', description: 'PSG 저자-연도 인용 표준' },
            },
          },
        },
      },
      rankings: {
        label: '순위',
        intro: '주제 분야별 학술지 순위와 산정 방법.',
        columns: {
          results: {
            title: '결과',
            links: {
              citationRankings: { label: '인용 순위', description: 'PNCI 순위, 사분위 및 POSI Zone' },
              allCategories: { label: '전체 분야', description: '순위가 있는 모든 학술지와 분야 내 순위' },
            },
          },
          method: {
            title: '방법',
            links: {
              methodology: { label: '평가 방법론', description: 'PQF, AJR, 인용 지표 및 순위 산정 방법' },
              grades: { label: '등급 및 지표', description: '각 등급의 척도와 의미' },
            },
          },
        },
      },
      certification: {
        label: '인증',
        intro: '저자를 위한 증명서, 학술지를 위한 평가와 마크.',
        columns: {
          authors: {
            title: '저자용',
            links: {
              certificateOfIndexing: { label: '색인 증명서', description: '색인된 문헌의 저자 대상' },
              verifyACertificate: { label: '증명서 검증', description: '증명서 번호 확인' },
            },
          },
          journals: {
            title: '학술지용',
            links: {
              journalCertification: { label: '학술지 인증', description: '핵심 컬렉션 신청' },
              zoneCertificate: { label: 'Zone 증명서', description: '학술지의 공식 POSI Zone' },
              logosAndJournalMarks: { label: '로고 및 학술지 마크', description: '학술지 웹사이트용 POSI 마크' },
            },
          },
        },
      },
      about: {
        label: '소개',
        intro: '발행 기관, 문서, 공개 데이터 및 정책.',
        columns: {
          posi: {
            title: 'POSI',
            links: {
              aboutPOSI: { label: 'POSI 소개', description: '발행 기관, 수록 범위 및 독립성' },
              news: { label: '소식', description: '업데이트 및 수록 변경 사항' },
              contact: { label: '문의', description: '정정, 인증 및 데이터 문의' },
            },
          },
          resources: {
            title: '자료',
            links: {
              documentation: { label: '문서', description: '데이터 출처, 스키마 및 출처 추적' },
              dataDownloads: { label: '데이터 다운로드', description: 'CC BY 4.0으로 공개된 파일' },
              dataTransparency: { label: '데이터 투명성', description: '출처, 데이터 범위, 버전 및 알려진 한계' },
              editorialPolicy: { label: '편집 정책', description: '색인, 인증 및 수록 변경' },
              status: { label: '서비스 상태', description: '사이트와 데이터 출처의 가용성' },
            },
          },
        },
      },
    },
    utility: {
      editorialPolicy: '편집 정책',
      methodology: '평가 방법론',
      documentation: '문서',
      contact: '문의',
    },
    footer: {
      search: {
        title: '검색',
        links: {
          publications: '문헌',
          journals: '학술지',
          publishers: '출판사',
          subjectCategories: '주제 분야',
          citationRankings: '인용 순위',
        },
      },
      services: {
        title: '서비스',
        links: {
          certificateOfIndexing: '색인 증명서',
          verifyACertificate: '증명서 검증',
          journalCertification: '학술지 인증',
          citationGenerator: '인용 생성기',
          dataDownloads: '데이터 다운로드',
        },
      },
      about: {
        title: '소개',
        links: {
          aboutPOSI: 'POSI 소개',
          methodology: '평가 방법론',
          news: '소식',
          status: '서비스 상태',
          contact: '문의',
        },
      },
      policies: {
        title: '정책',
        links: {
          editorialPolicy: '편집 정책',
          responsibleUse: '책임 있는 이용',
          conflictOfInterest: '이해 상충',
          termsOfUse: '이용 약관',
          privacyPolicy: '개인정보 처리방침',
        },
      },
    },
  },
  docs: {
    about: {
      title: '소개',
      blurb: 'POSI의 발행 기관, 수록 범위 및 연락처.',
      links: {
        aboutPOSI: 'POSI 소개',
        news: '소식',
        contact: '문의',
      },
    },
    policies: {
      title: '정책',
      blurb: '색인, 인증, 수록 변경 및 적절한 이용.',
      links: {
        editorialPolicy: '편집 정책',
        responsibleUse: '책임 있는 이용',
        conflictOfInterest: '이해 상충',
      },
    },
    methodology: {
      title: '평가 방법론',
      blurb: '평가 체계: PQF, AJR, 인용 지표 및 인용 순위.',
      links: {
        methodology: '평가 방법론',
        howToReadPOSIGrades: 'POSI 등급 읽는 법',
        pQFCoreCollectionEligibility: 'PQF: 핵심 컬렉션 등재 자격',
        aJRRatings: 'AJR 등급',
        aJRE: 'AJR-E',
        aJRM: 'AJR-M',
        citationIndicators: '인용 지표',
        certificates: '증명서',
        pSGCitationFormat: 'PSG 인용 형식',
      },
    },
    data: {
      title: '데이터',
      blurb: '출처, 레코드 필드, 출처 추적 및 다운로드.',
      links: {
        documentationHome: '문서 홈',
        dataSourcesAndAccess: '데이터 출처 및 이용',
        recordSchema: '레코드 스키마',
        provenanceAndVerification: '출처 추적 및 검증',
        dataTransparency: '데이터 투명성',
        globalBenchmark: '글로벌 벤치마크 모집단',
      },
    },
    legal: {
      title: '법적 고지',
      blurb: '이용 약관 및 개인정보 처리방침.',
      links: { termsOfUse: '이용 약관', privacyPolicy: '개인정보 처리방침' },
    },
  },
}
