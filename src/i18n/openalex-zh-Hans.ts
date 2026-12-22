// Simplified Chinese names of the fixed vocabularies in publication records. A value without a name here is shown
// as the registry gives it. Journal, publisher and author names, titles, keywords and topics are not translated.

/** Open access routes (OpenAlex and Unpaywall oa_status). */
export const OA_STATUS_ZH: Record<string, string> = {
  gold: '金色', hybrid: '混合', green: '绿色', bronze: '青铜', diamond: '钻石', unknown: '类型未知',
}

/** OpenAlex licence keys that are not a Creative Commons licence. */
export const LICENSE_ZH: Record<string, string> = {
  'publisher-specific-oa': '出版商自定开放许可', 'other-oa': '其他开放许可', 'implied-oa': '默认开放获取（未注明许可）',
  'public-domain': '公有领域',
}

/** The 26 OpenAlex fields, by their English name. */
export const FIELD_ZH: Record<string, string> = {
  'Agricultural and Biological Sciences': '农业与生物科学',
  'Arts and Humanities': '艺术与人文',
  'Biochemistry, Genetics and Molecular Biology': '生物化学、遗传学与分子生物学',
  'Business, Management and Accounting': '商业、管理与会计',
  'Chemical Engineering': '化学工程',
  Chemistry: '化学',
  'Computer Science': '计算机科学',
  'Decision Sciences': '决策科学',
  Dentistry: '牙医学',
  'Earth and Planetary Sciences': '地球与行星科学',
  'Economics, Econometrics and Finance': '经济学、计量经济学与金融学',
  Energy: '能源',
  Engineering: '工程学',
  'Environmental Science': '环境科学',
  'Health Professions': '卫生专业',
  'Immunology and Microbiology': '免疫学与微生物学',
  'Materials Science': '材料科学',
  Mathematics: '数学',
  Medicine: '医学',
  Neuroscience: '神经科学',
  Nursing: '护理学',
  'Pharmacology, Toxicology and Pharmaceutics': '药理学、毒理学与药剂学',
  'Physics and Astronomy': '物理学与天文学',
  Psychology: '心理学',
  'Social Sciences': '社会科学',
  Veterinary: '兽医学',
}
