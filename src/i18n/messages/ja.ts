// Japanese interface text, typed against en.ts. Where it differs from the English page, the English page prevails.
import type { Messages } from '../index.ts'

export const ja: Messages = {
  common: { skipToContent: '本文へ移動', documentation: 'ドキュメント' },
  header: {
    assistant: 'AI 検索アシスタント',
    orgName: 'Panorama Scholarly Group Ltd.',
    brand: 'Panorama Open Scholarly Index',
    brandShort: 'POSI',
    homeLabel: 'POSI ホーム',
    searchLabel: '文献を検索',
    searchPlaceholder: '検索語または DOI を入力',
    menuOpen: 'メニューを開く',
    menuClose: 'メニューを閉じる',
    colourScheme: '配色',
    language: '言語',
    theme: { light: 'ライト', dark: 'ダーク' },
    navUtility: '補助',
    navPrimary: 'メイン',
    navMobile: 'モバイル',
  },
  footer: {
    blurb: 'Panorama Open Scholarly Index（POSI）は、Panorama Scholarly Group Ltd. が発行する引用索引、学術誌ランキングおよびオープンアクセス誌ディレクトリです。',
    copyrightLead: 'Panorama Scholarly Group Ltd. POSI データのライセンス：',
    licenceName: 'CC BY 4.0',
    copyrightTail: '。第三者のメタデータには元のライセンスが適用されます。',
    independence: 'POSI は Web of Science、Scopus および DOAJ から独立しています。',
  },
  notFound: {
    title: 'ページが見つかりません',
    body: '指定されたページは存在しないか、移動しました。検索機能またはドキュメントをご利用ください。',
    searchPublications: '文献を検索',
    browseSources: '学術誌を閲覧',
  },
  // The search box on the home page (client component).
  search: {
    scopeLabel: '検索対象',
    submit: '検索',
    submitScope: { sources: '学術誌を検索', publications: '文献を検索', publishers: '出版社を閲覧' },
    loading: '読み込み中',
    worksFallback: '3 億件以上',
    scopes: {
      sources: { label: '学術誌', placeholder: '誌名または ISSN', example: '0028-0836' },
      publications: { label: '文献', placeholder: '標題、著者、キーワードまたは DOI', example: 'open peer review' },
      publishers: { label: '出版社', placeholder: '出版社名', example: 'Elsevier' },
    },
  },
  // The home page. Placeholders in braces are filled in by the page.
  home: {
    metaTitle: 'Panorama Open Scholarly Index（POSI）',
    metaDescription: 'Panorama Scholarly Group Ltd. が発行する Panorama Open Scholarly Index（POSI）は、文献検索、学術誌レコード、学術誌引用ランキングおよび収録証明書を提供します。',
    title: '学術誌のためのオープンな索引',
    lead: 'POSI は {journals} 誌を収録し、コアコレクションを評価するとともに、4 つのオープンな登録機関の文献を一括検索します。',
    partners: {
      title: '発行者とパートナー',
      publisher: 'POSI の発行者',
      partner: '出版パートナー',
      note: 'Panorama Scholarly Group および出版パートナーが発行する学術誌は、他のすべての学術誌と同じ公開基準で評価されます。',
      coi: '利益相反の開示',
    },
    // The drawn search window in the first screen.
    window: { label: 'PQF スコアと AJR 評価を示す POSI の学術誌検索結果', query: 'social', results: 'コアコレクション {n} 誌' },
    publications: {
      title: '4 つの登録機関を 1 つの文献索引に',
      body: '検索語は OpenAlex、Crossref、DataCite および Zenodo に送信されます。重複するレコードは統合され、DOI を入力すると該当する文献が直接開きます。',
      cta: '文献を検索',
      count: '文献 {n} 件',
      diagram: 'OpenAlex、Crossref、DataCite および Zenodo のレコードを POSI が 1 つの結果一覧に統合します。',
      sources: { openalex: '著作物', crossref: 'DOI', datacite: 'データセット', zenodo: '寄託物' },
      merge: 'POSI', list: '1 つの一覧', listMeta: '重複排除済み',
    },
    records: {
      title: 'すべてのコア収録誌に評価付きレコード',
      body: 'レコードには、PQF スコアと 6 つの要素、AJR 評価、オープンアクセスおよびライセンス条件が示されます。',
      method: '評価方法を見る',
      rankingPending: '引用ランキングの初版を準備中です。',
      list: 'コアコレクション', all: '全 {n} 誌', pqf: 'PQF', ajr: 'AJR', of: '/ 100', open: '学術誌レコードを開く',
      factors: ['透明性', 'メタデータの品質', '編集ガバナンス', '発見可能性', '引用の可視性', '研究公正'],
      facts: { articles: '論文数', access: 'アクセス', licence: 'ライセンス', country: '国' }, openAccess: 'オープンアクセス',
    },
    statement: {
      label: '評価',
      before: 'POSI の各評価の基準はすべて公開されています。評価の根拠は学術誌レコードに明記され、発行者自身の学術誌にも',
      strong: '同一の基準', after: 'が適用されます。',
      layers: [
        { name: 'PQF', body: 'コアコレクションへの収録資格を判定します。0～100 のスコアとステータスで公開します。' },
        { name: 'AJR', body: 'コア収録誌のライフサイクルと出版の発展度を A+ から D で評価します。' },
        { name: '引用ランキング', body: '分野で正規化した引用指標 PNCI により、主題分野内で学術誌を順位付けします。' },
      ],
    },
    tools: {
      title: '著者と学術誌のためのサービス',
      cite: { title: '引用文献ジェネレーター', body: 'DOI または ISBN から PSG、APA、MLA、Chicago 形式の参考文献を作成し、RIS と BibTeX に書き出せます。', cta: 'ジェネレーターを開く' },
      certificate: { title: '収録証明書', body: '収録文献の著者に、番号で検証できる証明書を発行します。', cta: '証明書を申請', verify: '証明書の検証', heading: 'Certificate of Indexing', line: 'Core Collection journal' },
      certification: { title: '学術誌の認証', body: '学術誌はコアコレクションへの収録を申請し、ウェブサイト用の POSI マークを取得できます。', cta: '認証を申請', steps: ['申請', '評価', 'コアコレクション'] },
    },
    rankings: {
      title: '学術誌引用ランキング {year}',
      allCategories: 'すべての分野',
      intro: 'PSC 主題分野内で PNCI により順位付けした学術誌です。',
      introSnapshot: 'PSC 主題分野内で PNCI により順位付けした学術誌です（スナップショット：{date}）。',
      pendingTitle: '引用ランキングの初版を準備中です。',
      pendingBody: '次のデータサイクルで文献単位の引用データから算出します。それまでの間、学術誌レコードには評価、指標および補足的な引用データを表示します。',
      howRankingsWork: 'ランキングの方法',
      colCategory: '分野',
      colRanked: '順位付き誌数',
      colHighest: 'PNCI 最上位',
      colPnci: 'PNCI',
    },
    services: {
      title: 'サービス',
      forAuthors: '著者向け',
      forJournals: '学術誌向け',
      items: {
        certificate: { label: '収録証明書', note: '収録文献の著者に発行' },
        verify: { label: '証明書の検証', note: '証明書番号による検証' },
        psgFormat: { label: 'PSG 引用形式', note: 'PSG の著者・出版年方式の引用標準' },
        certification: { label: '学術誌の認証', note: 'コアコレクションへの収録申請' },
        logos: { label: 'ロゴと学術誌マーク', note: '学術誌ウェブサイト用の公式 POSI マーク' },
        datasets: { label: 'データのダウンロード', note: '学術誌ディレクトリ、ランキングおよびレコード' },
      },
    },
    news: { title: 'お知らせ', all: 'すべてのお知らせ' },
    policyNote: 'POSI は、Crossref に登録されているか OpenAlex に記載されているすべての学術誌を収録します。コアコレクションへの収録は認証によってのみ認められます。ランキングは学術誌を評価するものであり、個々の研究者を評価するものではありません。',
    editorialPolicy: '編集方針',
    responsibleUse: '責任ある利用',
  },
  // "The index at a glance" on the home page.
  glance: {
    title: '索引の概要',
    allSubjects: 'すべての主題分野',
    intro: '分類済みの {n} 誌を主題別に示します。各ブロックの面積は収録誌数を表し、選択するとその分野を閲覧できます。',
    domains: '大分野',
    cellTitle: '{name}（{domain}）：{n} 誌',
    cellLabel: '{name}：{n} 誌',
    barTitle: '{label}：{n} 誌',
    mapTitle: '学術誌の出版地',
    mapLabel: '国別の収録誌数を示す世界地図',
    mapCoverage: '{total} の国・地域のうち {n}',
    mapLegend: '国別の誌数',
    mapNone: 'なし',
    mapSmall: '面積の小さい国・地域',
    mapZoom: '地図の拡大・縮小',
    zoomIn: '拡大',
    zoomOut: '縮小',
    zoomReset: '表示を元に戻す',
    tipJournals: '{n} 誌',
    tipNone: '収録誌なし',
    largestPublishers: '学術誌数の多い出版社',
    allPublishers: 'すべての出版社',
    openAccess: 'オープンアクセス',
    browse: '閲覧',
    oaShare: 'の収録誌がオープンアクセスで、{doaj}% が DOAJ に収録されています。',
    oaShareOnly: 'の収録誌がオープンアクセスです。',
    oaOpen: 'オープンアクセス',
    oaBarOnly: 'オープンアクセス {oa}%、非オープンアクセス {closed}%',
    oaBar: 'DOAJ 収録 {doaj}%、その他のオープンアクセス {other}%、非オープンアクセス {closed}%',
    oaInDoaj: 'オープンアクセス、DOAJ 収録',
    oaNotDoaj: 'オープンアクセス、DOAJ 未収録',
    notOa: '非オープンアクセス',
  },
  nav: {
    primary: {
      journals: {
        label: '学術誌',
        intro: '学術誌レコード、出版社および主題分類。',
        columns: {
          browse: {
            title: '閲覧',
            links: {
              browseJournals: { label: '学術誌を閲覧', description: 'すべての収録誌を主題分野別に表示' },
              subjectCategories: { label: '主題分野', description: 'PSC 主題分類' },
              coreCollection: { label: 'コアコレクション', description: '編集評価を経て認証された学術誌' },
              openAccessDirectory: { label: 'オープンアクセス誌ディレクトリ', description: '主題別のオープンアクセス誌' },
            },
          },
          organizations: {
            title: '機関',
            links: {
              publishers: { label: '出版社', description: '出版社とその学術誌' },
              institutions: { label: '研究機関', description: 'ROR に登録された研究機関' },
            },
          },
        },
      },
      publications: {
        label: '文献',
        intro: '4 つのオープンな登録機関の文献検索と引用ツール。',
        columns: {
          search: {
            title: '検索',
            links: {
              searchPublications: { label: '文献を検索', description: '標題、著者、キーワードまたは DOI で検索' },
              researchWorkspace: { label: '研究ワークスペース', description: 'ブラウザーに保存した文献とメモ' },
            },
          },
          citations: {
            title: '引用',
            links: {
              citationGenerator: { label: '引用文献ジェネレーター', description: 'PSG、APA、MLA、Chicago 形式の参考文献' },
              pSGCitationFormat: { label: 'PSG 引用形式', description: 'PSG の著者・出版年方式の引用標準' },
            },
          },
        },
      },
      rankings: {
        label: 'ランキング',
        intro: '主題分野内の学術誌の順位とその方法。',
        columns: {
          results: {
            title: '結果',
            links: {
              citationRankings: { label: '引用ランキング', description: 'PNCI による順位、四分位および POSI Zone' },
              allCategories: { label: 'すべての分野', description: '順位付きの全学術誌と分野内順位' },
            },
          },
          method: {
            title: '方法',
            links: {
              methodology: { label: '評価方法', description: 'PQF、AJR、引用指標およびランキングの方法' },
              grades: { label: '評価と指標', description: '各評価の尺度と意味' },
            },
          },
        },
      },
      certification: {
        label: '認証',
        intro: '著者向けの証明書、学術誌向けの評価とマーク。',
        columns: {
          authors: {
            title: '著者向け',
            links: {
              certificateOfIndexing: { label: '収録証明書', description: '収録文献の著者向け' },
              verifyACertificate: { label: '証明書の検証', description: '証明書番号を確認' },
            },
          },
          journals: {
            title: '学術誌向け',
            links: {
              journalCertification: { label: '学術誌の認証', description: 'コアコレクションへの申請' },
              zoneCertificate: { label: 'Zone 証明書', description: '学術誌の公式 POSI Zone' },
              logosAndJournalMarks: { label: 'ロゴと学術誌マーク', description: '学術誌ウェブサイト用の POSI マーク' },
            },
          },
        },
      },
      about: {
        label: '概要',
        intro: '発行者、ドキュメント、オープンデータおよび方針。',
        columns: {
          posi: {
            title: 'POSI',
            links: {
              aboutPOSI: { label: 'POSI について', description: '発行者、収録範囲および独立性' },
              news: { label: 'お知らせ', description: '更新情報と収録範囲の変更' },
              contact: { label: 'お問い合わせ', description: '訂正、認証およびデータに関する問い合わせ' },
            },
          },
          resources: {
            title: '資料',
            links: {
              documentation: { label: 'ドキュメント', description: 'データの出典、スキーマおよび来歴' },
              dataDownloads: { label: 'データのダウンロード', description: 'CC BY 4.0 の公開ファイル' },
              dataTransparency: { label: 'データの透明性', description: '出典、データの充足状況、バージョンおよび既知の限界' },
              editorialPolicy: { label: '編集方針', description: '収録、認証および収録範囲の変更' },
              status: { label: '稼働状況', description: 'サイトとデータ提供元の稼働状況' },
            },
          },
        },
      },
    },
    utility: {
      editorialPolicy: '編集方針',
      methodology: '評価方法',
      documentation: 'ドキュメント',
      contact: 'お問い合わせ',
    },
    footer: {
      search: {
        title: '検索',
        links: {
          publications: '文献',
          journals: '学術誌',
          publishers: '出版社',
          subjectCategories: '主題分野',
          citationRankings: '引用ランキング',
        },
      },
      services: {
        title: 'サービス',
        links: {
          certificateOfIndexing: '収録証明書',
          verifyACertificate: '証明書の検証',
          journalCertification: '学術誌の認証',
          citationGenerator: '引用文献ジェネレーター',
          dataDownloads: 'データのダウンロード',
        },
      },
      about: {
        title: '概要',
        links: {
          aboutPOSI: 'POSI について',
          methodology: '評価方法',
          news: 'お知らせ',
          status: '稼働状況',
          contact: 'お問い合わせ',
        },
      },
      policies: {
        title: '方針',
        links: {
          editorialPolicy: '編集方針',
          responsibleUse: '責任ある利用',
          conflictOfInterest: '利益相反',
          termsOfUse: '利用規約',
          privacyPolicy: 'プライバシーポリシー',
        },
      },
    },
  },
  docs: {
    about: {
      title: '概要',
      blurb: 'POSI の発行者、収録範囲および連絡先。',
      links: {
        aboutPOSI: 'POSI について',
        news: 'お知らせ',
        contact: 'お問い合わせ',
      },
    },
    policies: {
      title: '方針',
      blurb: '収録、認証、収録範囲の変更および適切な利用。',
      links: {
        editorialPolicy: '編集方針',
        responsibleUse: '責任ある利用',
        conflictOfInterest: '利益相反',
      },
    },
    methodology: {
      title: '評価方法',
      blurb: '評価体系：PQF、AJR、引用指標および引用ランキング。',
      links: {
        methodology: '評価方法',
        howToReadPOSIGrades: 'POSI 評価の読み方',
        pQFCoreCollectionEligibility: 'PQF：コアコレクションの収録資格',
        aJRRatings: 'AJR 評価',
        aJRE: 'AJR-E',
        aJRM: 'AJR-M',
        citationIndicators: '引用指標',
        certificates: '証明書',
        pSGCitationFormat: 'PSG 引用形式',
      },
    },
    data: {
      title: 'データ',
      blurb: '出典、レコードの項目、来歴およびダウンロード。',
      links: {
        documentationHome: 'ドキュメントのトップ',
        dataSourcesAndAccess: 'データの出典と利用',
        recordSchema: 'レコードスキーマ',
        provenanceAndVerification: '来歴と検証',
        dataTransparency: 'データの透明性',
        globalBenchmark: 'グローバル・ベンチマーク母集団',
      },
    },
    legal: {
      title: '法的事項',
      blurb: '利用規約とプライバシー。',
      links: { termsOfUse: '利用規約', privacyPolicy: 'プライバシーポリシー' },
    },
  },
}
