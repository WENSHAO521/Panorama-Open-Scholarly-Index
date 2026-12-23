import { STATUS } from './terms'
import type { text as en } from '../en/CertificateTool'

export const text: typeof en = {
  noDoi: 'DOI を 1 件以上入力してください。', tooMany: '1 通の証明書に記載できる DOI は最大 {max} 件です。{n} 件が入力されました。',
  requester: '申請者名', requesterHelp: '証明書に印字されます。検証リンクには含まれません。',
  affiliation: '所属', optional: '任意', purpose: '用途',
  dois: 'DOI', doisHint: '1 行に 1 件、最大 {max} 件', doisHelp: 'DOI の URL も入力できます。重複は除去されます。',
  checking: '確認中', submit: '確認して発行',
  submitNote: '各 DOI を Crossref、DataCite、Zenodo、OpenAlex および POSI の索引と照合します。Google Scholar は API を提供していないため、各結果に手動確認用の Google Scholar 検索リンクを付けます。',
  results: '確認結果', indexedOf: '{total} 件中 {n} 件が収録済み',
  cols: { doi: 'DOI', publication: '文献', result: '結果' }, noMetadata: 'メタデータなし',
  status: STATUS,
  journalStatus: '学術誌のステータス：{tier} · 出典：{via}', core: 'コアコレクション', indexed: '収録済み',
  none: '入力された DOI に収録済みの学術誌文献がないため、証明書を発行できません。POSI は、Crossref または DataCite に登録されているか OpenAlex に記録されている学術誌文献を収録します。',
  certificate: '証明書', certificateNote: '証明書は、どこでも同一の内容で提示できるよう英語で発行されます。QR コードから開く検証ページは日本語に切り替えられます。',
  verify: '検証', preparing: 'PDF を準備中…', download: 'PDF をダウンロード',
  pdfError: 'このブラウザーでは PDF を作成できませんでした。もう一度試すか、別のブラウザーをご利用ください。',
}
