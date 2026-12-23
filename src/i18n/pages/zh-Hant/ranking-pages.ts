import type { text as en } from '../en/ranking-pages'

export const text: typeof en = {
  all: { title: '引文排名：全部類別', description: '所有期刊在各自 PSC 類別內按 PNCI 排名，合併列出；名次均為類別內名次。' },
  category: (name, code) => ({
    title: `${name}期刊引文排名`,
    description: `${name}（${code}）類別期刊按 PNCI 排名，附引文百分位、引文分區（C-Q1 至 C-Q4）與 POSI Zone。`,
  }),
  edition: year => ({
    title: `${year} 年期刊引文排名`,
    description: `POSI 引文排名 ${year} 年版本：期刊在其 PSC 學科類別內按 PNCI 排名，按發布時原樣保留。`,
  }),
  allCategories: '全部類別',
  editionCategory: (year, name) => ({ title: `${year} 年引文排名：${name}`, description: `POSI ${year} 年${name}引文排名，按發布時原樣保留。` }),
}
