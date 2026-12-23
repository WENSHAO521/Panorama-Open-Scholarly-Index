import type { text as en } from '../en/InstitutionsView'

export const text: typeof en = {
  title: '机构',
  intro: '检索研究机构注册库（ROR），涵盖大学、研究机构、资助机构等研究组织，每条记录都有持久的 ROR ID。记录按 ROR 原样展示；POSI 不对机构排名，也不合并记录。也可以直接粘贴 ROR ID。',
  placeholder: '机构名称或 ROR ID', search: '检索',
  loading: '正在检索 ROR…', error: 'ROR 未响应。这是未知状态，不等于无结果，可重新检索。',
  none: '没有 ROR 记录与该名称匹配。', notFound: '没有该 ID 的 ROR 记录。',
  results: 'ROR 中共 {n} 条记录', page: '第 {page} 页', previous: '上一页', next: '下一页',
  empty: '输入机构名称以检索 ROR。',
  types: '类型', place: '所在地', established: '成立年份', status: '状态',
  alsoKnown: '其他记录名称', website: '网站', domains: '域名',
  externalIds: '其他标识符', relationships: '关联机构',
  source: '来源：ROR（api.ror.org），CC0。查询由你的浏览器直接发送给 ROR。',
}
