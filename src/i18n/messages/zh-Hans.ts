// 简体中文界面文字。键与 en.ts 一一对应(类型为 `Messages`,漏键或多键 `npm run typecheck` 即失败)。
// 依公告 *Plan: a multilingual POSI interface*:机构与产品名称、POSI-J 编号、ISSN、期刊与出版商名称,以及评价术语
// (PQF、AJR、PNCI、PCS、C-Q1 至 C-Q4、POSI Zone)和 PSG 引文格式名称保留英文,不在此翻译。
// 术语对照:journal 期刊;publication 文献;Core Collection 核心合集;open access 开放获取;subject category 学科类别;
// citation 引文/被引;peer review 同行评审;publisher 出版商;certificate of indexing 收录证书。
// 译文与英文原文不一致时,以英文页面为准。
import type { Messages } from '../index.ts'

export const zhHans: Messages = {
  common: { skipToContent: '跳至正文', documentation: '文档' },
  header: {
    assistant: 'AI 检索助手',
    orgName: 'Panorama Scholarly Group Ltd.',
    brand: 'Panorama Open Scholarly Index',
    brandShort: 'POSI',
    homeLabel: 'POSI 首页',
    searchLabel: '检索文献',
    searchPlaceholder: '检索文献或粘贴 DOI',
    menuOpen: '打开菜单',
    menuClose: '关闭菜单',
    colourScheme: '配色方案',
    language: '语言',
    theme: { light: '浅色', dark: '深色' },
    navUtility: '辅助导航',
    navPrimary: '主导航',
    navMobile: '移动端导航',
  },
  footer: {
    blurb: 'Panorama Open Scholarly Index（POSI）是由 Panorama Scholarly Group Ltd. 出版的引文索引、期刊排名体系与开放获取期刊目录。',
    copyrightLead: 'Panorama Scholarly Group Ltd. POSI 数据采用',
    licenceName: 'CC BY 4.0',
    copyrightTail: ' 许可协议发布。第三方元数据仍适用其原有许可。',
    independence: 'POSI 独立于 Web of Science、Scopus 与 DOAJ。',
  },
  notFound: {
    title: '页面不存在',
    body: '所请求的页面不存在或已迁移。请使用检索功能，或查阅文档。',
    searchPublications: '检索文献',
    browseSources: '浏览期刊',
  },
  search: {
    scopeLabel: '检索范围',
    submit: '检索',
    submitScope: { sources: '检索期刊', publications: '检索文献', publishers: '浏览出版商' },
    loading: '加载中',
    worksFallback: '3 亿余',
    scopes: {
      sources: { label: '期刊', placeholder: '期刊名称或 ISSN', example: '0028-0836' },
      publications: { label: '文献', placeholder: '题名、作者、关键词或 DOI', example: '开放同行评审' },
      publishers: { label: '出版商', placeholder: '出版商名称', example: 'Elsevier' },
    },
  },
  home: {
    metaTitle: 'Panorama Open Scholarly Index（POSI）',
    metaDescription: 'Panorama Open Scholarly Index（POSI）由 Panorama Scholarly Group Ltd. 出版，提供文献检索、期刊记录、期刊引文排名与收录证书服务。',
    title: '开放的学术期刊索引',
    lead: 'POSI 收录 {journals} 种期刊，对核心合集期刊进行评级，并可同时检索四个开放登记机构的文献。',
    partners: {
      title: '出版方与合作伙伴',
      publisher: 'POSI 出版方',
      partner: '出版合作伙伴',
      note: 'Panorama Scholarly Group 及其出版合作伙伴出版的期刊，与其他所有期刊适用同一套公开的评价标准。',
      coi: '利益冲突声明',
    },
    // 首屏中绘制的检索窗口。
    window: { label: 'POSI 期刊检索结果，列明 PQF 得分与 AJR 评级', query: 'social', results: '{n} 种核心合集期刊' },
    publications: {
      title: '四个登记机构的文献检索',
      body: '每次检索同时查询 OpenAlex、Crossref、DataCite 与 Zenodo，重复记录自动合并；输入 DOI 可直接打开相应文献。',
      cta: '检索文献',
      count: '{n} 篇文献',
      diagram: 'OpenAlex、Crossref、DataCite 与 Zenodo 的记录由 POSI 合并为一份结果列表。',
      sources: { openalex: '文献', crossref: 'DOI', datacite: '数据集', zenodo: '存档' },
      merge: 'POSI', list: '一份列表', listMeta: '已去重',
    },
    records: {
      title: '核心合集期刊均有评级记录',
      body: '记录页列明 PQF 总分及其六项因子、AJR 评级，以及开放获取状态与许可条款。',
      method: '查看评价方法',
      rankingPending: '首版引文排名正在编制中。',
      list: '核心合集', all: '全部 {n} 种', pqf: 'PQF', ajr: 'AJR', of: '满分 100', open: '打开期刊记录',
      factors: ['透明度', '元数据质量', '编辑治理', '可发现性', '引文可见度', '研究诚信'],
      facts: { articles: '文献数', access: '获取方式', licence: '许可协议', country: '国家或地区' }, openAccess: '开放获取',
    },
    statement: {
      label: '评价原则',
      before: 'POSI 各项评级所依据的标准均完整公开，每项等级的依据列于期刊记录之中；出版方自有的期刊同样适用',
      strong: '同一套标准', after: '。',
      layers: [
        { name: 'PQF', body: '决定期刊能否进入核心合集，以 0 至 100 分的得分和资格状态发布。' },
        { name: 'AJR', body: '评定核心合集期刊的生命周期与出版发展状况，等级为 A+ 至 D。' },
        { name: '引文排名', body: '依据按学科标准化的引文指标 PNCI，在同一学科类别内对期刊排名。' },
      ],
    },
    tools: {
      title: '面向作者与期刊的服务',
      cite: { title: '引文生成器', body: '将 DOI 或 ISBN 转换为 PSG、APA、MLA 或 Chicago 格式，并可导出 RIS 与 BibTeX。', cta: '打开引文生成器' },
      certificate: { title: '收录证书', body: '已收录文献的作者可申请证书，任何人均可凭证书编号核验。', cta: '申请收录证书', verify: '验证证书', heading: 'Certificate of Indexing', line: 'Core Collection journal' },
      certification: { title: '期刊认证', body: '期刊可申请进入核心合集，并获得供其网站使用的 POSI 官方徽标。', cta: '申请期刊认证', steps: ['申请', '评估', '核心合集'] },
    },
    rankings: {
      title: '{year} 年期刊引文排名',
      allCategories: '全部类别',
      intro: '期刊在其 PSC 学科类别内按 PNCI 排名。',
      introSnapshot: '期刊在其 PSC 学科类别内按 PNCI 排名，数据快照：{date}。',
      pendingTitle: '首版引文排名正在编制中。',
      pendingBody: '排名将于下一数据周期依据篇级引文数据计算。在此期间，期刊记录页展示其等级、指标及补充引文数据。',
      howRankingsWork: '排名方法',
      colCategory: '类别',
      colRanked: '排名期刊数',
      colHighest: 'PNCI 最高的期刊',
      colPnci: 'PNCI',
    },
    services: {
      title: '服务',
      forAuthors: '面向作者',
      forJournals: '面向期刊',
      items: {
        certificate: { label: '收录证书', note: '向已收录文献的作者出具' },
        verify: { label: '证书验证', note: '按证书编号核验' },
        psgFormat: { label: 'PSG 引文格式', note: 'PSG 著者-出版年制引文标准' },
        certification: { label: '期刊认证', note: '申请进入核心合集' },
        logos: { label: '标识与期刊徽标', note: '供期刊网站使用的 POSI 官方徽标' },
        datasets: { label: '数据下载', note: '期刊目录、排名与记录' },
      },
    },
    news: { title: '新闻动态', all: '全部动态' },
    policyNote: 'POSI 收录在 Crossref 注册或由 OpenAlex 描述的全部期刊；期刊仅可通过认证进入核心合集。排名的评价对象为期刊，不构成对研究人员个人的评价。',
    editorialPolicy: '编辑政策',
    responsibleUse: '负责任使用',
  },
  glance: {
    title: '索引概览',
    allSubjects: '全部学科类别',
    intro: '已分类期刊共 {n} 种，按学科展示。色块面积代表该类别的收录期刊数，点击可浏览该类别。',
    domains: '学科大类',
    cellTitle: '{name}（{domain}）：{n} 种期刊',
    cellLabel: '{name}：{n} 种期刊',
    barTitle: '{label}：{n} 种期刊',
    mapTitle: '期刊出版地分布',
    mapLabel: '收录期刊按国家和地区分布的世界地图',
    mapCoverage: '覆盖 {total} 个国家和地区中的 {n} 个',
    mapLegend: '各国家和地区的期刊数',
    mapNone: '无',
    mapSmall: '面积较小的国家或地区',
    mapZoom: '地图缩放',
    zoomIn: '放大',
    zoomOut: '缩小',
    zoomReset: '还原',
    tipJournals: '{n} 种期刊',
    tipNone: '暂无收录期刊',
    largestPublishers: '期刊数量最多的出版商',
    allPublishers: '全部出版商',
    openAccess: '开放获取',
    browse: '浏览',
    oaShare: '的收录期刊为开放获取期刊；{doaj}% 被 DOAJ 收录。',
    oaShareOnly: '的收录期刊为开放获取期刊。',
    oaOpen: '开放获取',
    oaBarOnly: '开放获取 {oa}%，非开放获取 {closed}%',
    oaBar: 'DOAJ 收录 {doaj}%，其他开放获取 {other}%，非开放获取 {closed}%',
    oaInDoaj: '开放获取，DOAJ 收录',
    oaNotDoaj: '开放获取，未被 DOAJ 收录',
    notOa: '非开放获取',
  },
  nav: {
    primary: {
      journals: {
        label: '期刊',
        intro: '期刊记录、出版商与学科分类。',
        columns: {
          browse: {
            title: '浏览',
            links: {
              browseJournals: { label: '浏览期刊', description: '全部收录期刊，按学科类别浏览' },
              subjectCategories: { label: '学科类别', description: 'PSC 学科分类体系' },
              coreCollection: { label: '核心合集', description: '经编辑评审认证的期刊' },
              openAccessDirectory: { label: '开放获取期刊目录', description: '按学科浏览开放获取期刊' },
            },
          },
          organizations: {
            title: '机构与出版商',
            links: {
              publishers: { label: '出版商', description: '出版商及其期刊' },
              institutions: { label: '机构', description: 'ROR 中的研究组织' },
            },
          },
        },
      },
      publications: {
        label: '文献',
        intro: '跨四个开放登记机构检索文献，并提供引文工具。',
        columns: {
          search: {
            title: '检索',
            links: {
              searchPublications: { label: '检索文献', description: '按题名、作者、关键词或 DOI 检索' },
              researchWorkspace: { label: '研究工作区', description: '保存的文献与笔记，仅存于浏览器' },
            },
          },
          citations: {
            title: '引文',
            links: {
              citationGenerator: { label: '引文生成器', description: 'PSG、APA、MLA 与 Chicago 格式' },
              pSGCitationFormat: { label: 'PSG 引文格式', description: 'PSG 著者-出版年引文标准' },
            },
          },
        },
      },
      rankings: {
        label: '排名',
        intro: '期刊在各学科类别内的排名及其方法。',
        columns: {
          results: {
            title: '排名结果',
            links: {
              citationRankings: { label: '引文排名', description: 'PNCI 排名、引文分区与 POSI Zone' },
              allCategories: { label: '全部类别', description: '所有参与排名的期刊及其类别内名次' },
            },
          },
          method: {
            title: '评价方法',
            links: {
              methodology: { label: '评价方法', description: 'PQF、AJR、引文指标与排名方法' },
              grades: { label: '等级与指标', description: '各项等级的划分与含义' },
            },
          },
        },
      },
      certification: {
        label: '认证',
        intro: '面向作者的证书，以及面向期刊的评估与徽标。',
        columns: {
          authors: {
            title: '面向作者',
            links: {
              certificateOfIndexing: { label: '收录证书', description: '面向已收录文献的作者' },
              verifyACertificate: { label: '证书验证', description: '核验证书编号' },
            },
          },
          journals: {
            title: '面向期刊',
            links: {
              journalCertification: { label: '期刊认证', description: '申请进入核心合集' },
              zoneCertificate: { label: 'POSI Zone 证书', description: '期刊的官方 POSI Zone' },
              logosAndJournalMarks: { label: '标识与期刊徽标', description: '供期刊网站使用的 POSI 徽标' },
            },
          },
        },
      },
      about: {
        label: '关于',
        intro: '出版方、文档、开放数据与政策。',
        columns: {
          posi: {
            title: 'POSI',
            links: {
              aboutPOSI: { label: '关于 POSI', description: '出版方、收录范围与独立性' },
              news: { label: '新闻动态', description: '更新与收录范围调整' },
              contact: { label: '联系我们', description: '更正、认证与数据咨询' },
            },
          },
          resources: {
            title: '资源',
            links: {
              documentation: { label: '文档', description: '数据来源、数据结构与数据溯源' },
              dataDownloads: { label: '数据下载', description: '以 CC BY 4.0 开放的数据文件' },
              dataTransparency: { label: '数据透明度', description: '数据来源、覆盖情况、版本与已知局限' },
              editorialPolicy: { label: '编辑政策', description: '收录、认证与收录范围调整' },
              status: { label: '服务状态', description: '网站及其数据来源的可用情况' },
            },
          },
        },
      },
    },
    utility: {
      editorialPolicy: '编辑政策',
      methodology: '评价方法',
      documentation: '文档',
      contact: '联系我们',
    },
    footer: {
      search: {
        title: '检索',
        links: {
          publications: '文献',
          journals: '期刊',
          publishers: '出版商',
          subjectCategories: '学科类别',
          citationRankings: '引文排名',
        },
      },
      services: {
        title: '服务',
        links: {
          certificateOfIndexing: '收录证书',
          verifyACertificate: '证书验证',
          journalCertification: '期刊认证',
          citationGenerator: '引文生成器',
          dataDownloads: '数据下载',
        },
      },
      about: {
        title: '关于',
        links: {
          aboutPOSI: '关于 POSI',
          methodology: '评价方法',
          news: '新闻动态',
          status: '服务状态',
          contact: '联系我们',
        },
      },
      policies: {
        title: '政策',
        links: {
          editorialPolicy: '编辑政策',
          responsibleUse: '负责任使用',
          conflictOfInterest: '利益冲突',
          termsOfUse: '使用条款',
          privacyPolicy: '隐私政策',
        },
      },
    },
  },
  docs: {
    about: {
      title: '关于',
      blurb: 'POSI 的出版方、收录范围与联系方式。',
      links: {
        aboutPOSI: '关于 POSI',
        news: '新闻动态',
        contact: '联系我们',
      },
    },
    policies: {
      title: '政策',
      blurb: '收录、认证、收录范围调整与合理使用。',
      links: {
        editorialPolicy: '编辑政策',
        responsibleUse: '负责任使用',
        conflictOfInterest: '利益冲突',
      },
    },
    methodology: {
      title: '评价方法',
      blurb: '评价体系：PQF、AJR、引文指标与引文排名。',
      links: {
        methodology: '评价方法',
        howToReadPOSIGrades: '如何解读 POSI 等级',
        pQFCoreCollectionEligibility: 'PQF：核心合集准入条件',
        aJRRatings: 'AJR 评级',
        aJRE: 'AJR-E',
        aJRM: 'AJR-M',
        citationIndicators: '引文指标',
        certificates: '证书',
        pSGCitationFormat: 'PSG 引文格式',
      },
    },
    data: {
      title: '数据',
      blurb: '数据来源、记录字段、数据溯源与下载。',
      links: {
        documentationHome: '文档首页',
        dataSourcesAndAccess: '数据来源与获取',
        recordSchema: '记录结构',
        provenanceAndVerification: '数据溯源与核验',
        dataTransparency: '数据透明度',
        globalBenchmark: '全球基准期刊群',
      },
    },
    legal: {
      title: '法律信息',
      blurb: '使用条款与隐私政策。',
      links: { termsOfUse: '使用条款', privacyPolicy: '隐私政策' },
    },
  },
}
