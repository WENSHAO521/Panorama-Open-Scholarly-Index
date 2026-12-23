import type { text as en } from '../en/JournalRecordView'

export const text: typeof en = {
  notFound: 'レコードが見つかりません',
  description: j => `${j} の POSI 学術誌レコード：識別子、コアコレクションの収録状況、PQF、AJR 評価（コア収録誌）、PNCI 引用ランキングおよび来歴。`,
  profile: '年別の文献数と被引用数', zone: 'Zone 証明書', certification: '認証証明書（PDF）',
}
