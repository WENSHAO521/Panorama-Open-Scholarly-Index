import type { text as en } from '../en/PublisherView'

export const text: typeof en = {
  publishers: '出版商', download: '下载 JSON',
  lead1: '种收录期刊在 Crossref 或 OpenAlex 以此出版商名称注册', leadN: '种收录期刊在 Crossref 或 OpenAlex 以此出版商名称注册',
  mainly: '，主要分布在{countries}', end: '。', listSep: '、',
  stats: { indexed: '收录期刊', core: '核心合集', certified: '经 POSI 认证', noneCertified: '暂无认证期刊', oa: '开放获取', oaNote: '{n} 种期刊', doaj: '已收录于 DOAJ', works: '发文量', worksNote: 'OpenAlex 作品或 Crossref DOI', countries: '国家/地区' },
  alsoAs: '该出版商也以下列名称注册：', and: '、', noMerge: '。POSI 按注册名称展示出版商，不作合并。',
  subjects: '学科', notClassified: '{n} 种尚未分类', noSubjects: '该出版商的期刊暂无学科信息。',
  countries: '国家/地区', noCountries: '该出版商的期刊均未登记国家/地区。', more: '另有 {n} 个',
  journals: '期刊', filter: '筛选期刊', placeholder: '按刊名或 ISSN 筛选', show: '显示',
  scope: { all: '全部期刊', core: '仅核心合集', oa: '仅开放获取', doaj: '仅 DOAJ 收录' },
  sort: '排序', mostWorks: '发文量最多', titleAz: '刊名 A–Z', of: ' / 共 {n} 种期刊', loadingFull: '，正在加载完整列表',
  cols: { journal: '期刊', issn: 'ISSN', subject: '学科', oa: '开放获取', works: '发文量' },
  core: '核心合集', unclassified: '尚未分类', yesDoaj: '是，已收录于 DOAJ', yes: '是', no: '否', none: '没有符合筛选条件的期刊。',
  pagination: '分页', previous: '上一页', next: '下一页', page: '第 {page} 页，共 {pages} 页',
  variantBasis: '变体按规范化注册名称分组（去除法律形式与标点），只是名称匹配，不是已核实的身份。',
  identifiers: '标准标识符', identifiersNote: 'POSI 未记录该出版商的已核实标识符。以下候选按名称在 OpenAlex 出版商注册库（以 ROR 与 Wikidata 为据）中匹配，未合并进 POSI 记录——使用前请核对匹配依据。',
  idLoading: '正在查找标识符候选…', idError: 'OpenAlex 未响应，标识符候选为未知，不等于不存在。',
  idNone: 'OpenAlex 注册库中没有名称相近的候选出版商。',
  match: { 'exact-name': '规范化名称完全匹配', 'alternate-name': '匹配其记录的别名', 'similar-name': '仅名称相近' },
  idWorks: '{n} 篇作品', idSources: '{n} 个来源',
}
