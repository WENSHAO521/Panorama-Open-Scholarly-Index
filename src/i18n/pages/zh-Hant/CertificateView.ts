import type { text as en } from '../en/CertificateView'

export const text: typeof en = {
  title: '收錄證書',
  description: '為期刊文獻出具可驗證的收錄證書，經 Crossref、DataCite、Zenodo、OpenAlex 與 POSI 即時索引查核後免費出具。',
  crumb: '證書',
  leadA: '請輸入相關文獻的 DOI。系統將逐一在 Crossref、DataCite、Zenodo、OpenAlex 與 POSI 索引中查核，並為每篇已收錄的期刊文獻出具證書，註明其所在期刊是否屬於核心合集。任何人均可掃描證書上的 QR 碼進行核驗。詳見',
  how: '證書說明', leadEnd: '。',
  journalsA: '期刊：', zoneLink: 'POSI Zone 證書', journalsB: '可證明期刊在目前期刊排名中的 POSI Zone（POSI 分區）。',
  zoneTitle: 'POSI Zone 證書',
  zoneDescription: '為期刊出具可驗證的正式 POSI Zone（POSI 分區）證書，即期刊在其 PSC 學科類別內的 PNCI 百分位分區。免費並即時出具。',
  zoneCrumb: 'Zone',
  zoneLead: '本證書證明期刊在目前引文排名中的 POSI Zone（POSI 分區），即期刊 PNCI 百分位在其 PSC 學科類別內所處的分區。凡具有正式 Zone 的期刊均可申領，任何人均可透過 QR 碼進行核驗。詳見',
  zoneHow: 'Zone 證書說明',
  verifyTitle: '證書驗證',
  verifyDescription: '核驗 POSI 收錄證書是否未經改動，以及所列文獻是否仍被收錄。',
  verifyCrumb: '驗證',
  verifyLead: '掃描證書上的 QR 碼即可開啟本頁，也可貼上證書的驗證地址。',
  zoneVerifyTitle: 'POSI Zone 證書驗證',
  zoneVerifyDescription: '核驗 POSI Zone 證書是否與期刊在目前期刊排名中的 Zone 相符。',
  zoneVerifyLead: '本頁由證書上的 QR 碼開啟，依據期刊目前的排名記錄核驗證書。',
}
