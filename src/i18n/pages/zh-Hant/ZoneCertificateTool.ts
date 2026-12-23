import type { text as en } from '../en/ZoneCertificateTool'

export const text: typeof en = {
  issn: '期刊 ISSN', issnHelpA: '可輸入該期刊的任一 ISSN；也可開啟期刊頁面，選擇', issnHelpB: '「POSI Zone 證書」', issnHelpC: '。',
  issue: '出具證書', loading: '載入中', error: '期刊資訊載入失敗，請檢查網路連線後重新整理頁面。',
  noMatch: '沒有與「{key}」匹配的收錄期刊。',
  noZone: ' 在目前引文排名版本中沒有正式的 POSI Zone，因此無法出具 Zone 證書。Zone 依據期刊在其 PSC 類別內的 PNCI 百分位劃定；正式 Zone 要求期刊獲得正式排名，且所在類別至少有 50 種參與排名的期刊。',
  status: '檢視該期刊的排名狀態', statusEnd: '。',
  note: '證書統一使用英文，以確保在任何場合出示時內容一致；掃碼開啟的驗證頁面可切換為繁體中文。',
  verify: '驗證', preparing: '正在生成 PDF…', download: '下載 PDF',
  pdfError: '目前瀏覽器無法生成 PDF，請重試或換用其他瀏覽器。',
}
