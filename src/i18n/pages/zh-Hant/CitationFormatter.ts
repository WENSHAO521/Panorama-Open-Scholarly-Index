import type { text as en } from '../en/CitationFormatter'

export const text: typeof en = {
  notes: {
    psg:     'PSG 著者-出版年引文格式：Panorama Scholarly Group 的官方引文標準',
    apa:     'APA 第 7 版：《美國心理學會出版手冊》（第 7 版）',
    mla:     'MLA 第 9 版：《MLA 手冊》（第 9 版），2021 年',
    chicago: 'Chicago 第 17 版著者-出版年制：《芝加哥格式手冊》（第 17 版）',
    footnote: '腳註：Chicago 第 17 版註釋-參考文獻體系。首次引用時使用完整註釋，再次引用時使用簡注',
    gbt:     'GB/T 7714-2015：中國國家標準《資訊與文獻 參考文獻著錄規則》',
    bibtex:  'BibTeX 格式：用於 LaTeX 參考文獻管理',
    ris:     'RIS 格式：相容 Zotero、Mendeley、EndNote 與 RefWorks',
  },
  footnote: '腳註', inText: '文內引用', shortNote: '簡注', copy: '複製', copied: '已複製', copyTitle: '複製到剪貼板',
}
