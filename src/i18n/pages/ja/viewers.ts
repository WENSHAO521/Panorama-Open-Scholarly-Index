import type { ViewerMeta } from '@/i18n/viewer-meta'

export const viewers: ViewerMeta = {
  compare: { title: '学術誌の比較', description: '最大 4 誌について、POSI が記録した情報、指標および引用ランキングを並べて比較します。' },
  institutions: { title: '研究機関', description: 'Research Organization Registry（ROR）から、永続的な ROR ID が付与された研究機関を検索します。' },
  publisher: { title: '出版社', description: 'POSI の収録誌を発行する出版社。公開データファイルに基づいてブラウザーで表示します。' },
  status: { title: '稼働状況', description: 'POSI のデータ層とブラウザーから呼び出す学術サービスをリアルタイムで確認し、現在のビルドのデータスナップショットと評価リリースを表示します。' },
  work: { title: '文献', description: '文献の詳細：著者、抄録、学術誌、被引用数、およびそのまま使用できる引用形式。' },
  workspace: { title: '研究ワークスペース', description: '保存した文献、タグ、メモ、保存した検索条件および検索履歴を、ブラウザー（IndexedDB）内にのみ保管するワークスペース。BibTeX、RIS および CSL-JSON の読み込みと書き出しに対応しています。' },
}
