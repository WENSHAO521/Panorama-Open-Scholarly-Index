import type { text as en } from '../en/JournalSearch'

export const text: typeof en = {
  label: '檢索全部期刊',
  placeholder: '期刊名稱或 ISSN',
  submit: '檢索',
  results: '期刊檢索結果',
  error: '期刊索引載入失敗，請檢查網路連線後重試。',
  none: '沒有與「{q}」匹配的收錄期刊。請嘗試題名中的其他詞語，或輸入 ISSN。',
  top: '共 {total} 種期刊，顯示題名最接近的前 {shown} 種。增加檢索詞可縮小範圍。',
  one: '1 種期刊',
  many: '{n} 種期刊',
  works: '{n} 篇文獻',
  clearFilters: '清除篩選',
  openAccess: '開放取用',
}
