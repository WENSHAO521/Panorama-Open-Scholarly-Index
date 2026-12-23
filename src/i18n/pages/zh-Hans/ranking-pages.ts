import type { text as en } from '../en/ranking-pages'

export const text: typeof en = {
  all: { title: '引文排名：全部类别', description: '所有期刊在各自 PSC 类别内按 PNCI 排名，合并列出；名次均为类别内名次。' },
  category: (name, code) => ({
    title: `${name}期刊引文排名`,
    description: `${name}（${code}）类别期刊按 PNCI 排名，附引文百分位、引文分区（C-Q1 至 C-Q4）与 POSI Zone。`,
  }),
  edition: year => ({
    title: `${year} 年期刊引文排名`,
    description: `POSI 引文排名 ${year} 年版本：期刊在其 PSC 学科类别内按 PNCI 排名，按发布时原样保存。`,
  }),
  allCategories: '全部类别',
  editionCategory: (year, name) => ({ title: `${year} 年引文排名：${name}`, description: `POSI ${year} 年${name}引文排名，按发布时原样保存。` }),
}
