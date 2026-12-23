import type { text as en } from '../en/PublisherViewer'

export const text: typeof en = {
  loading: '出版社を読み込み中', errorTitle: '出版社を読み込めませんでした', missingTitle: '出版社が見つかりません',
  errorBody: '出版社のファイルを読み込めませんでした。接続を確認し、ページを再読み込みしてください。',
  missingBody: id => `キー「${id}」に該当する出版社はありません。`, noKey: '出版社のキーが指定されていません。', browse: '出版社を閲覧',
}
