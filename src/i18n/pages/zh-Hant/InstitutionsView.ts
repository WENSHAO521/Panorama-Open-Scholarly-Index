import type { text as en } from '../en/InstitutionsView'

export const text: typeof en = {
  title: '機構',
  intro: '檢索研究機構註冊庫（ROR），涵蓋大學、研究機構、資助機構等研究組織，每條記錄都有持久的 ROR ID。記錄按 ROR 原樣展示；POSI 不對機構排名，也不合併記錄。也可以直接貼上 ROR ID。',
  placeholder: '機構名稱或 ROR ID', search: '檢索',
  loading: '正在檢索 ROR…', error: 'ROR 未回應。這是未知狀態，不等於無結果，可重新檢索。',
  none: '沒有 ROR 記錄與該名稱匹配。', notFound: '沒有該 ID 的 ROR 記錄。',
  results: 'ROR 中共 {n} 條記錄', page: '第 {page} 頁', previous: '上一頁', next: '下一頁',
  empty: '輸入機構名稱以檢索 ROR。',
  types: '類型', place: '所在地', established: '成立年份', status: '狀態',
  alsoKnown: '其他記錄名稱', website: '網站', domains: '域名',
  externalIds: '其他識別碼', relationships: '關聯機構',
  source: '來源：ROR（api.ror.org），CC0。查詢由您的瀏覽器直接傳送給 ROR。',
}
