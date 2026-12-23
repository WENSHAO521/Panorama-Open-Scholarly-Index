import type { text as en } from '../en/RecordViewer'

export const text: typeof en = {
  loading: 'レコードを読み込み中', errorTitle: 'レコードを読み込めませんでした', missingTitle: 'レコードが見つかりません',
  errorBody: 'レコードのファイルを読み込めませんでした。接続を確認し、ページを再読み込みしてください。',
  missingBody: code => `キー「${code}」に該当するレコードはありません。`, noKey: 'レコードのキーが指定されていません。', browse: 'レコードを閲覧',
}
