import type { text as en } from '../en/CategoryRanking'

export const text: typeof en = {
  allTitle: '引文排名：全部類別', rankings: '排名', allCrumb: '全部類別', csv: '已排名期刊 CSV',
  allLead: (n: string) => <>全部 {n} 種獲得類別排名的期刊，按 PNCI 列出。所示名次、百分位、分區和 Zone 均為期刊在其所屬 PSC 類別內的位置。</>,
  lead: (n: string, code: string, name: string, domain: string, core: number) => <><span className="font-mono">{code}</span> {name}（{domain}）類別中按 PNCI 排名的期刊共 {n} 種。{core > 0 ? `其中 ${core} 種為核心合集期刊。` : ''}</>,
  none: (code: string, name: string, domain: string, when: string, why: string) => <><span className="font-mono">{code}</span> {name}（{domain}）{when}無引文排名{why}。</>,
  yet: '尚', inYear: (y: number) => `在 ${y} 年`, tooFew: (q: number) => `：滿足最低資料要求的期刊少於 ${q} 種`,
  snapshot: (d: string) => `資料快照：${d}。`, how: '排名方法', end: '。',
  capped: (cap: string, total: string, ranked: React.ReactNode, complete: React.ReactNode, index: React.ReactNode) => <>顯示 {total} 種期刊中的前 {cap} 種。{ranked}列出所有已排名期刊；{complete}包含本版次的全部期刊；{index}列出每個類別的檔案。</>,
  rankedCsv: '已排名期刊 CSV', completeCsv: '完整 CSV', editionIndex: '版次索引',
  provisionalZones: (n: number, z: number) => `本類別有 ${n} 種已排名期刊：少於 ${z} 種時 POSI Zone 為暫定。`,
  noZones: (n: number, z: number) => `本類別有 ${n} 種已排名期刊：少於 ${z} 種時不劃定 POSI Zone。`,
  footer: (v: string, p: number, m: number) => `${v}。暫定排名（虛線標示）的合格文獻為 ${p}–${m} 篇，或僅來自一個出版年份，不劃定 Zone。`,
  unranked: (n: string, current: boolean) => `本類別另有 ${n} 種期刊有引文資料但未獲排名（文獻過少、引文覆蓋不完整或類別規模過小）${current ? '；其 PNCI 顯示在各自的期刊頁面上' : ''}。`,
}
