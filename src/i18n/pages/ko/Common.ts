import type { text as en } from '../en/Common.ts'

export const text: typeof en = {
  breadcrumb: '현재 위치', onThisPage: '이 페이지의 내용', core: '핵심 컬렉션', indexed: '색인 등재',
  colon: ': ', listSep: ', ', space: ' ', stop: '. ', paren: s => `(${s})`,
}
