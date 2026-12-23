// Traditional Chinese names of the fixed vocabularies in publication records. A value without a name here is shown
// as the registry gives it. Journal, publisher and author names, titles, keywords and topics are not translated.

/** Open access routes (OpenAlex and Unpaywall oa_status). */
export const OA_STATUS_ZH_HANT: Record<string, string> = {
  gold: '金色', hybrid: '混合', green: '綠色', bronze: '青銅', diamond: '鑽石', unknown: '類型未知',
}

/** The 26 OpenAlex fields, by their English name. */
export const FIELD_ZH_HANT: Record<string, string> = {
  'Agricultural and Biological Sciences': '農業與生物科學',
  'Arts and Humanities': '藝術與人文',
  'Biochemistry, Genetics and Molecular Biology': '生物化學、遺傳學與分子生物學',
  'Business, Management and Accounting': '商業、管理與會計',
  'Chemical Engineering': '化學工程',
  Chemistry: '化學',
  'Computer Science': '電腦科學',
  'Decision Sciences': '決策科學',
  Dentistry: '牙醫學',
  'Earth and Planetary Sciences': '地球與行星科學',
  'Economics, Econometrics and Finance': '經濟學、計量經濟學與金融學',
  Energy: '能源',
  Engineering: '工程學',
  'Environmental Science': '環境科學',
  'Health Professions': '衛生專業',
  'Immunology and Microbiology': '免疫學與微生物學',
  'Materials Science': '材料科學',
  Mathematics: '數學',
  Medicine: '醫學',
  Neuroscience: '神經科學',
  Nursing: '護理學',
  'Pharmacology, Toxicology and Pharmaceutics': '藥理學、毒理學與藥劑學',
  'Physics and Astronomy': '物理學與天文學',
  Psychology: '心理學',
  'Social Sciences': '社會科學',
  Veterinary: '獸醫學',
}

/** Publication types. */
export const PUBLICATION_TYPE_ZH_HANT: Record<string, string> = {
  article: '期刊論文',
  review: '綜述',
  preprint: '預印本',
  'book-chapter': '圖書章節',
  book: '圖書',
  dataset: '資料集',
  dissertation: '學位論文',
  editorial: '社論',
  letter: '通訊',
  erratum: '勘誤',
  'conference-paper': '會議論文',
  paratext: '附文',
  report: '報告',
  other: '其他',
  'peer-review': '同儕審查意見',
  libguides: '指南',
  standard: '標準',
  retraction: '撤稿聲明',
  'supplementary-materials': '補充材料',
  grant: '基金專案',
  software: '軟體',
}
