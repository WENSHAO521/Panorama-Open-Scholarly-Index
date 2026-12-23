import type { text as en } from '../en/RecordView'

export const text: typeof en = {
  illustrative: '僅供示意，n < 5', limited: '樣本有限', adequate: '樣本充足',
  notRecorded: '未記錄：', listSep: '、', notComputed: '未計算', how: '計算方法',
  journals: '期刊', website: '期刊網站', publications: '文獻', json: '記錄 JSON',
  discoveredA: '該期刊已被收錄，但未經認證。此記錄由 POSI 依據開放登記機構的資料建立，尚未經過審閱，請將各欄位視為',
  needsCheck: '待查核', discoveredB: '。該期刊可', apply: '申請認證', end: '。',
  evaluation: '評價狀態', figures: '引文與發文',
  pci: '引文影響力（PCI）', citable: n => `可引文獻 ${n} 篇`, pcs: '引文得分（PCS）', supplementary: '補充指標',
  items: n => `${n} 篇`, articles: '文章數', subject: '學科', notClassified: '尚未分類', confidence: c => ` · 信心度：${({ high: '高', medium: '中', low: '低', verified: '已核實' } as Record<string, string>)[c] ?? c}`,
  openalexStats: (citedness, h, date) => <>OpenAlex 來源統計（登記機構數值，並非 POSI 指標）：兩年平均被引率{' '}{citedness}，h 指數{' '}{h}，取得於 {date}。</>,
  more: '該期刊的更多服務', certificate: '收錄證書', history: '排名歷史', details: '記錄詳情',
  identity: '基本資訊', declared: '出版方自行聲明',
  declaredIntro: '由期刊自行陳述。POSI 將其記為自行聲明資訊，不作為測量結果呈現。',
  noApc: '不收取 APC', apcStated: (link, date) => <>依據{link}的說明，查核於 {date}</>, apcLink: '期刊網站',
  observed: '登記機構數值與計算值', unknown: '未知', yes: '是', no: '否',
  pqf: 'PQF 分項指標', pqfFactors: ['期刊透明度', '後設資料品質', '編輯治理', '技術可發現性', '引文可見度', '研究誠信'],
  cite: '引用本記錄', verification: '核驗狀態：', freshness: '時效：', updated: d => `更新於 ${d}。`, unknownDate: '未知',
  howStates: '狀態的判定方法',
}
