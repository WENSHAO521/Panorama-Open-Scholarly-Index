import { PUBLICATION_TYPE_KO } from '@/i18n/openalex-ko'
import type { text as en } from '../en/WorkItem'

export const text: typeof en = {
  more: ' 외 {n}명', sep: ', ',
  openAccess: '오픈 액세스', retracted: '철회됨', untitled: '제목 없음', noSource: '출처 기록 없음',
  vol: '{v}권', no: '{n}호', pp: '{p}쪽', fullText: '전문', cite: '인용',
  citationsTitle: 'OpenAlex에 기록된 인용 수', citations: '회 인용', journal: '학술지',
  registry: '출처: {source}', registryTitle: 'OpenAlex와 함께 검색한 {source}의 레코드이며 OpenAlex 결과에는 없음',
  registryCitations: '{source}에 기록된 인용 수',
  types: PUBLICATION_TYPE_KO,
}
