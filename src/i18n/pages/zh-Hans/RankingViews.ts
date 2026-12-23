import type { text as en } from '../en/RankingViews'

export const text: typeof en = {
  editions: '排名版本', edition: '版本', current: ' · 当前',
  title: '期刊引文排名', titleYear: '{year} 年期刊引文排名', rankings: '排名', download: '下载 {year} 年数据',
  leadA: '期刊按 ',
  leadB: '（POSI 标准化引文指标）在其 PSC 学科类别内排名。引文分区与 POSI Zone 依据合格 PSC 类别内由 PNCI 得出的百分位划定。不同类别从不合并排名。',
  leadAvailable: '共有 {n} 种期刊在 {cats} 个类别中获得排名；数据快照：{date}。',
  methodologyPre: '详见', methodology: '评价方法', end: '。',
  stats: [
    ['排名指标', 'PNCI', '每篇文献的被引次数相对于同一 PSC 领域、出版年和文献类型文献的比值（{pnci}）。1.00 即该领域平均水平。'],
    ['引文分区', 'C-Q1 至 C-Q4', '依据中位名次百分位划定：百分位 75 及以上为 C-Q1。并列者名次与百分位相同。'],
    ['POSI Zone', 'Zone 1 至 4', '依据同一百分位划分为前 5%、前 5%–20%、前 20%–50% 与后 50%。类别内须有 {zone} 种及以上期刊，方可划定正式 Zone。'],
    ['最低数据要求', '{items} 篇及以上', '正式排名：{items} 篇及以上合格文献，覆盖 {years} 个及以上出版年份，引文覆盖率达 {coverage}%；{prov}–{max} 篇为暂定排名。期刊少于 {catq} 种的类别不参与排名。'],
  ],
  cats: '学科类别', catsPending: '首个版本发布后，每个类别都将有各自的排名。',
  notRanked: '未排名', core: '{n} 种核心合集', sep: '，',
  all: '全部类别', highest: 'PNCI 最高的期刊（前 {n} 种）',
  highestNote: '为便于浏览，此处跨类别按 PNCI 列出。所示名次、百分位、分区和 Zone 均为期刊在其所属 PSC 类别内的位置。',
  archived: '{year} 年版本（已发布）{snapshot}{archive}。版本一经发布即冻结；每年的排名依其所注明的方法版本（{version}、{pnciVersion}）计算，因此不同版本的名次只能用于比较同一年度内的期刊。核心合集资格与 AJR 评级反映期刊的当前状态，仅随当前版本显示。',
  snapshot: '（数据快照：{date}）', archive: '，存档 {archive}',
}
