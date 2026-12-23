import type { text as en } from '../en/SubjectsView'

export const text: typeof en = {
  title: '主題分野',
  description: 'POSI 主題分類（PSC）：6 つの大分野と 42 の分野について、それぞれの収録誌数と順位付き誌数を示します。',
  journals: '学術誌',
  lead: 'POSI 主題分類（PSC）{version} は、OECD の研究開発分野に従い、学術誌を {domains} の大分野と {cats} の分野に分類します。学術誌はこれらの分野内で順位付けされます。学術誌の分類方法については、',
  methodology: '評価方法',
  leadEnd: 'をご覧ください。',
  cols: { code: 'コード', category: '分野', indexed: '収録誌', ranked: '順位付き誌数', core: 'コア' },
  rankings: 'ランキング',
  other: 'その他の区分',
  multi: '学際',
  multiNote: '複数の大分野にわたる総合的な学術誌です。分野別ではなく、すべての学術誌の中で順位付けします。',
  unclassified: '未分類',
  unclassifiedNote: '主題データのない学術誌で、多くは Crossref にのみ登録されています。',
}
