// Korean names of the fixed vocabularies in publication records, as openalex-zh-Hans.ts and publication-types.ts. A
// value without a name here is shown as the registry gives it.

/** Open access routes (OpenAlex and Unpaywall oa_status). */
export const OA_STATUS_KO: Record<string, string> = {
  gold: '골드', hybrid: '하이브리드', green: '그린', bronze: '브론즈', diamond: '다이아몬드', unknown: '유형 미상',
}

/** The 26 OpenAlex fields, by their English name. */
export const FIELD_KO: Record<string, string> = {
  'Agricultural and Biological Sciences': '농업 및 생물과학',
  'Arts and Humanities': '예술 및 인문학',
  'Biochemistry, Genetics and Molecular Biology': '생화학·유전학·분자생물학',
  'Business, Management and Accounting': '경영·관리·회계',
  'Chemical Engineering': '화학공학',
  Chemistry: '화학',
  'Computer Science': '컴퓨터과학',
  'Decision Sciences': '의사결정과학',
  Dentistry: '치의학',
  'Earth and Planetary Sciences': '지구 및 행성과학',
  'Economics, Econometrics and Finance': '경제학·계량경제학·재무',
  Energy: '에너지',
  Engineering: '공학',
  'Environmental Science': '환경과학',
  'Health Professions': '보건 전문직',
  'Immunology and Microbiology': '면역학 및 미생물학',
  'Materials Science': '재료과학',
  Mathematics: '수학',
  Medicine: '의학',
  Neuroscience: '신경과학',
  Nursing: '간호학',
  'Pharmacology, Toxicology and Pharmaceutics': '약리학·독성학·약제학',
  'Physics and Astronomy': '물리학 및 천문학',
  Psychology: '심리학',
  'Social Sciences': '사회과학',
  Veterinary: '수의학',
}

/** Publication types (lib/openalex TYPE_LABEL keys). */
export const PUBLICATION_TYPE_KO: Record<string, string> = {
  article: '학술지 논문',
  review: '종설',
  preprint: '프리프린트',
  'book-chapter': '도서 장',
  book: '도서',
  dataset: '데이터셋',
  dissertation: '학위논문',
  editorial: '사설',
  letter: '레터',
  erratum: '정오표',
  'conference-paper': '학술대회 논문',
  paratext: '부속 자료',
  report: '보고서',
  other: '기타',
  'peer-review': '동료 심사 의견',
  libguides: '라이브러리 가이드',
  standard: '표준',
  retraction: '철회 공지',
  'supplementary-materials': '보충 자료',
  grant: '연구 과제',
  software: '소프트웨어',
}
