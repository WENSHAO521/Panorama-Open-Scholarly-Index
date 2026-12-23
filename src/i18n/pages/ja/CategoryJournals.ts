import type { text as en } from '../en/CategoryJournals'

export const text: typeof en = {
  byLetter: '頭文字別', filter: '学術誌を絞り込む', placeholder: '誌名、出版社または ISSN で絞り込む',
  oa: 'オープンアクセス', doaj: 'DOAJ 収録', coreOnly: 'コアのみ', sort: '並べ替え', mostWorks: '著作物数の多い順', titleAz: '誌名順',
  count: ' 誌', startingWith: '（頭文字：{letter}）', digit: '数字または記号', ofTotal: '（この分野の {total} 誌中）',
  loadFailed: '学術誌一覧を読み込めませんでした。', loading: '学術誌を読み込み中',
  cols: { journal: '学術誌', issn: 'ISSN', country: '国', works: '著作物数', access: 'アクセス', status: 'ステータス' },
  core: 'コア', indexed: '収録済み', none: '条件に一致する学術誌はありません。',
  pagination: 'ページ送り', previous: '前へ', next: '次へ', page: '{page} / {pages} ページ',
}
