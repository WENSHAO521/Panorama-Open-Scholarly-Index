import { QUARTILE_TITLE, ZONE_SHARE } from './terms'
import type { text as en } from '../en/PosiGrades'

export const text: typeof en = {
  core: 'コアコレクション', coreTitle: 'コアコレクション：PQF 編集評価を経て認証済み',
  indexed: '収録済み', indexedTitle: '登録機関のメタデータにより収録、未認証',
  ajrTitle: 'AJR 評価：A+ から D までの絶対的なライフサイクル評価',
  provisional: '暫定', provisionalTitle: '暫定。',
  cqUnranked: 'C-Q 順位なし', cqUnrankedTitle: '引用四分位：順位未定',
  zone: 'Zone', zoneTitle: 'POSI Zone {zone}：PNCI パーセンタイルによる PSC 分野の{share}', zoneProvisional: '（暫定）',
  zoneUnassigned: 'Zone 未付与', zoneUnassignedTitle: 'POSI Zone：未付与',
  label: 'POSI 評価：{list}。POSI 評価の読み方', own: 'POSI 独自の評価', sep: '、',
  quartileTitle: QUARTILE_TITLE, share: ZONE_SHARE,
}
