// Traditional Chinese names of the record states and fields shown on journal records. English comes from
// lib/records and lib/schema; the keys here mirror theirs.
import type { Collection, Freshness, Verification } from '@/lib/records'
import type { Basis } from '@/lib/schema'

export const COLLECTIONS_ZH_HANT: Record<Collection, { label: string; description: string }> = {
  core: {
    label: '核心合集',
    description: '已認證。期刊已申請認證並通過 PQF 編輯審查。核心合集期刊可展示 POSI 核心合集徽章；其引文排名與所有期刊適用相同規則。',
  },
  curated: { label: '已收錄，精選記錄', description: '已收錄。POSI 持有該期刊的精選記錄及永久 POSI-J 編號。未經認證，不屬於核心合集。' },
  benchmark: { label: '已收錄，Benchmark 參照集', description: '已收錄。同時屬於 POSI 用以檢驗其方法的 Global Benchmark 參照集。' },
  discovered: { label: '已收錄，精選記錄', description: '已收錄。POSI 持有該期刊的精選記錄及永久 POSI-J 編號，記錄依據 DOAJ、Crossref 與 OpenAlex 建立。' },
}

export const VERIFICATION_ZH_HANT: Record<Verification, { label: string; rule: string }> = {
  VERIFIED: { label: '已核驗', rule: '已查核永久識別碼（ISSN、DOI 前綴），並依據 PQF 審閱了出版方證據。' },
  PARTIALLY_VERIFIED: { label: '部分核驗', rule: 'ISSN 已對應到 OpenAlex 來源記錄；期刊層面的證據未經 POSI 審閱。' },
  NEEDS_CHECK: { label: '待查核', rule: '採集自開放登記機構，內容合理，但未經獨立確認。請勿用於需要高可信度的陳述。' },
  REJECTED: { label: '已否決', rule: '無法確認，或證據與註冊記錄相矛盾。僅作為審計記錄保留。' },
}

export const FRESHNESS_ZH_HANT: Record<Freshness, { label: string; rule: string }> = {
  CURRENT: { label: '最新', rule: '記錄在資料截止日期前 6 個月內更新過。' },
  AGING: { label: '較舊', rule: '記錄最後更新於資料截止日期前 6–12 個月。' },
  STALE: { label: '過時', rule: '記錄最後更新於資料截止日期前 12 個月以上，有待更新。' },
  UNKNOWN: { label: '未知', rule: '記錄沒有可靠的更新時間戳。' },
}

export const BASIS_ZH_HANT: Record<Basis, { label: string; description: string }> = {
  identifier: { label: '識別碼', description: '永久識別碼，盡可能與簽發登記機構核對。' },
  declared: { label: '自行聲明', description: '出版方關於自身的陳述（網站、作者指南），未經獨立測量。' },
  registry: { label: '登記機構', description: '原樣取自開放學術登記機構（Crossref、OpenAlex、DOAJ、ISSN Portal）。' },
  computed: { label: '計算', description: '由 posi-engine 依據有版本號的公開規範，從註冊資料計算得出。' },
  curated: { label: '編輯整理', description: '依據 POSI 收錄規則賦值（例如准入門檻、Benchmark 遴選）。' },
}

/** Field labels shown on a journal record, by schema key. */
export const FIELD_LABEL_ZH_HANT: Record<string, string> = {
  posi_id: 'POSI ID', title: '刊名', alternate_titles: '又名', issn_online: 'eISSN', issn_print: 'pISSN',
  openalex_source_id: 'OpenAlex 來源', publisher: '出版商', registration_country: 'ISSN 註冊國家/地區',
  country: '自行聲明國家/地區', language: '語言', frequency: '出版頻率', open_access: '開放取用', license: '授權條款',
  peer_review_type: '同儕審查', doaj_status: 'DOAJ 狀態', website_url: '網站', apc: '文章處理費（APC）', article_count: '文章數',
}

/** Field sources as the schema states them; only the words are translated, registry names stay as they are. */
export function fieldSourceZhHant(source: string): string {
  return source.replace(/\bPublisher\b/g, '出版方').replace(/\bJournal website\b/g, '期刊網站')
}

/** What each schema field means (record schema page), by schema key. */
export const FIELD_DESCRIPTION_ZH_HANT: Record<string, string> = {
  posi_id: '永久 POSI 識別碼，從不重複使用，也從不重新分配。',
  journal_code: '用於記錄路徑（/journal/<code>/）的 URL 安全鍵。',
  title: '在 ISSN Portal 註冊的期刊刊名。',
  alternate_titles: '期刊的其他名稱：曾用名、譯名、縮寫及其他變體，例如期刊更名後仍滯後的 Crossref/OpenAlex 刊名。可檢索，但從不作為顯示刊名。',
  issn_online: '電子版 ISSN。未註冊時為 null，從不推測。',
  issn_print: '印刷版 ISSN。未註冊時為 null。',
  openalex_source_id: 'ISSN 所對應的 OpenAlex 來源記錄。',
  publisher: '註冊的出版商名稱。',
  registration_country: 'ISSN 註冊國家/地區，不一定是期刊實際營運所在地。',
  country: '出版方自行聲明的營運所在國家/地區。',
  language: '主要出版語言。',
  frequency: '自行聲明出版頻率，實際出版節奏可能不同。',
  open_access: '期刊是否被記錄為完全開放取用。未知時為 null，例如 DOAJ 未收錄、且無其他來源說明的期刊。',
  license: '文章預設授權條款。',
  peer_review_type: '自行聲明的同儕審查模式。POSI 不直接觀察審查過程。',
  doaj_status: 'listed · application_submitted · not_listed · null（未查核）。',
  website_url: '期刊主頁。',
  apc: '期刊在其網站上公布的 APC，附公布頁面及 POSI 查核日期。金額為 0 表示期刊聲明不收取 APC。POSI 未找到公布的 APC 時不含此欄位。',
  article_count: '期刊已發表的作品數：取 OpenAlex 每日更新的作品數；OpenAlex 未收錄的期刊，取 Crossref 中以該期刊 ISSN 註冊的 DOI 數量。期刊目錄與期刊頁顯示同一數字。',
  psc_category: '依據期刊 OpenAlex 主題分佈得出的 POSI 學科分類（PSC）類別。',
  psc_confidence: 'high · low。low 表示沒有單一主題佔主導，常見於多學科期刊。',
  pqf: '編輯遴選證據得分，含六個子因子。僅用作核心合集的准入門檻。',
  early_stage_rating: '生命週期階段；對於創刊 12–59 個月且可評級的期刊，還包括其 AJR-E 得分與評級。僅限核心合集期刊。空欄位從不以估計值填充。',
  mature_rating: '對於創刊 60 個月及以上的期刊：其 AJR-M 評級狀態、可評級時的得分與評級、模型版本及評級日期。僅限核心合集期刊；自 AJR-M-1.2 起發布。',
  collection: 'core · curated · benchmark · discovered。僅 core 為已認證；curated 為核心合集以外的 POSI 精選記錄。',
  verification: 'VERIFIED · PARTIALLY_VERIFIED · NEEDS_CHECK · REJECTED。',
  updated_at: '記錄中任一欄位最後一次變更的時間。',
}

/** Notes on the one-letter keys of the index files, by key. */
export const INDEX_NOTE_ZH_HANT: Record<string, string> = {
  i: '陣列，電子版在前，已去重', co: '統一為英文顯示名稱', u: '僅日期',
}
