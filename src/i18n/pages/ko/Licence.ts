import type { text as en } from '../en/Licence.ts'

export const text: typeof en = {
  names: {
    'publisher-specific-oa': '출판사 자체 개방형 라이선스',
    'other-oa': '기타 개방형 라이선스',
    'implied-oa': '오픈 액세스, 라이선스 명시 없음',
    'public-domain': '퍼블릭 도메인',
    'public domain': '퍼블릭 도메인',
    'open access': '오픈 액세스',
    "publisher's own license": '출판사 자체 라이선스',
  },
  publicDomainMark: '퍼블릭 도메인 마크', terms: host => `라이선스 조건(${host})`,
}
