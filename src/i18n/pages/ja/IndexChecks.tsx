import type { text as en } from '../en/IndexChecks'

export const text: typeof en = {
  title: '他の索引を確認', listName: 'Scopus 収録誌リスト', searchIssn: 'Scopus で検索する ISSN：', copyIssn: 'ISSN をコピー', copied: 'コピーしました', copy: 'コピー',
  inPubmed: id => <>PubMed の学術誌リストに収録、NLM ID {id}。MEDLINE への収録状況は NLM Catalog のページに記載されています。</>,
  notPubmed: 'PubMed の学術誌リストに見つかりません',
  note: 'Clarivate の Master Journal List、Scopus および NLM Catalog を開きます。POSI はこれら 3 者から独立しています。Scopus と PubMed の状況は、Elsevier と NLM が公開した学術誌リストの記載によります。',
  sep: '、', latest: '最新',
  scopus: {
    none: 'Scopus 収録誌リストに見つかりません（このリストは Scopus の全収録誌を含むものではありません）',
    a: d => `Scopus に収録中${d ? `（収録開始：${d}）` : ''}`,
    i: d => `Scopus での収録は終了${d ? `（収録終了：${d}）` : ''}`,
    x: d => `Scopus が収録を中止${d ? `（${d}）` : ''}`,
    c: d => `Scopus が採択、収録準備中${d ? `（採択：${d}）` : ''}`,
  },
}
