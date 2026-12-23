// Japanese names of the fixed vocabularies in publication records, as openalex-zh-Hans.ts and publication-types.ts. A
// value without a name here is shown as the registry gives it.

/** Open access routes (OpenAlex and Unpaywall oa_status). */
export const OA_STATUS_JA: Record<string, string> = {
  gold: 'ゴールド', hybrid: 'ハイブリッド', green: 'グリーン', bronze: 'ブロンズ', diamond: 'ダイヤモンド', unknown: '種別不明',
}

/** The 26 OpenAlex fields, by their English name. */
export const FIELD_JA: Record<string, string> = {
  'Agricultural and Biological Sciences': '農学・生物科学',
  'Arts and Humanities': '芸術・人文学',
  'Biochemistry, Genetics and Molecular Biology': '生化学・遺伝学・分子生物学',
  'Business, Management and Accounting': '経営・マネジメント・会計学',
  'Chemical Engineering': '化学工学',
  Chemistry: '化学',
  'Computer Science': 'コンピューター科学',
  'Decision Sciences': '意思決定科学',
  Dentistry: '歯学',
  'Earth and Planetary Sciences': '地球・惑星科学',
  'Economics, Econometrics and Finance': '経済学・計量経済学・ファイナンス',
  Energy: 'エネルギー',
  Engineering: '工学',
  'Environmental Science': '環境科学',
  'Health Professions': '保健医療専門職',
  'Immunology and Microbiology': '免疫学・微生物学',
  'Materials Science': '材料科学',
  Mathematics: '数学',
  Medicine: '医学',
  Neuroscience: '神経科学',
  Nursing: '看護学',
  'Pharmacology, Toxicology and Pharmaceutics': '薬理学・毒性学・薬剤学',
  'Physics and Astronomy': '物理学・天文学',
  Psychology: '心理学',
  'Social Sciences': '社会科学',
  Veterinary: '獣医学',
}

/** Publication types (lib/openalex TYPE_LABEL keys). */
export const PUBLICATION_TYPE_JA: Record<string, string> = {
  article: '学術論文',
  review: '総説',
  preprint: 'プレプリント',
  'book-chapter': '図書の章',
  book: '図書',
  dataset: 'データセット',
  dissertation: '学位論文',
  editorial: '論説',
  letter: 'レター',
  erratum: '正誤表',
  'conference-paper': '会議論文',
  paratext: '付随資料',
  report: '報告書',
  other: 'その他',
  'peer-review': '査読報告',
  libguides: 'ライブラリーガイド',
  standard: '標準',
  retraction: '撤回告知',
  'supplementary-materials': '補足資料',
  grant: '研究助成',
  software: 'ソフトウェア',
}
