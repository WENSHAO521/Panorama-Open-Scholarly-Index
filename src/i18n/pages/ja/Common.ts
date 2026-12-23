import type { text as en } from '../en/Common.ts'

export const text: typeof en = {
  breadcrumb: '現在の位置', onThisPage: 'このページの内容', core: 'コア', indexed: '収録済み',
  colon: '：', listSep: '、', space: '', stop: '。', paren: s => `（${s}）`,
}
