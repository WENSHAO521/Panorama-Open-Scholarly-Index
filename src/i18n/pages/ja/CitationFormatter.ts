import type { text as en } from '../en/CitationFormatter'

export const text: typeof en = {
  notes: {
    psg: 'PSG 著者・出版年方式 - Panorama Scholarly Group の公式引用標準',
    apa: 'APA 第 7 版 - Publication Manual of the American Psychological Association (7th ed.)',
    mla: 'MLA 第 9 版 - MLA Handbook (9th ed.), 2021',
    chicago: 'Chicago 第 17 版 著者・出版年方式 - The Chicago Manual of Style (17th ed.)',
    footnote: '脚注 - Chicago 第 17 版 脚注・参考文献方式：初出時は完全な脚注、2 回目以降は短縮脚注',
    gbt: 'GB/T 7714-2015 - 参考文献に関する中国の国家標準',
    bibtex: 'BibTeX 形式 - LaTeX の文献管理用',
    ris: 'RIS 形式 - Zotero、Mendeley、EndNote、RefWorks に対応',
  },
  footnote: '脚注', inText: '本文中の引用', shortNote: '短縮脚注', copy: 'コピー', copied: 'コピーしました', copyTitle: 'クリップボードにコピー',
}
