import type { text as en } from '../en/JournalSearch'

export const text: typeof en = {
  label: 'すべての学術誌を検索',
  placeholder: '誌名または ISSN',
  submit: '検索',
  results: '学術誌の検索結果',
  error: '学術誌の索引を読み込めませんでした。接続を確認して、もう一度お試しください。',
  none: '「{q}」に一致する収録誌はありません。誌名の別の語または ISSN をお試しください。',
  top: '{total} 誌中、誌名の一致度が高い {shown} 誌を表示しています。語を追加すると絞り込めます。',
  one: '1 誌',
  many: '{n} 誌',
  works: '著作物 {n} 件',
  clearFilters: '絞り込みを解除',
  openAccess: 'オープンアクセス',
}
