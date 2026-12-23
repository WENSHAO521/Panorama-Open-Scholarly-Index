import type { text as en } from '../en/ZoneCertificateTool'

export const text: typeof en = {
  issn: '期刊 ISSN', issnHelpA: '可输入该期刊的任一 ISSN；也可打开期刊页面，选择', issnHelpB: '“POSI Zone 证书”', issnHelpC: '。',
  issue: '出具证书', loading: '加载中', error: '期刊信息加载失败，请检查网络连接后刷新页面。',
  noMatch: '没有与“{key}”匹配的收录期刊。',
  noZone: ' 在当前引文排名版本中没有正式的 POSI Zone，因此无法出具 Zone 证书。Zone 依据期刊在其 PSC 类别内的 PNCI 百分位划定；正式 Zone 要求期刊获得正式排名，且所在类别至少有 50 种参与排名的期刊。',
  status: '查看该期刊的排名状态', statusEnd: '。',
  note: '证书统一使用英文，以确保在任何场合出示时内容一致；扫码打开的验证页面可切换为中文。',
  verify: '验证', preparing: '正在生成 PDF…', download: '下载 PDF',
  pdfError: '当前浏览器无法生成 PDF，请重试或换用其他浏览器。',
}
