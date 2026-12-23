import type { text as en } from '../en/Licence.ts'

export const text: typeof en = {
  names: {
    'publisher-specific-oa': '出版商自定開放授權',
    'other-oa': '其他開放授權',
    'implied-oa': '預設開放取用（未註明授權）',
    'public-domain': '公有領域',
    'public domain': '公有領域',
    'open access': '開放取用',
    "publisher's own license": '出版商自有授權',
  },
  publicDomainMark: '公有領域標章', terms: host => `授權條款（${host}）`,
}
