import type { text as en } from '../en/CitationFormatter'

export const text: typeof en = {
  notes: {
    psg: 'PSG 저자-연도 인용 형식 - Panorama Scholarly Group의 공식 인용 표준',
    apa: 'APA 제7판 - Publication Manual of the American Psychological Association(7th ed.)',
    mla: 'MLA 제9판 - MLA Handbook(9th ed.), 2021',
    chicago: 'Chicago 제17판 저자-연도 방식 - The Chicago Manual of Style(17th ed.)',
    footnote: '각주 - Chicago 제17판 각주-참고문헌 방식: 처음 인용할 때는 전체 각주, 이후에는 약식 각주',
    gbt: 'GB/T 7714-2015 - 중국 참고문헌 국가 표준',
    bibtex: 'BibTeX 형식 - LaTeX 참고문헌 관리용',
    ris: 'RIS 형식 - Zotero, Mendeley, EndNote, RefWorks와 호환',
  },
  footnote: '각주', inText: '본문 인용', shortNote: '약식 각주', copy: '복사', copied: '복사됨', copyTitle: '클립보드에 복사',
}
