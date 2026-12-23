import type { text as en } from '../en/CertificationApply'

export const text: typeof en = {
  label: {
    title: '誌名', issn: 'ISSN（印刷版または電子版）', publisher: '出版社', website: '学術誌のウェブサイト', contact: '連絡先メールアドレス',
    prefix: 'Crossref DOI プレフィックス', board: '編集委員会のページ', review: '査読方針のページ', fees: 'APC または費用に関するページ',
    license: 'オープンアクセスまたはライセンス方針のページ', ethics: '出版倫理および訂正方針のページ',
  },
  help: {
    title: '', issn: '申請前に学術誌が収録済みであることを確認するために使用します。', publisher: '', website: '', contact: '評価報告書の送付先です。',
    prefix: '例：10.12345。', board: '', review: '', fees: '', license: '', ethics: '',
  },
  optional: ' 任意', check: '確認', checking: '確認中',
  badIssn: '1234-5678 の形式で ISSN を入力してください。', required: '必須項目です。',
  badUrl: 'https:// で始まる完全なアドレスを入力してください。', badEmail: '有効なメールアドレスを入力してください。',
  found: (via, name) => <>{via} により収録済み：「{name}」</>,
  missing: 'Crossref と OpenAlex に見つかりません。先に Crossref で DOI を登録してください。認証の前に学術誌が収録されている必要があります。',
  prepare: '申請書を作成', openMail: 'メールで開く',
  ready: '{to} 宛ての申請書がメールアプリで開きます。内容を確認して送信してください。',
  notSent: 'メールアプリで送信するまで、何も送信されません。',
}
