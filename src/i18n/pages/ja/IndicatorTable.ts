import type { text as en } from '../en/IndicatorTable'

export const text: typeof en = {
  title: '指標の詳細',
  lead: '現行の方法に基づいて公表された年次の値です。算出できない値は未算出と表示し、0 を意味しません。',
  th: ['指標', '値', '対象年', '標本', '取得済みの引用データ', 'バージョンとデータ日付'],
  names: { pnci: '分野標準化インパクト、ランキングの根拠', pcs: '4 年間の引用スコア、補助指標', pci: '引用インパクト、コアコレクションのみ' },
  notComputed: '未算出', notStated: '記載なし',
  published: y => `${y} 年の文献`, items: n => `${n} 件`,
  reliability: {
    adequate: '標本は十分', limited: '標本は限定的', illustrative: '参考値、n < 5', incomplete_coverage: '引用データが不完全',
  },
  note: '「取得済みの引用データ」は、登録機関から回答が得られた文献の割合であり、世界のすべての引用に対する割合ではありません。データ日付が異なる値は直接比較できません。',
}
