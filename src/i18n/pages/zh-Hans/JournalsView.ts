import type { text as en } from '../en/JournalsView'

export const text: typeof en = {
  title: '期刊',
  description: 'Panorama Open Scholarly Index 收录的全部期刊，按学科类别组织，标注开放获取与 DOAJ 收录状态及核心合集期刊。',
  lead: '共收录 {n} 种期刊，按学科类别组织。可按题名、出版商或 ISSN 检索，也可打开某一类别浏览、筛选和下载其期刊。',
  stats: { indexed: '收录期刊', core: '核心合集', oa: '开放获取', subjects: '学科类别' },
  bySubject: '按学科浏览',
  unclassifiedTitle: '{n} 种期刊尚未分类。',
  unclassifiedBody: '这些期刊与其他期刊一样已被收录且可检索，但暂无学科信息，通常是因为它们仅在 Crossref 注册、尚未被 OpenAlex 描述。可在上方检索，或按字母顺序浏览。',
  az: '按字母浏览',
}
