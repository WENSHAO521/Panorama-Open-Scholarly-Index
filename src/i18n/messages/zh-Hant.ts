// 繁體中文介面文字(用詞依臺灣學術界習慣)。鍵與 en.ts 一一對應(類型為 `Messages`,漏鍵或多鍵 `npm run typecheck` 即失敗)。
// 依公告 *Plan: a multilingual POSI interface*:機構與產品名稱、POSI-J 編號、ISSN、期刊與出版商名稱,以及評價術語
// (PQF、AJR、PNCI、PCS、C-Q1 至 C-Q4、POSI Zone)和 PSG 引文格式名稱保留英文,不在此翻譯。
// 術語對照:journal 期刊;publication 文獻;Core Collection 核心合集;open access 開放取用;subject category 學科類別;
// citation 引文/被引;peer review 同儕審查;publisher 出版商;certificate of indexing 收錄證書。
// 譯文與英文原文不一致時,以英文頁面為準。
import type { Messages } from '../index.ts'

export const zhHant: Messages = {
  common: { skipToContent: '跳至正文', documentation: '文件' },
  header: {
    assistant: 'AI 檢索助手',
    orgName: 'Panorama Scholarly Group Ltd.',
    brand: 'Panorama Open Scholarly Index',
    brandShort: 'POSI',
    homeLabel: 'POSI 首頁',
    searchLabel: '檢索文獻',
    searchPlaceholder: '檢索文獻或貼上 DOI',
    menuOpen: '開啟選單',
    menuClose: '關閉選單',
    colourScheme: '配色方案',
    language: '語言',
    theme: { light: '淺色', dark: '深色' },
    navUtility: '輔助導覽',
    navPrimary: '主導覽',
    navMobile: '行動版導覽',
  },
  footer: {
    blurb: 'Panorama Open Scholarly Index（POSI）是由 Panorama Scholarly Group Ltd. 出版的引文索引、期刊排名體系與開放取用期刊目錄。',
    copyrightLead: 'Panorama Scholarly Group Ltd. POSI 資料採用',
    licenceName: 'CC BY 4.0',
    copyrightTail: ' 授權條款發布。第三方後設資料仍適用其原有授權。',
    independence: 'POSI 獨立於 Web of Science、Scopus 與 DOAJ。',
  },
  notFound: {
    title: '頁面不存在',
    body: '所請求的頁面不存在或已遷移。請使用檢索功能，或查閱文件。',
    searchPublications: '檢索文獻',
    browseSources: '瀏覽期刊',
  },
  search: {
    scopeLabel: '檢索範圍',
    submit: '檢索',
    submitScope: { sources: '檢索期刊', publications: '檢索文獻', publishers: '瀏覽出版商' },
    loading: '載入中',
    worksFallback: '3 億餘',
    scopes: {
      sources: { label: '期刊', placeholder: '期刊名稱或 ISSN', example: '0028-0836' },
      publications: { label: '文獻', placeholder: '題名、作者、關鍵詞或 DOI', example: '開放同儕審查' },
      publishers: { label: '出版商', placeholder: '出版商名稱', example: 'Elsevier' },
    },
  },
  home: {
    metaTitle: 'Panorama Open Scholarly Index（POSI）',
    metaDescription: 'Panorama Open Scholarly Index（POSI）由 Panorama Scholarly Group Ltd. 出版，提供文獻檢索、期刊記錄、期刊引文排名與收錄證書服務。',
    title: '開放的學術期刊索引',
    lead: 'POSI 收錄 {journals} 種期刊，對核心合集期刊進行評級，並可同時檢索四個開放登記機構的文獻。',
    partners: {
      title: '出版方與合作伙伴',
      publisher: 'POSI 出版方',
      partner: '出版合作伙伴',
      note: 'Panorama Scholarly Group 及其出版合作伙伴出版的期刊，與其他所有期刊適用同一套公開的評價標準。',
      coi: '利益衝突聲明',
    },
    // 首屏中繪製的檢索視窗。
    window: { label: 'POSI 期刊檢索結果，列明 PQF 得分與 AJR 評級', query: 'social', results: '{n} 種核心合集期刊' },
    publications: {
      title: '四個登記機構的文獻檢索',
      body: '每次檢索同時查詢 OpenAlex、Crossref、DataCite 與 Zenodo，重複記錄自動合併；輸入 DOI 可直接開啟相應文獻。',
      cta: '檢索文獻',
      count: '{n} 篇文獻',
      diagram: 'OpenAlex、Crossref、DataCite 與 Zenodo 的記錄由 POSI 合並為一份結果清單。',
      sources: { openalex: '文獻', crossref: 'DOI', datacite: '資料集', zenodo: '存檔' },
      merge: 'POSI', list: '一份清單', listMeta: '已去重',
    },
    records: {
      title: '核心合集期刊均有評級記錄',
      body: '記錄頁列明 PQF 總分及其六項因子、AJR 評級，以及開放取用狀態與授權條款。',
      method: '檢視評價方法',
      rankingPending: '首版引文排名正在編制中。',
      list: '核心合集', all: '全部 {n} 種', pqf: 'PQF', ajr: 'AJR', of: '滿分 100', open: '開啟期刊記錄',
      factors: ['透明度', '後設資料品質', '編輯治理', '可發現性', '引文可見度', '研究誠信'],
      facts: { articles: '文獻數', access: '取用方式', licence: '授權條款', country: '國家或地區' }, openAccess: '開放取用',
    },
    statement: {
      label: '評價原則',
      before: 'POSI 各項評級所依據的標準均完整公開，每項等級的依據列於期刊記錄之中；出版方自有的期刊同樣適用',
      strong: '同一套標準', after: '。',
      layers: [
        { name: 'PQF', body: '決定期刊能否進入核心合集，以 0 至 100 分的得分和資格狀態發布。' },
        { name: 'AJR', body: '評定核心合集期刊的生命週期與出版發展狀況，等級為 A+ 至 D。' },
        { name: '引文排名', body: '依據按學科標準化的引文指標 PNCI，在同一學科類別內對期刊排名。' },
      ],
    },
    tools: {
      title: '面向作者與期刊的服務',
      cite: { title: '引文生成器', body: '將 DOI 或 ISBN 轉換為 PSG、APA、MLA 或 Chicago 格式，並可匯出 RIS 與 BibTeX。', cta: '開啟引文生成器' },
      certificate: { title: '收錄證書', body: '已收錄文獻的作者可申請證書，任何人均可憑證書編號核驗。', cta: '申請收錄證書', verify: '驗證證書', heading: 'Certificate of Indexing', line: 'Core Collection journal' },
      certification: { title: '期刊認證', body: '期刊可申請進入核心合集，並獲得供其網站使用的 POSI 官方徽章。', cta: '申請期刊認證', steps: ['申請', '評估', '核心合集'] },
    },
    rankings: {
      title: '{year} 年期刊引文排名',
      allCategories: '全部類別',
      intro: '期刊在其 PSC 學科類別內按 PNCI 排名。',
      introSnapshot: '期刊在其 PSC 學科類別內按 PNCI 排名，資料快照：{date}。',
      pendingTitle: '首版引文排名正在編制中。',
      pendingBody: '排名將於下一資料週期依據篇級引文資料計算。在此期間，期刊記錄頁展示其等級、指標及補充引文資料。',
      howRankingsWork: '排名方法',
      colCategory: '類別',
      colRanked: '排名期刊數',
      colHighest: 'PNCI 最高的期刊',
      colPnci: 'PNCI',
    },
    services: {
      title: '服務',
      forAuthors: '面向作者',
      forJournals: '面向期刊',
      items: {
        certificate: { label: '收錄證書', note: '向已收錄文獻的作者出具' },
        verify: { label: '證書驗證', note: '按證書編號核驗' },
        psgFormat: { label: 'PSG 引文格式', note: 'PSG 著者-出版年制引文標準' },
        certification: { label: '期刊認證', note: '申請進入核心合集' },
        logos: { label: '標誌與期刊徽章', note: '供期刊網站使用的 POSI 官方徽章' },
        datasets: { label: '資料下載', note: '期刊目錄、排名與記錄' },
      },
    },
    news: { title: '新聞動態', all: '全部動態' },
    policyNote: 'POSI 收錄在 Crossref 註冊或由 OpenAlex 描述的全部期刊；期刊僅可透過認證進入核心合集。排名的評價對象為期刊，不構成對研究人員個人的評價。',
    editorialPolicy: '編輯政策',
    responsibleUse: '負責任使用',
  },
  glance: {
    title: '索引概覽',
    allSubjects: '全部學科類別',
    intro: '已分類期刊共 {n} 種，按學科展示。色塊面積代表該類別的收錄期刊數，點擊可瀏覽該類別。',
    domains: '學科大類',
    cellTitle: '{name}（{domain}）：{n} 種期刊',
    cellLabel: '{name}：{n} 種期刊',
    barTitle: '{label}：{n} 種期刊',
    mapTitle: '期刊出版地分佈',
    mapLabel: '收錄期刊按國家和地區分佈的世界地圖',
    mapCoverage: '覆蓋 {total} 個國家和地區中的 {n} 個',
    mapLegend: '各國家和地區的期刊數',
    mapNone: '無',
    mapSmall: '面積較小的國家或地區',
    mapZoom: '地圖縮放',
    zoomIn: '放大',
    zoomOut: '縮小',
    zoomReset: '還原',
    tipJournals: '{n} 種期刊',
    tipNone: '暫無收錄期刊',
    largestPublishers: '期刊數量最多的出版商',
    allPublishers: '全部出版商',
    openAccess: '開放取用',
    browse: '瀏覽',
    oaShare: '的收錄期刊為開放取用期刊；{doaj}% 被 DOAJ 收錄。',
    oaShareOnly: '的收錄期刊為開放取用期刊。',
    oaOpen: '開放取用',
    oaBarOnly: '開放取用 {oa}%，非開放取用 {closed}%',
    oaBar: 'DOAJ 收錄 {doaj}%，其他開放取用 {other}%，非開放取用 {closed}%',
    oaInDoaj: '開放取用，DOAJ 收錄',
    oaNotDoaj: '開放取用，未被 DOAJ 收錄',
    notOa: '非開放取用',
  },
  nav: {
    primary: {
      journals: {
        label: '期刊',
        intro: '期刊記錄、出版商與學科分類。',
        columns: {
          browse: {
            title: '瀏覽',
            links: {
              browseJournals: { label: '瀏覽期刊', description: '全部收錄期刊，按學科類別瀏覽' },
              subjectCategories: { label: '學科類別', description: 'PSC 學科分類體系' },
              coreCollection: { label: '核心合集', description: '經編輯審查認證的期刊' },
              openAccessDirectory: { label: '開放取用期刊目錄', description: '按學科瀏覽開放取用期刊' },
            },
          },
          organizations: {
            title: '機構與出版商',
            links: {
              publishers: { label: '出版商', description: '出版商及其期刊' },
              institutions: { label: '機構', description: 'ROR 中的研究組織' },
            },
          },
        },
      },
      publications: {
        label: '文獻',
        intro: '跨四個開放登記機構檢索文獻，並提供引文工具。',
        columns: {
          search: {
            title: '檢索',
            links: {
              searchPublications: { label: '檢索文獻', description: '按題名、作者、關鍵詞或 DOI 檢索' },
              researchWorkspace: { label: '研究工作區', description: '儲存的文獻與筆記，僅存於瀏覽器' },
            },
          },
          citations: {
            title: '引文',
            links: {
              citationGenerator: { label: '引文生成器', description: 'PSG、APA、MLA 與 Chicago 格式' },
              pSGCitationFormat: { label: 'PSG 引文格式', description: 'PSG 著者-出版年引文標準' },
            },
          },
        },
      },
      rankings: {
        label: '排名',
        intro: '期刊在各學科類別內的排名及其方法。',
        columns: {
          results: {
            title: '排名結果',
            links: {
              citationRankings: { label: '引文排名', description: 'PNCI 排名、引文分區與 POSI Zone' },
              allCategories: { label: '全部類別', description: '所有參與排名的期刊及其類別內名次' },
            },
          },
          method: {
            title: '評價方法',
            links: {
              methodology: { label: '評價方法', description: 'PQF、AJR、引文指標與排名方法' },
              grades: { label: '等級與指標', description: '各項等級的劃分與含義' },
            },
          },
        },
      },
      certification: {
        label: '認證',
        intro: '面向作者的證書，以及面向期刊的評估與徽章。',
        columns: {
          authors: {
            title: '面向作者',
            links: {
              certificateOfIndexing: { label: '收錄證書', description: '面向已收錄文獻的作者' },
              verifyACertificate: { label: '證書驗證', description: '核驗證書編號' },
            },
          },
          journals: {
            title: '面向期刊',
            links: {
              journalCertification: { label: '期刊認證', description: '申請進入核心合集' },
              zoneCertificate: { label: 'POSI Zone 證書', description: '期刊的官方 POSI Zone' },
              logosAndJournalMarks: { label: '標誌與期刊徽章', description: '供期刊網站使用的 POSI 徽章' },
            },
          },
        },
      },
      about: {
        label: '關於',
        intro: '出版方、文件、開放資料與政策。',
        columns: {
          posi: {
            title: 'POSI',
            links: {
              aboutPOSI: { label: '關於 POSI', description: '出版方、收錄範圍與獨立性' },
              news: { label: '新聞動態', description: '更新與收錄範圍調整' },
              contact: { label: '聯絡我們', description: '更正、認證與資料諮詢' },
            },
          },
          resources: {
            title: '資源',
            links: {
              documentation: { label: '文件', description: '資料來源、資料結構與資料溯源' },
              dataDownloads: { label: '資料下載', description: '以 CC BY 4.0 開放的資料檔案' },
              dataTransparency: { label: '資料透明度', description: '資料來源、涵蓋情況、版本與已知侷限' },
              editorialPolicy: { label: '編輯政策', description: '收錄、認證與收錄範圍調整' },
              status: { label: '服務狀態', description: '網站及其資料來源的可用情況' },
            },
          },
        },
      },
    },
    utility: {
      editorialPolicy: '編輯政策',
      methodology: '評價方法',
      documentation: '文件',
      contact: '聯絡我們',
    },
    footer: {
      search: {
        title: '檢索',
        links: {
          publications: '文獻',
          journals: '期刊',
          publishers: '出版商',
          subjectCategories: '學科類別',
          citationRankings: '引文排名',
        },
      },
      services: {
        title: '服務',
        links: {
          certificateOfIndexing: '收錄證書',
          verifyACertificate: '證書驗證',
          journalCertification: '期刊認證',
          citationGenerator: '引文生成器',
          dataDownloads: '資料下載',
        },
      },
      about: {
        title: '關於',
        links: {
          aboutPOSI: '關於 POSI',
          methodology: '評價方法',
          news: '新聞動態',
          status: '服務狀態',
          contact: '聯絡我們',
        },
      },
      policies: {
        title: '政策',
        links: {
          editorialPolicy: '編輯政策',
          responsibleUse: '負責任使用',
          conflictOfInterest: '利益衝突',
          termsOfUse: '使用條款',
          privacyPolicy: '隱私權政策',
        },
      },
    },
  },
  docs: {
    about: {
      title: '關於',
      blurb: 'POSI 的出版方、收錄範圍與聯絡方式。',
      links: {
        aboutPOSI: '關於 POSI',
        news: '新聞動態',
        contact: '聯絡我們',
      },
    },
    policies: {
      title: '政策',
      blurb: '收錄、認證、收錄範圍調整與合理使用。',
      links: {
        editorialPolicy: '編輯政策',
        responsibleUse: '負責任使用',
        conflictOfInterest: '利益衝突',
      },
    },
    methodology: {
      title: '評價方法',
      blurb: '評價體系：PQF、AJR、引文指標與引文排名。',
      links: {
        methodology: '評價方法',
        howToReadPOSIGrades: '如何解讀 POSI 等級',
        pQFCoreCollectionEligibility: 'PQF：核心合集准入條件',
        aJRRatings: 'AJR 評級',
        aJRE: 'AJR-E',
        aJRM: 'AJR-M',
        citationIndicators: '引文指標',
        certificates: '證書',
        pSGCitationFormat: 'PSG 引文格式',
      },
    },
    data: {
      title: '資料',
      blurb: '資料來源、記錄欄位、資料溯源與下載。',
      links: {
        documentationHome: '文件首頁',
        dataSourcesAndAccess: '資料來源與取得',
        recordSchema: '記錄結構',
        provenanceAndVerification: '資料溯源與核驗',
        dataTransparency: '資料透明度',
        globalBenchmark: '全球基準期刊群',
      },
    },
    legal: {
      title: '法律資訊',
      blurb: '使用條款與隱私權政策。',
      links: { termsOfUse: '使用條款', privacyPolicy: '隱私權政策' },
    },
  },
}
