import type { text as en } from '../en/CertificateView'

export const text: typeof en = {
  title: '収録証明書',
  description: '学術誌文献の検証可能な収録証明書。Crossref、DataCite、Zenodo、OpenAlex および最新の POSI の索引との照合を経て、無料で発行します。',
  crumb: '証明書',
  leadA: '対象となる文献の DOI を入力してください。各 DOI を Crossref、DataCite、Zenodo、OpenAlex および POSI の索引と照合し、収録済みの学術誌文献ごとに、掲載誌がコアコレクションに属するかどうかを明記した証明書を発行します。証明書は QR コードを読み取ることで誰でも検証できます。詳細：',
  how: '証明書の仕組み', leadEnd: '。',
  journalsA: '学術誌向け：', zoneLink: 'Zone 証明書', journalsB: 'は、現行の学術誌ランキングにおける学術誌の POSI Zone を証明します。',
  zoneTitle: 'Zone 証明書',
  zoneDescription: '学術誌の公式 POSI Zone、すなわち PSC 主題分野内の PNCI パーセンタイルに基づく区分を示す、検証可能な証明書。無料で即時に発行します。',
  zoneCrumb: 'Zone',
  zoneLead: 'この証明書は、現行の引用ランキングにおける学術誌の POSI Zone、すなわち PSC 主題分野内の PNCI パーセンタイルに基づく区分を証明します。公式の Zone を持つすべての学術誌が利用でき、QR コードにより誰でも検証できます。詳細：',
  zoneHow: 'Zone 証明書の仕組み',
  verifyTitle: '証明書の検証',
  verifyDescription: 'POSI 収録証明書が改変されておらず、記載された各文献が引き続き収録されていることを検証します。',
  verifyCrumb: '検証',
  verifyLead: '証明書の QR コードからこのページを開くか、検証アドレスを貼り付けてください。',
  zoneVerifyTitle: 'Zone 証明書の検証',
  zoneVerifyDescription: 'POSI Zone 証明書が、現行の学術誌ランキングにおける学術誌の Zone と一致することを検証します。',
  zoneVerifyLead: '証明書の QR コードから開くこのページでは、証明書を学術誌の現行のランキングレコードと照合します。',
}
