import type { text as en } from '../en/CertificationApply'

export const text: typeof en = {
  label: {
    title: '期刊名稱', issn: 'ISSN（印刷版或電子版）', publisher: '出版商', website: '期刊網站', contact: '聯絡信箱',
    prefix: 'Crossref DOI 前綴', board: '編委會頁面', review: '同儕審查政策頁面', fees: 'APC 或收費資訊頁面',
    license: '開放取用或授權政策頁面', ethics: '出版倫理與更正政策頁面',
  },
  help: {
    title: '', issn: '用於在申請前確認期刊已被收錄。', publisher: '', website: '', contact: '審查報告將傳送至此信箱。',
    prefix: '例如 10.12345。', board: '', review: '', fees: '', license: '', ethics: '',
  },
  optional: '（選填）', check: '查核', checking: '查核中',
  badIssn: '請輸入格式如 1234-5678 的 ISSN。', required: '必填項。',
  badUrl: '請輸入以 https:// 開頭的完整網址', badEmail: '請輸入有效的電子信箱地址。',
  found: (via: string, name: string) => <>已透過 {via} 收錄，名稱為「{name}」</>,
  missing: '在 Crossref 與 OpenAlex 中均未找到。請先在 Crossref 註冊 DOI；期刊須先被收錄，方可申請認證。',
  prepare: '生成申請', openMail: '在郵件應用中開啟',
  ready: '您的郵件應用將開啟一封發往 {to} 的申請郵件（英文）。請核對內容後傳送。',
  notSent: '在您於自己的郵件應用中點擊傳送之前，不會傳送任何內容。',
}
