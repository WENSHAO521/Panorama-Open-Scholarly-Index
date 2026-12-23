import type { text as en } from '../en/ranking-pages'

export const text: typeof en = {
  all: { title: '인용 순위: 전체 분야', description: 'PSC 분야 내에서 PNCI로 순위를 매긴 모든 학술지를 함께 나열합니다. 순위는 분야 내 순위입니다.' },
  category: (name, code) => ({
    title: `${name} 학술지 인용 순위`,
    description: `${name}(${code}) 분야 학술지의 PNCI 순위. 인용 백분위, 인용 사분위(C-Q1~C-Q4) 및 POSI Zone을 제공합니다.`,
  }),
  edition: year => ({
    title: `${year}년 학술지 인용 순위`,
    description: `POSI 인용 순위 ${year}년 판: PSC 주제 분야 내에서 PNCI를 기준으로 매긴 학술지 순위(발행 당시 그대로).`,
  }),
  allCategories: '전체 분야',
  editionCategory: (year, name) => ({
    title: `${year}년 인용 순위: ${name}`, description: `${name}: 발행 당시의 ${year}년 POSI 인용 순위.`,
  }),
}
