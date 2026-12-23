import type { text as en } from '../en/CitationFormatter'

export const text: typeof en = {
  notes: {
    psg:     'PSG 著者-出版年引文格式：Panorama Scholarly Group 的官方引文标准',
    apa:     'APA 第 7 版：《美国心理学会出版手册》（第 7 版）',
    mla:     'MLA 第 9 版：《MLA 手册》（第 9 版），2021 年',
    chicago: 'Chicago 第 17 版著者-出版年制：《芝加哥格式手册》（第 17 版）',
    footnote: '脚注：Chicago 第 17 版注释-参考文献体系。首次引用时使用完整注释，再次引用时使用简注',
    gbt:     'GB/T 7714-2015：中国国家标准《信息与文献 参考文献著录规则》',
    bibtex:  'BibTeX 格式：用于 LaTeX 参考文献管理',
    ris:     'RIS 格式：兼容 Zotero、Mendeley、EndNote 与 RefWorks',
  },
  footnote: '脚注', inText: '文内引用', shortNote: '简注', copy: '复制', copied: '已复制', copyTitle: '复制到剪贴板',
}
