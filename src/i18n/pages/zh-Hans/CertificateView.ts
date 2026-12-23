import type { text as en } from '../en/CertificateView'

export const text: typeof en = {
  title: '收录证书',
  description: '为期刊文献出具可验证的收录证书，经 Crossref、DataCite、Zenodo、OpenAlex 与 POSI 实时索引核查后免费出具。',
  crumb: '证书',
  leadA: '请输入相关文献的 DOI。系统将逐一在 Crossref、DataCite、Zenodo、OpenAlex 与 POSI 索引中核查，并为每篇已收录的期刊文献出具证书，注明其所在期刊是否属于核心合集。任何人均可扫描证书上的二维码进行核验。详见',
  how: '证书说明', leadEnd: '。',
  journalsA: '期刊：', zoneLink: 'POSI Zone 证书', journalsB: '可证明期刊在当前期刊排名中的 POSI Zone（POSI 分区）。',
  zoneTitle: 'POSI Zone 证书',
  zoneDescription: '为期刊出具可验证的正式 POSI Zone（POSI 分区）证书，即期刊在其 PSC 学科类别内的 PNCI 百分位分区。免费并即时出具。',
  zoneCrumb: 'Zone',
  zoneLead: '本证书证明期刊在当前引文排名中的 POSI Zone（POSI 分区），即期刊 PNCI 百分位在其 PSC 学科类别内所处的分区。凡具有正式 Zone 的期刊均可申领，任何人均可通过二维码进行核验。详见',
  zoneHow: 'Zone 证书说明',
  verifyTitle: '证书验证',
  verifyDescription: '核验 POSI 收录证书是否未经改动，以及所列文献是否仍被收录。',
  verifyCrumb: '验证',
  verifyLead: '扫描证书上的二维码即可打开本页，也可粘贴证书的验证地址。',
  zoneVerifyTitle: 'POSI Zone 证书验证',
  zoneVerifyDescription: '核验 POSI Zone 证书是否与期刊在当前期刊排名中的 Zone 相符。',
  zoneVerifyLead: '本页由证书上的二维码打开，依据期刊当前的排名记录核验证书。',
}
