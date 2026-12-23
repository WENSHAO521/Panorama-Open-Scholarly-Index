import type { text as en } from '../en/PublishersView'

export const text: typeof en = {
  title: '出版商',
  description: '在 POSI 中有收录期刊的全部出版商，数据来自 Crossref 与 OpenAlex，列出期刊数、开放获取比例与文献数。',
  lead: '共 {n} 家出版商，涉及 {journals} 种收录期刊，',
  global: '依据各期刊在 Crossref 与 OpenAlex 注册的出版商名称汇总。',
  curated: '依据各编辑审核记录中的出版商名称汇总（本次构建未能获取全球期刊目录）。',
  names: '名称按注册原样显示，不合并不同拼写。可下载 ',
  tail: ' 格式数据，或打开出版商页面查看其学科、国家和地区以及在 POSI 中的全部期刊。',
}
