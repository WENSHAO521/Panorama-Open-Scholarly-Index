import type { text as en } from '../en/PublisherBrowser'

export const text: typeof en = {
  filter: '出版社を絞り込む', placeholder: '出版社名で絞り込む', sort: '並べ替え',
  sorts: { journals: '学術誌数の多い順', works: '著作物数の多い順', oa: 'オープンアクセス率の高い順', name: '名称順' },
  count: '社', loading: '、全件を読み込み中',
  cols: { publisher: '出版社', journals: '学術誌', core: 'コア', oa: 'オープンアクセス', doaj: 'DOAJ 収録', works: '著作物数' },
  none: 'この名称に一致する出版社はありません。',
  pagination: 'ページ送り', previous: '前へ', next: '次へ', page: '{page} / {pages} ページ',
}
