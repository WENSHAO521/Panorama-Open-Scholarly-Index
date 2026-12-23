import { ZONE_SHARE } from './terms'
import type { text as en } from '../en/ZoneCertificateVerifier'

export const text: typeof en = {
  incomplete: '検証アドレスが不完全です。証明書の QR コードから開くか、その下に印字されたアドレス全体をコピーしてください。',
  loadError: '学術誌レコードを読み込めませんでした。接続を確認し、ページを再読み込みしてください。',
  validTitle: '有効な証明書',
  validBody: '証明書番号は、発行日および現行のランキングにおける学術誌の Zone と一致します。',
  mismatchTitle: '現行のランキングと一致しません',
  mismatchBody: '証明書番号が学術誌の現在の Zone と一致しません。発行日以降に Zone が変更されたか（引用ランキングの新版は毎年 12 月に公開）、廃止された PCS に基づく Zone の試行期間（2026 年 9 月 28 日より前）に発行されたか、証明書が改変された可能性があります。現在の Zone は以下に表示します。新しい証明書は学術誌のプロフィールから発行できます。',
  noJournal: 'このアドレスの ISSN に一致する収録誌はありません。',
  number: '証明書番号', issued: '発行日', journal: '学術誌', zoneToday: '現在の Zone',
  share: ZONE_SHARE,
  inA: ' · 分野：', rank: '順位',
  noZone: '現行の引用ランキングに公式の Zone はありません',
  footer: '証明書番号は、発行日と学術誌の現在の Zone から再計算します。そのため、Zone 内で順位が変動しても、Zone が維持されている限り証明書は有効です。',
  how: 'Zone 証明書の仕組み', end: '。',
}
