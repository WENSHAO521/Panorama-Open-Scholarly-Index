import type { text as en } from '../en/JournalRecordView'

export const text: typeof en = {
  notFound: '未找到记录',
  description: (j: string) => `${j}的 POSI 期刊记录：标识符、核心合集状态、PQF、AJR 评级（核心合集期刊）、PNCI 引文排名与数据溯源。`,
  profile: '逐年发文量与被引量', zone: 'POSI Zone 证书', certification: '认证证书（PDF）',
}
