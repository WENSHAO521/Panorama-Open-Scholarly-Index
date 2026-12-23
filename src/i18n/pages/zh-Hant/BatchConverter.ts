import type { text as en } from '../en/BatchConverter'

export const text: typeof en = {
  sourceNote: {
    doi: '', none: '',
    search: '透過標題檢索匹配，請核對是否為所需文獻',
    input: '依據您輸入的內容生成，未經 Crossref 核驗',
  },
  failed: '轉換失敗，請檢查網路連線後重試。',
  converting: '正在轉換 {done} / {total}…', converted: '已轉換 {n} 條', notFound: ' · {n} 條未找到',
  outputFormat: '輸出格式', sort: '按字母排序', copyAll: '全部複製', copied: '已複製', download: '下載',
  shortNote: '簡注', inText: '文內引用', byHand: '以下條目未找到，請手動轉換',
}
