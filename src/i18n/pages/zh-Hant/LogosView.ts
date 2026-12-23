import type { text as en } from '../en/LogosView'

export const text: typeof en = {
  title: '標誌與期刊徽章',
  description: '供期刊網站使用的 POSI 官方徽章：所有已收錄期刊可使用「Indexed in POSI」徽章，經認證期刊可使用核心合集徽章。提供 SVG 與 PNG 格式、嵌入程式碼及使用規範。',
  lead: '被 POSI 收錄的期刊可在其網站上展示 POSI 徽章。徽章分兩種：一種適用於所有已收錄期刊，另一種僅限入選核心合集的認證期刊。兩種徽章均連結至該期刊的 POSI 頁面，任何人都可在該頁面核實期刊的目前狀態。',
  style: { hl: '橫式，淺色', hd: '橫式，深色', sl: '直式，淺色', sd: '直式，深色', mono: '橫式，黑色（印刷用）', logo: '標誌', logoWhite: '標誌，白色', mark: '圖形標' },
  which: '如何選擇徽章', indexed: 'Indexed in POSI（已收錄）', core: '核心合集',
  indexedBody: '適用於 POSI 索引中的任何期刊，即所有 ISSN 已在 Crossref 註冊或由 OpenAlex 描述的期刊。請將其連結至期刊的 POSI 頁面。',
  findJournal: '尋找您的期刊', end: '。',
  coreBodyA: '僅限目前入選', coreLink: '核心合集',
  coreBodyB: '的認證期刊使用，並須連結至該期刊的 POSI 記錄。認證失效後必須撤下。其他期刊可',  apply: '申請認證',
  embed: '嵌入程式碼',
  embedLead: '選擇您的期刊和徽章樣式，然後將程式碼貼上到網站的頁腳或側欄。圖片由 POSI 提供，徽章設計更新時會自動同步。',
  rules: '徽章使用規範',
  ruleItems: [
    '每個徽章都須連結至該期刊本身的 POSI 頁面，以便讀者核實其狀態。嵌入程式碼已包含此連結。',
    '請按原樣使用檔案，不得改色、重繪、拉伸、裁剪或增添內容，也不得與其他標誌組合使用。',
    '橫式徽章顯示寬度不小於 180 像素，直式徽章不小於 120 像素；四周留白不小於徽章高度的四分之一。',
    '深色背景上請使用深色版本；只能單色印刷時請使用黑色版本。',
    '核心合集徽章僅可在期刊處於認證有效期內展示。認證失效或被撤銷後，須改用「Indexed in POSI」徽章。',
    '徽章僅表明收錄與認證狀態，並不表示 POSI 認可期刊的內容，也不得以此名義展示。',
  ],
  reportB: '告知我們。', reportA: '如發現徽章的使用與其所示狀態不符（例如未獲認證的期刊使用核心合集徽章），請透過', contact: '聯絡頁面',
  logo: 'POSI 標誌', logoLead: '用於介紹 POSI 的出版物、簡報和新聞稿。期刊請使用上方的期刊徽章。',
}
