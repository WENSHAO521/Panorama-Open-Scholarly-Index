import type { text as en } from '../en/BatchConverter'

export const text: typeof en = {
  sourceNote: {
    doi: '', none: '',
    search: '標題検索による結果 - 該当する文献かどうかの確認が必要',
    input: '入力内容から作成、Crossref との照合なし',
  },
  failed: '変換できませんでした。接続を確認して、もう一度お試しください。',
  converting: '変換中 {done} / {total}…', converted: '{n} 件を変換', notFound: ' · {n} 件は見つかりません',
  outputFormat: '出力形式', sort: '文字順に並べ替え', copyAll: 'すべてコピー', copied: 'コピーしました', download: 'ダウンロード',
  shortNote: '短縮脚注', inText: '本文中の引用', byHand: '見つかりません - 手動での変換が必要',
}
