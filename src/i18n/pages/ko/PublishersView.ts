import type { text as en } from '../en/PublishersView'

export const text: typeof en = {
  title: '출판사',
  description: 'POSI에 색인된 학술지를 발행하는 모든 출판사. Crossref와 OpenAlex를 바탕으로 학술지 수, 오픈 액세스 비율 및 문헌 수를 제공합니다.',
  lead: '출판사 {n}곳, 색인 학술지 {journals}종.',
  global: ' Crossref와 OpenAlex에 학술지별로 등록된 출판사명을 집계했습니다.',
  curated: ' 정비된 각 레코드의 출판사명을 집계했습니다(이번 빌드에서는 전체 학술지 디렉터리를 이용할 수 없음).',
  names: ' 이름은 등록된 그대로 표시하며 표기가 달라도 병합하지 않습니다. 다운로드: ',
  tail: '. 출판사를 열면 주제, 국가 및 POSI에 있는 모든 학술지를 볼 수 있습니다.',
}
