import { PQF_FACTORS } from './terms'
import type { text as en } from '../en/RecordView'

export const text: typeof en = {
  illustrative: '参考値、n < 5', limited: '限られた標本', adequate: '十分な標本',
  notRecorded: '記録なし：', listSep: '、', notComputed: '未算出', how: '算出方法',
  journals: '学術誌', website: '学術誌のウェブサイト', publications: '文献', json: 'レコード JSON',
  discoveredA: 'この学術誌は収録済みですが、認証されていません。このレコードは POSI がオープンな登録機関のデータから作成したもので、審査は行っていません。各項目の扱い：',
  needsCheck: '要確認', discoveredB: '。学術誌向けの手続き：', apply: '認証を申請', end: '。',
  evaluation: '評価の状況', figures: '引用と出版実績',
  pci: '引用影響度（PCI）', citable: n => `引用対象文献 ${n} 件`, pcs: '引用スコア（PCS）', supplementary: '補足的な指標',
  items: n => `文献 ${n} 件`, articles: '論文数', subject: '主題', notClassified: '未分類', confidence: c => ` · 信頼度：${({ high: '高', medium: '中', low: '低', verified: '確認済み' } as Record<string, string>)[c] ?? c}`,
  openalexStats: (citedness, h, date) => <>OpenAlex のソース統計（登録機関の値であり、POSI の指標ではありません）：2 年平均被引用度{' '}{citedness}、h 指数{' '}{h}、取得日 {date}。</>,
  more: 'この学術誌に関するサービス', certificate: '収録証明書', history: 'ランキングの履歴', details: 'レコードの詳細',
  identity: '基本情報', declared: '出版社の申告情報',
  declaredIntro: '学術誌が自ら述べた内容です。POSI はこれを申告情報として記録し、測定結果としては提示しません。',
  noApc: 'APC なし', apcStated: (link, date) => <>{link}の記載による、確認日 {date}</>, apcLink: '学術誌のウェブサイト',
  observed: '登録機関の値と算出値', unknown: '不明', yes: 'はい', no: 'いいえ',
  pqf: 'PQF の下位要素', pqfFactors: PQF_FACTORS,
  cite: 'このレコードを引用', verification: '検証状態：', freshness: '新しさ：', updated: d => `更新日：${d}。`, unknownDate: '不明',
  howStates: '状態の付与方法',
}
