import type { text as en } from '../en/RankingViews'

export const text: typeof en = {
  editions: 'ランキングの版', edition: '版', current: ' · 現行',
  title: '学術誌引用ランキング', titleYear: '学術誌引用ランキング {year}', rankings: 'ランキング', download: '{year} 年版をダウンロード',
  leadA: '学術誌は、PSC 主題分野内で ',
  leadB: '（POSI Normalized Citation Indicator）により順位付けします。引用四分位と POSI Zone は、対象となる PSC 分野内の PNCI パーセンタイルに基づきます。異なる分野を合算することはありません。',
  leadAvailable: '{cats} 分野の {n} 誌に順位があります。スナップショット：{date}。',
  methodologyPre: '詳細：', methodology: '評価方法', end: '。',
  stats: [
    ['順位付けの指標', 'PNCI', '同じ PSC 分野、出版年および文献種別の文献と比較した、文献当たりの被引用数です（{pnci}）。1.00 が分野の平均です。'],
    ['引用四分位', 'C-Q1～C-Q4', '中間順位パーセンタイルにより決定し、75 以上が C-Q1 です。同値の場合、順位とパーセンタイルは同じになります。'],
    ['POSI Zone', 'Zone 1～4', '同じパーセンタイルにより、上位 5%、上位 5～20%、上位 20～50%、下位 50% に区分します。公式の Zone には、分野内に {zone} 誌以上が必要です。'],
    ['最低データ要件', '{items} 件以上', '公式：{years} 年以上の出版年にわたる適格文献 {items} 件以上、かつ引用データの網羅率 {coverage}% 以上。{prov}～{max} 件の場合は暫定です。{catq} 誌未満の分野は順位付けしません。'],
  ],
  cats: '主題分野', catsPending: '初版の公開後、分野ごとにランキングを掲載します。',
  notRanked: '順位なし', core: 'コア {n} 誌', sep: '、',
  all: 'すべての分野', highest: 'PNCI の高い学術誌、上位 {n} 誌',
  highestNote: '閲覧用に、分野を越えて PNCI 順に掲載しています。表示される順位、パーセンタイル、四分位および Zone は、いずれも学術誌が属する PSC 分野内での位置です。',
  archived: '公開時のままの {year} 年版です{snapshot}{archive}。公開後の版は変更しません。各年は記載された評価方法のバージョン（{version}、{pnciVersion}）に基づいて算出するため、各版の順位はその年の学術誌同士でのみ比較できます。コアコレクションの収録状況と AJR 評価は学術誌の現在の状態を示すものであり、現行の版にのみ表示します。',
  snapshot: '（スナップショット：{date}）', archive: '、アーカイブ {archive}',
}
