import type { text as en } from '../en/Licence.ts'

export const text: typeof en = {
  names: {
    'publisher-specific-oa': '出版商自定开放许可',
    'other-oa': '其他开放许可',
    'implied-oa': '默认开放获取（未注明许可）',
    'public-domain': '公有领域',
    'public domain': '公有领域',
    'open access': '开放获取',
    "publisher's own license": '出版商自有许可',
  },
  publicDomainMark: '公有领域标识', terms: host => `许可条款（${host}）`,
}
