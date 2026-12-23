import type { text as en } from '../en/JournalRecordView'

export const text: typeof en = {
  notFound: '未找到記錄',
  description: (j: string) => `${j}的 POSI 期刊記錄：識別碼、核心合集狀態、PQF、AJR 評級（核心合集期刊）、PNCI 引文排名與資料溯源。`,
  profile: '逐年發文量與被引量', zone: 'POSI Zone 證書', certification: '認證證書（PDF）',
}
