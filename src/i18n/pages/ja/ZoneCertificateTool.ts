import type { text as en } from '../en/ZoneCertificateTool'

export const text: typeof en = {
  issn: '学術誌の ISSN', issnHelpA: '学術誌のいずれかの ISSN を入力してください。学術誌のプロフィールを開いて次の項目を選択することもできます：', issnHelpB: 'Zone 証明書', issnHelpC: '。',
  issue: '証明書を発行', loading: '読み込み中', error: '学術誌を読み込めませんでした。接続を確認し、ページを再読み込みしてください。',
  noMatch: '「{key}」に一致する収録誌はありません。',
  noZone: ' は、現行の引用ランキングで公式の POSI Zone を持たないため、Zone 証明書を発行できません。Zone は PSC 分野内における学術誌の PNCI パーセンタイルにより決まり、公式の Zone には、順位付き学術誌が 50 誌以上の分野における公式順位が必要です。',
  status: '学術誌のランキング状態を見る', statusEnd: '。',
  note: '証明書は、どこでも同一の内容で提示できるよう英語で発行されます。', verify: '検証', preparing: 'PDF を準備中…', download: 'PDF をダウンロード',
  pdfError: 'このブラウザーでは PDF を作成できませんでした。もう一度試すか、別のブラウザーをご利用ください。',
}
