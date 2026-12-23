import type { text as en } from '../en/ZoneCertificateVerifier'

export const text: typeof en = {
  incomplete: '此验证地址不完整。请扫描证书上的二维码打开，或复制印在二维码下方的完整地址。',
  loadError: '无法加载期刊记录。请检查网络连接后刷新页面。',
  validTitle: '证书有效',
  validBody: '证书编号与其出具日期及期刊在当前排名版本中的 Zone 相符。',
  mismatchTitle: '与当前排名不符',
  mismatchBody: '证书编号与期刊当前的 Zone 不符。可能是自出具之日起 Zone 已发生变化（引文排名每年 12 月发布新版），证书出具于已停用的基于 PCS 的 Zone 试行阶段（2026 年 9 月 28 日之前），或证书已被改动。下方显示期刊当前的 Zone；可在期刊概况页面重新出具证书。',
  noJournal: '没有已收录期刊与此地址中的 ISSN 相符。',
  number: '证书编号', issued: '出具日期', journal: '期刊', zoneToday: '当前 Zone',
  share: { 1: '前 5%', 2: '前 5%–20%', 3: '前 20%–50%', 4: '后 50%' },
  inA: '，类别：', rank: '排名',
  noZone: '在当前引文排名版本中没有正式 Zone',
  footer: '证书编号根据出具日期和期刊当前的 Zone 重新计算，因此只要 Zone 不变，无论期刊在 Zone 内的排名如何变动，证书都保持有效。',
  how: 'Zone 证书说明', end: '。',
}
