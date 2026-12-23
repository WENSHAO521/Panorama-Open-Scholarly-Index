import type { text as en } from '../en/Licence.ts'

export const text: typeof en = {
  names: {
    'publisher-specific-oa': '出版社独自のオープンライセンス',
    'other-oa': 'その他のオープンライセンス',
    'implied-oa': 'オープンアクセス、ライセンスの記載なし',
    'public-domain': 'パブリックドメイン',
    'public domain': 'パブリックドメイン',
    'open access': 'オープンアクセス',
    "publisher's own license": '出版社独自のライセンス',
  },
  publicDomainMark: 'パブリックドメインマーク', terms: host => `ライセンス条件（${host}）`,
}
