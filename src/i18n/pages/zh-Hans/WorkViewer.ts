import { FIELD_ZH, OA_STATUS_ZH } from '@/i18n/openalex-zh-Hans'
import { PUBLICATION_TYPE_ZH } from '@/i18n/publication-types'
import type { text as en } from '../en/WorkViewer'

export const text: typeof en = {
  loading: '正在加载文献', notFoundTitle: '未找到该文献', errorTitle: '无法加载该文献',
  noId: '该网址未指定文献。',
  notFoundBody: '在 OpenAlex、Crossref、DataCite 和 Zenodo 中均未找到“{id}”。',
  errorBody: 'OpenAlex、Crossref、DataCite 和 Zenodo 均未响应。这通常会在一分钟内恢复，请刷新页面重试。',
  search: '检索文献', breadcrumb: '面包屑导航', publications: '文献',
  openAccess: '开放获取（{status}）', retracted: '已撤稿', untitled: '无题名',
  publisherPage: '出版商页面', scholar: '在谷歌学术中查找', fullText: '全文', abstract: '摘要', noAbstract: '该文献暂无摘要。',
  keywords: '关键词', cite: '引用', citeFormat: '引文格式', footnote: '脚注', inText: '文内引注', shortNote: '简注',
  copy: '复制', download: '下载', moreStyles: 'MLA、Chicago 与 GB/T',
  publishedIn: '发表于', noSource: '未记录来源', volume: '卷', issue: '期', pages: '页码', license: '许可协议',
  moreFromSource: '该来源的更多文献', inPosi: 'POSI 收录情况', indexed: '已收录',
  inCore: '发表于核心合集期刊。', inIndexed: '发表于收录期刊。', eligible: '可申请收录证书。',
  issueCertificate: '开具证书', notJournal: '并非期刊文献，因此不予认证。',
  citations: '被引次数', references: '参考文献', topic: '主题：{topic}{field}。数据来源：OpenAlex，CC0。',
  types: PUBLICATION_TYPE_ZH,
  oaStatus: OA_STATUS_ZH, fields: FIELD_ZH,
}
