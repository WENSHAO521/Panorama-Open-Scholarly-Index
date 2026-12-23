import type { text as en } from '../en/SubjectsView'

export const text: typeof en = {
  title: '學科類別',
  description: 'POSI 學科分類體系（PSC）：6 個學科大類、42 個學科類別，並列出各類別的收錄期刊數與參與排名期刊數。',
  journals: '期刊',
  lead: 'POSI 學科分類體系（PSC）{version} 參照經濟合作與發展組織（OECD）的研究與發展領域分類（FORD），將期刊劃分為 {domains} 個學科大類和 {cats} 個學科類別。期刊在各自類別內參與排名。期刊的歸類方法詳見',
  methodology: '評價方法',
  leadEnd: '。',
  cols: { code: '代碼', category: '學科類別', indexed: '收錄期刊', ranked: '參與排名', core: '核心合集' },
  rankings: '排名',
  other: '其他分組',
  multi: '多學科',
  multiNote: '刊載內容橫跨多個學科大類的綜合性期刊。此類期刊在全部期刊範圍內排名，不按類別排名。',
  unclassified: '尚未分類',
  unclassifiedNote: '暫無學科資訊的期刊，通常僅在 Crossref 註冊。',
}
