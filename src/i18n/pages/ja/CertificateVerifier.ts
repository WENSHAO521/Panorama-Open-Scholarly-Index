import { STATUS } from './terms'
import type { text as en } from '../en/CertificateVerifier'

export const text: typeof en = {
  verdict: {
    valid: { title: '有効な証明書', body: '証明書は改変されておらず、記載されたすべての文献が現在 POSI に収録されています。' },
    changed: { title: '真正だがステータスに変更あり', body: '証明書は改変されていませんが、記載された文献のうち 1 件以上が現在は収録されていません。以下の項目をご確認ください。' },
    tampered: { title: '無効', body: '証明書番号が発行日、スナップショットおよび文献一覧と一致しません。証明書が改変されているか、リンクが不完全です。' },
  },
  status: STATUS,
  badAddress: 'QR コードの下に印字された検証アドレス全体を貼り付けてください。',
  address: '検証アドレス',
  addressHelp: 'すべての証明書の下部に印字されています。QR コードを読み取ると同じアドレスが開きます。',
  verify: '検証',
  number: '証明書番号', issued: '発行日', snapshot: 'データスナップショット', missing: 'なし',
  recheckedA: '（現在のスナップショットで再確認：', recheckedB: '）',
  integrity: '内容の完全性',
  integrityOk: '番号は発行日、スナップショットおよび文献一覧と一致', integrityBad: '番号が内容と不一致', checking: '確認中',
  publication: '文献', accession: '受入番号', statusToday: '現在のステータス',
  journalStatus: '学術誌のステータス：', core: 'コアコレクション', indexed: '収録済み', via: ' · 出典：',
  footer: '検証では、証明書の内容から番号を再計算し、各文献を Crossref、DataCite、Zenodo、OpenAlex および現在の POSI の索引と再照合します。申請者名はリンクに含まれず、検証の対象外です。',
  how: '証明書の仕組み', end: '。',
}
