import type { text as en } from '../en/JournalsView'

export const text: typeof en = {
  title: '학술지',
  description: 'Panorama Open Scholarly Index에 색인된 모든 학술지를 주제 분야별로 정리하고 오픈 액세스, DOAJ 등재 및 핵심 컬렉션 여부를 표시합니다.',
  lead: '색인 학술지 {n}종을 주제 분야별로 정리했습니다. 학술지명, 출판사 또는 ISSN으로 검색하거나, 분야를 열어 해당 학술지를 둘러보고 필터링하고 다운로드할 수 있습니다.',
  stats: { indexed: '색인 학술지', core: '핵심 컬렉션', oa: '오픈 액세스', subjects: '주제 분야' },
  bySubject: '주제별 둘러보기',
  unclassifiedTitle: '아직 분류되지 않은 학술지가 {n}종 있습니다.',
  unclassifiedBody: '다른 학술지와 마찬가지로 색인되어 검색할 수 있으나 아직 주제 정보가 없습니다. 대개 Crossref에는 등록되었으나 OpenAlex에는 아직 기술되지 않은 학술지입니다. 위에서 검색하거나 알파벳순으로 둘러볼 수 있습니다.',
  az: 'A–Z 둘러보기',
}
