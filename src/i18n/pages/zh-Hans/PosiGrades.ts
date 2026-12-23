import type { text as en } from '../en/PosiGrades'

export const text: typeof en = {
  core: '核心合集', coreTitle: '核心合集：经 PQF 编辑评审认证',
  indexed: '已收录', indexedTitle: '依据注册机构元数据收录，未经认证',
  ajrTitle: 'AJR 评级：期刊生命周期绝对评级，A+ 至 D',
  provisional: '暂定', provisionalTitle: '暂定。',
  cqUnranked: 'C-Q 未排名', cqUnrankedTitle: '引文分区：尚未排名',
  zone: 'Zone', zoneTitle: 'POSI Zone {zone}：按 PNCI 百分位位于其 PSC 类别的{share}', zoneProvisional: '（暂定）',
  zoneUnassigned: 'Zone 未划定', zoneUnassignedTitle: 'POSI Zone：尚未划定',
  label: 'POSI 等级：{list}。查看如何解读 POSI 等级', own: 'POSI 自有等级', sep: '，',
  quartileTitle: 'POSI 引文分区，依据期刊在其 PSC 类别内的 PNCI 百分位划定。',
  share: { 1: '前 5%', 2: '前 5%–20%', 3: '前 20%–50%', 4: '后 50%' },
}
