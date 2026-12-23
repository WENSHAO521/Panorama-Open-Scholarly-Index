import type { text as en } from '../en/CategoryRanking'

export const text: typeof en = {
  allTitle: '引文排名：全部类别', rankings: '排名', allCrumb: '全部类别', csv: '已排名期刊 CSV',
  allLead: (n: string) => <>全部 {n} 种获得类别排名的期刊，按 PNCI 列出。所示名次、百分位、分区和 Zone 均为期刊在其所属 PSC 类别内的位置。</>,
  lead: (n: string, code: string, name: string, domain: string, core: number) => <><span className="font-mono">{code}</span> {name}（{domain}）类别中按 PNCI 排名的期刊共 {n} 种。{core > 0 ? `其中 ${core} 种为核心合集期刊。` : ''}</>,
  none: (code: string, name: string, domain: string, when: string, why: string) => <><span className="font-mono">{code}</span> {name}（{domain}）{when}无引文排名{why}。</>,
  yet: '尚', inYear: (y: number) => `在 ${y} 年`, tooFew: (q: number) => `：满足最低数据要求的期刊少于 ${q} 种`,
  snapshot: (d: string) => `数据快照：${d}。`, how: '排名方法', end: '。',
  capped: (cap: string, total: string, ranked: React.ReactNode, complete: React.ReactNode, index: React.ReactNode) => <>显示 {total} 种期刊中的前 {cap} 种。{ranked}列出所有已排名期刊；{complete}包含本版次的全部期刊；{index}列出每个类别的文件。</>,
  rankedCsv: '已排名期刊 CSV', completeCsv: '完整 CSV', editionIndex: '版次索引',
  provisionalZones: (n: number, z: number) => `本类别有 ${n} 种已排名期刊：少于 ${z} 种时 POSI Zone 为暂定。`,
  noZones: (n: number, z: number) => `本类别有 ${n} 种已排名期刊：少于 ${z} 种时不划定 POSI Zone。`,
  footer: (v: string, p: number, m: number) => `${v}。暂定排名（虚线标示）的合格文献为 ${p}–${m} 篇，或仅来自一个出版年份，不划定 Zone。`,
  unranked: (n: string, current: boolean) => `本类别另有 ${n} 种期刊有引文数据但未获排名（文献过少、引文覆盖不完整或类别规模过小）${current ? '；其 PNCI 显示在各自的期刊页面上' : ''}。`,
}
