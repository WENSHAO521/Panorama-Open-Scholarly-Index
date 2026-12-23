import type { text as en } from '../en/CategoryRanking'

export const text: typeof en = {
  allTitle: '引用ランキング：すべての分野', rankings: 'ランキング', allCrumb: 'すべての分野', csv: '順位付き学術誌 CSV',
  allLead: n => <>分野内順位を持つ {n} 誌を PNCI 順に掲載します。順位、パーセンタイル、四分位および Zone は、いずれも各学術誌が属する PSC 分野内での位置です。</>,
  lead: (n, code, name, domain, core) => <><span className="font-mono">{code}</span> {name}（{domain}）の {n} 誌を PNCI により順位付けしています。{core > 0 ? `うち ${core} 誌はコア収録誌です。` : ''}</>,
  none: (code, name, domain, when, why) => <><span className="font-mono">{code}</span> {name}（{domain}）には{when}引用ランキングがありません{why}。</>,
  yet: 'まだ', inYear: y => ` ${y} 年の`, tooFew: q => `（最低データ要件を満たす学術誌が ${q} 誌未満）`,
  snapshot: d => `スナップショット：${d}。`, how: 'ランキングの方法', end: '。',
  capped: (cap, total, ranked, complete, index) => <>{total} 誌中、上位 {cap} 誌を表示しています。{ranked}には順位付きの全学術誌、{complete}にはこの版の全学術誌を収録し、{index}には分野別のファイルを掲載しています。</>,
  rankedCsv: '順位付き学術誌 CSV', completeCsv: '全学術誌 CSV', editionIndex: '版の索引',
  provisionalZones: (n, z) => `この分野の順位付き学術誌は ${n} 誌です。${z} 誌未満の場合、POSI Zone は暫定です。`,
  noZones: (n, z) => `この分野の順位付き学術誌は ${n} 誌です。${z} 誌未満の場合、POSI Zone は付与しません。`,
  footer: (v, p, m) => `${v}。暫定順位（破線）は、適格文献が ${p}～${m} 件であるか、単一の出版年の文献のみの場合で、Zone は付与しません。`,
  unranked: (n, current) => `この分野の他の ${n} 誌には引用データがありますが、順位はありません（文献数の不足、引用データの網羅性の不足、または分野の規模の不足）${current ? '。これらの PNCI は各学術誌のページに表示します' : ''}。`,
}
