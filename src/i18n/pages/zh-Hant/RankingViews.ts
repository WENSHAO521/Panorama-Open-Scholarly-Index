import type { text as en } from '../en/RankingViews'

export const text: typeof en = {
  editions: '排名版本', edition: '版本', current: ' · 目前',
  title: '期刊引文排名', titleYear: '{year} 年期刊引文排名', rankings: '排名', download: '下載 {year} 年資料',
  leadA: '期刊按 ',
  leadB: '（POSI 標準化引文指標）在其 PSC 學科類別內排名。引文分區與 POSI Zone 依據合格 PSC 類別內由 PNCI 得出的百分位劃定。不同類別從不合併排名。',
  leadAvailable: '共有 {n} 種期刊在 {cats} 個類別中獲得排名；資料快照：{date}。',
  methodologyPre: '詳見', methodology: '評價方法', end: '。',
  stats: [
    ['排名指標', 'PNCI', '每篇文獻的被引次數相對於同一 PSC 領域、出版年和文獻類型文獻的比值（{pnci}）。1.00 即該領域平均水準。'],
    ['引文分區', 'C-Q1 至 C-Q4', '依據中位名次百分位劃定：百分位 75 及以上為 C-Q1。並列者名次與百分位相同。'],
    ['POSI Zone', 'Zone 1 至 4', '依據同一百分位劃分為前 5%、前 5%–20%、前 20%–50% 與後 50%。類別內須有 {zone} 種及以上期刊，方可劃定正式 Zone。'],
    ['最低資料要求', '{items} 篇及以上', '正式排名：{items} 篇及以上合格文獻，覆蓋 {years} 個及以上出版年份，引文覆蓋率達 {coverage}%；{prov}–{max} 篇為暫定排名。期刊少於 {catq} 種的類別不參與排名。'],
  ],
  cats: '學科類別', catsPending: '首個版本發布後，每個類別都將有各自的排名。',
  notRanked: '未排名', core: '{n} 種核心合集', sep: '，',
  all: '全部類別', highest: 'PNCI 最高的期刊（前 {n} 種）',
  highestNote: '為便於瀏覽，此處跨類別按 PNCI 列出。所示名次、百分位、分區和 Zone 均為期刊在其所屬 PSC 類別內的位置。',
  archived: '{year} 年版本（已發布）{snapshot}{archive}。版本一經發布即凍結；每年的排名依其所註明的方法版本（{version}、{pnciVersion}）計算，因此不同版本的名次只能用於比較同一年度內的期刊。核心合集資格與 AJR 評級反映期刊的目前狀態，僅隨目前版本顯示。',
  snapshot: '（資料快照：{date}）', archive: '，存檔 {archive}',
}
