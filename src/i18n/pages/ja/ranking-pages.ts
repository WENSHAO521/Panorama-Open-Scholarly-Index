import type { text as en } from '../en/ranking-pages'

export const text: typeof en = {
  all: { title: '引用ランキング：すべての分野', description: 'PSC 分野内で PNCI により順位付けしたすべての学術誌をまとめて掲載します。順位は分野内の順位です。' },
  category: (name, code) => ({
    title: `${name}の学術誌引用ランキング`,
    description: `${name}（${code}）の学術誌を PNCI により順位付けし、引用パーセンタイル、引用四分位（C-Q1～C-Q4）および POSI Zone を示します。`,
  }),
  edition: year => ({
    title: `学術誌引用ランキング ${year}`,
    description: `POSI 引用ランキング ${year} 年版：PSC 主題分野内で PNCI により順位付けした学術誌（公開時のまま）。`,
  }),
  allCategories: 'すべての分野',
  editionCategory: (year, name) => ({
    title: `引用ランキング ${year}：${name}`, description: `${name}：公開時のままの ${year} 年 POSI 引用ランキング。`,
  }),
}
